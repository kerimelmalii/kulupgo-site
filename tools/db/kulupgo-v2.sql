-- =====================================================================
-- KulüpGO veritabanı · sürüm 2 (8 Aralık 2026)
-- Davet bağlantısıyla katılım, başkan onayı, başkan/yönetici yetkileri,
-- e-postasız küçük sporcu hesapları, çok çocuklu veli, kulüp logosu,
-- sunucuda saklanan kişisel tercihler ve hız sınırları.
-- Bu dosya tekrar çalıştırılabilir (aynı sonucu verir). Supabase › SQL Editor'da tamamını çalıştırın.
-- =====================================================================
set client_min_messages = warning;
begin;

-- ---------- tablolar: yeni sütunlar ----------
alter table public.clubs       add column if not exists logo text;
alter table public.clubs       add column if not exists source_lead uuid;
alter table public.clubs       drop constraint if exists clubs_logo_check;
alter table public.clubs       add constraint clubs_logo_check check (logo is null or (char_length(logo) <= 200000 and logo ~ '^data:image/(png|webp|jpeg);base64,[A-Za-z0-9+/=]+$'));

alter table public.memberships add column if not exists owner boolean not null default false;
alter table public.memberships add column if not exists status text not null default 'active';
alter table public.memberships add column if not exists perms jsonb not null default '{}'::jsonb;
alter table public.memberships add column if not exists refs text[] not null default '{}';
alter table public.memberships add column if not exists team text not null default '';
alter table public.memberships add column if not exists reg jsonb;
alter table public.memberships add column if not exists link_id uuid;
alter table public.memberships add column if not exists created_at timestamptz not null default now();
alter table public.memberships drop constraint if exists memberships_status_check;
alter table public.memberships add constraint memberships_status_check check (status in ('active','pending'));
alter table public.memberships drop constraint if exists memberships_team_check;
alter table public.memberships add constraint memberships_team_check check (char_length(team) <= 40);
alter table public.memberships drop constraint if exists memberships_refs_check;
alter table public.memberships add constraint memberships_refs_check check (cardinality(refs) <= 12);
create index if not exists memberships_user_idx on public.memberships(user_id);
create index if not exists memberships_club_idx on public.memberships(club_id);
-- kulübü kuran kişi başkandır
update public.memberships m set owner = true
  from public.clubs c where c.id = m.club_id and c.created_by = m.user_id and m.role = 'admin' and not m.owner;
-- veli: tek çocuklu eski kayıtlar listeye taşınır
update public.memberships set refs = array[ref_id] where role = 'veli' and ref_id <> '' and cardinality(refs) = 0;

alter table public.profiles add column if not exists username text;
alter table public.profiles add column if not exists must_change boolean not null default false;
alter table public.profiles drop constraint if exists profiles_username_check;
alter table public.profiles add constraint profiles_username_check check (username is null or username ~ '^[a-z0-9](?:[a-z0-9._]{1,18})[a-z0-9]$');
create unique index if not exists profiles_username_key on public.profiles(username) where username is not null;

-- ---------- yeni tablolar ----------
create table if not exists public.join_links (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  code text not null unique check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  role text not null check (role in ('admin','coach','player','veli')),
  team text not null default '' check (char_length(team) <= 40),
  expires_at timestamptz,
  active boolean not null default true,
  uses integer not null default 0,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now());
create index if not exists join_links_club_idx on public.join_links(club_id);

create table if not exists public.user_prefs (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb check (octet_length(data::text) <= 16384),
  updated_at timestamptz not null default now());

create table if not exists public.rate_hits (
  id bigserial primary key,
  key text not null,
  at timestamptz not null default now());
create index if not exists rate_hits_key_at_idx on public.rate_hits(key, at);

create table if not exists public.reset_codes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  code_hash text not null,
  expires_at timestamptz not null,
  tries integer not null default 0,
  created_at timestamptz not null default now());

-- sporcu ve veli için yayınlanan kısıtlı görünümler (yeniden üretilebilir önbellek)
drop table if exists public.member_views cascade;
create table public.member_views (
  club_id uuid not null references public.clubs(id) on delete cascade,
  ref_id text not null check (char_length(ref_id) <= 44),
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (club_id, ref_id));

-- tüm tablolarda satır güvenliği açık; erişim yalnızca yetki denetimli fonksiyonlarla
do $$ declare t text; begin
  foreach t in array array['clubs','memberships','club_state','member_views','profiles','consents','events','leads','admin_notes','invites','join_links','user_prefs','rate_hits','reset_codes'] loop
    if to_regclass('public.'||t) is not null then
      execute format('alter table public.%I enable row level security', t);
      execute format('revoke all on public.%I from anon, authenticated', t);
    end if;
  end loop;
end $$;

-- ---------- yeniden tanımlanan fonksiyonların eski sürümleri (tüm imzalar) kaldırılır ----------
do $$ declare f record; begin
  for f in select p.oid::regprocedure as sig from pg_proc p
            where p.pronamespace = 'public'::regnamespace
              and p.proname in ('kg_bootstrap','kg_load_state','kg_save_state','kg_publish_views','kg_members','kg_remove_member','kg_delete_account',
                                'kg_create_club','kg_invite','kg_revoke_invite','kg_track','kg_update_club','kg_update_profile') loop
    execute format('drop function %s', f.sig);
  end loop;
end $$;

-- ---------- yardımcılar ----------
-- rol denetimi yalnızca onaylanmış (aktif) üyelikleri sayar
create or replace function public.kg_has_role(p_club uuid, p_roles text[])
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.memberships m
                 where m.club_id = p_club and m.user_id = auth.uid() and m.role = any(p_roles) and m.status = 'active')
$$;
create or replace function public.kg_ev(p_kind text, p_club uuid, p_meta jsonb)
returns void language sql security definer set search_path = '' as $$
  insert into public.events(user_id, club_id, kind, meta) values (auth.uid(), p_club, left(p_kind,60), coalesce(p_meta,'{}'::jsonb));
$$;

-- istek yapanın IP adresi (hız sınırı için)
create or replace function public.kg_ip()
returns text language sql stable set search_path = '' as $$
  select coalesce(nullif(btrim(h->>'cf-connecting-ip'),''), nullif(btrim(split_part(coalesce(h->>'x-forwarded-for',''), ',', 1)),''), nullif(btrim(h->>'x-real-ip'),''), 'yok')
    from (select coalesce(nullif(current_setting('request.headers', true),''),'{}')::json as h) x
$$;

-- hız sınırı: pencerede p_max'tan fazla deneme varsa false
create or replace function public.kg_rate(p_key text, p_max int, p_window interval)
returns boolean language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  select count(*) into n from public.rate_hits where key = p_key and at > now() - p_window;
  if n >= p_max then return false; end if;
  insert into public.rate_hits(key) values (p_key);
  if random() < 0.02 then delete from public.rate_hits where at < now() - interval '1 day'; end if;
  return true;
end $$;

-- Türkçe ad karşılaştırma (büyük/küçük harf ve şapka duyarsız)
create or replace function public.kg_norm(p text)
returns text language sql immutable set search_path = '' as $$
  select btrim(regexp_replace(lower(translate(coalesce(p,''), 'ÇĞİIÖŞÜÂÎÛçğıöşüâîû', 'cgiiosuaiucgiosuaiu')), '\s+', ' ', 'g'))
$$;
create or replace function public.kg_clean(p text, n int)
returns text language sql immutable set search_path = '' as $$
  select left(btrim(regexp_replace(coalesce(p,''), '[<>"`\\]', '', 'g')), n)
$$;
create or replace function public.kg_phone(p text)
returns text language sql immutable set search_path = '' as $$
  select left(regexp_replace(coalesce(p,''), '[^0-9+ ()-]', '', 'g'), 20)
$$;

-- yönetici yetkisi: başkan her şeyi; diğer yöneticiler başkanın kapatmadığı bölümleri
create or replace function public.kg_admin_can(p_club uuid, p_perm text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.memberships m
     where m.club_id = p_club and m.user_id = auth.uid() and m.role = 'admin' and m.status = 'active'
       and (m.owner or coalesce((m.perms->>p_perm)::boolean, true)))
$$;
create or replace function public.kg_is_owner(p_club uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.memberships m where m.club_id = p_club and m.user_id = auth.uid() and m.role = 'admin' and m.owner and m.status = 'active')
$$;

-- kulüp kaydındaki oyuncular
create or replace function public.kg_players(p_club uuid)
returns table(id text, first text, last text, birth text, team text, teams jsonb, gphone text, gphone2 text, code text, left_ boolean)
language sql stable security definer set search_path = '' as $$
  select p->>'id', p->>'first', p->>'last', coalesce(p->>'birth',''), coalesce(p->>'team',''), coalesce(p->'teams','[]'::jsonb),
         right(regexp_replace(coalesce(p->'guardian'->>'phone',''),'\D','','g'),10), right(regexp_replace(coalesce(p->'guardian'->>'phone2',''),'\D','','g'),10),
         coalesce(p->>'code',''), (p ? 'left' and p->'left' <> 'null'::jsonb)
    from public.club_state s, jsonb_array_elements(coalesce(s.data->'players','[]'::jsonb)) p
   where s.club_id = p_club
$$;
create or replace function public.kg_team_name(p_club uuid, p_team text)
returns text language sql stable security definer set search_path = '' as $$
  select coalesce((select t->>'name' from public.club_state s, jsonb_array_elements(coalesce(s.data->'teams','[]'::jsonb)) t
                    where s.club_id = p_club and t->>'id' = p_team limit 1), '')
$$;

-- herkese açık kayıt kapalı: kulüpleri yalnızca KulüpGO açar (kg_create_club, kg_invite, kg_revoke_invite yukarıda kaldırıldı)

-- yeni kullanıcı: profil, onaylar, kullanıcı adı (e-postasız sporcu)
create or replace function public.kg_handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
declare m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb); v text := coalesce(m->>'consent_version',''); un text := lower(coalesce(m->>'username',''));
begin
  insert into public.profiles(id, full_name, phone, marketing_ok, username)
  values (new.id,
          public.kg_clean(m->>'full_name', 80),
          public.kg_phone(m->>'phone'),
          coalesce((m->>'marketing_ok')::boolean, false),
          case when un ~ '^[a-z0-9](?:[a-z0-9._]{1,18})[a-z0-9]$' and new.email = un||'@uye.kulupgo.com' then un end)
  on conflict (id) do nothing;
  if v <> '' then
    insert into public.consents(user_id, doc, version, accepted) values
      (new.id, 'uyelik', v, coalesce((m->>'terms_ok')::boolean, false)),
      (new.id, 'kvkk',   v, coalesce((m->>'terms_ok')::boolean, false)),
      (new.id, 'gizlilik', v, coalesce((m->>'terms_ok')::boolean, false)),
      (new.id, 'ticari_ileti', v, coalesce((m->>'marketing_ok')::boolean, false));
  end if;
  insert into public.events(user_id, kind, meta)
  values (new.id, 'signup', jsonb_build_object('email', lower(new.email), 'join', m->'join'->>'code'));
  return new;
exception when others then
  return new;
end $$;

-- ---------- davetle katılım ----------
create or replace function public.kg_link_valid(p_code text)
returns public.join_links language sql stable security definer set search_path = '' as $$
  select l.* from public.join_links l join public.clubs c on c.id = l.club_id
   where l.code = upper(btrim(coalesce(p_code,''))) and l.active and (l.expires_at is null or l.expires_at > now()) and c.status <> 'cancelled'
$$;

create or replace function public.kg_join_info(p_code text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare l public.join_links; c public.clubs;
begin
  if not public.kg_rate('ji:'||public.kg_ip(), 60, interval '1 hour') then raise exception 'rate_limited' using errcode = '54000'; end if;
  l := public.kg_link_valid(p_code);
  if l.id is null then return jsonb_build_object('ok', false); end if;
  select * into c from public.clubs where id = l.club_id;
  return jsonb_build_object('ok', true, 'club_name', c.name, 'club_logo', c.logo, 'role', l.role, 'team', l.team, 'team_name', public.kg_team_name(c.id, l.team));
end $$;

create or replace function public.kg_kids_match(p_club uuid, p_q text)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'name', x.first||' '||x.last, 'team', public.kg_team_name(p_club, x.team)) order by x.first, x.last), '[]'::jsonb)
    from (select * from public.kg_players(p_club) p
           where not p.left_ and position(public.kg_norm(p_q) in public.kg_norm(p.first||' '||p.last)) > 0
           order by p.first, p.last limit 6) x
$$;

create or replace function public.kg_join_kids(p_code text, p_q text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare l public.join_links;
begin
  if char_length(public.kg_norm(p_q)) < 3 then return '[]'::jsonb; end if;
  if not public.kg_rate('jk:'||public.kg_ip(), 60, interval '10 minutes') then raise exception 'rate_limited' using errcode = '54000'; end if;
  l := public.kg_link_valid(p_code);
  if l.id is null or l.role <> 'veli' then raise exception 'link_invalid' using errcode = '22023'; end if;
  return public.kg_kids_match(l.club_id, p_q);
end $$;

create or replace function public.kg_join_phone(p_code text, p_phone text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare l public.join_links; ph text := right(regexp_replace(coalesce(p_phone,''),'\D','','g'),10);
begin
  if char_length(ph) < 10 then return '[]'::jsonb; end if;
  if not public.kg_rate('jp:'||public.kg_ip(), 20, interval '10 minutes') then raise exception 'rate_limited' using errcode = '54000'; end if;
  l := public.kg_link_valid(p_code);
  if l.id is null or l.role <> 'veli' then raise exception 'link_invalid' using errcode = '22023'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'name', p.first||' '||p.last, 'team', public.kg_team_name(l.club_id, p.team)))
            from (select * from public.kg_players(l.club_id) x where not x.left_ and (x.gphone = ph or x.gphone2 = ph) limit 6) p), '[]'::jsonb);
end $$;

-- doğum tarihi doğrulama (yanlış denemeler sınırlı)
create or replace function public.kg_kid_check(p_club uuid, p_pid text, p_birth text, p_key text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare ok boolean; fails int;
begin
  select count(*) into fails from public.rate_hits where key = 'kf:'||p_key and at > now() - interval '1 hour';
  if fails >= 8 then raise exception 'rate_limited' using errcode = '54000'; end if;
  -- aynı çocuk için tüm kaynaklardan gelen yanlış denemeler de sınırlı (doğum tarihi tahminine karşı)
  select count(*) into fails from public.rate_hits where key = 'kp:'||p_club||':'||coalesce(p_pid,'') and at > now() - interval '1 day';
  if fails >= 15 then raise exception 'rate_limited' using errcode = '54000'; end if;
  select exists (select 1 from public.kg_players(p_club) p where p.id = p_pid and not p.left_ and p.birth <> '' and p.birth = p_birth) into ok;
  if not ok then insert into public.rate_hits(key) values ('kf:'||p_key), ('kp:'||p_club||':'||coalesce(p_pid,'')); end if;
  return ok;
end $$;

create or replace function public.kg_join_verify(p_code text, p_pid text, p_birth text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare l public.join_links;
begin
  l := public.kg_link_valid(p_code);
  if l.id is null or l.role <> 'veli' then raise exception 'link_invalid' using errcode = '22023'; end if;
  if not public.kg_kid_check(l.club_id, p_pid, p_birth, public.kg_ip()||':'||l.code) then raise exception 'birth_mismatch' using errcode = '22023'; end if;
  return jsonb_build_object('ok', true);
end $$;

-- katılımı uygula: veli doğrulanan çocuklarıyla hemen girer; sporcu, antrenör ve yönetici onay bekler
create or replace function public.kg_apply_join(p_user uuid, p_code text, p_payload jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare l public.join_links; pl jsonb := coalesce(p_payload,'{}'::jsonb); refs text[] := '{}'; k jsonb; mid uuid; st text; nm text; reg jsonb;
begin
  l := public.kg_link_valid(p_code);
  if l.id is null then raise exception 'link_invalid' using errcode = '22023'; end if;
  if exists (select 1 from public.memberships m where m.club_id = l.club_id and m.user_id = p_user and m.role = l.role) then
    raise exception 'already_member' using errcode = '23505';
  end if;
  nm := btrim(public.kg_clean(pl->>'first',40)||' '||public.kg_clean(pl->>'last',40));
  update public.profiles set full_name = case when coalesce(full_name,'') = '' and char_length(nm) >= 3 then left(nm,80) else full_name end,
                             phone = case when coalesce(phone,'') = '' then public.kg_phone(pl->>'phone') else phone end
   where id = p_user;
  if l.role = 'veli' then
    for k in select x from jsonb_array_elements(case when jsonb_typeof(pl->'kids') = 'array' then pl->'kids' else '[]'::jsonb end) with ordinality t(x, n) where n <= 12 loop
      begin
        if public.kg_kid_check(l.club_id, k->>'pid', k->>'birth', p_user::text) then refs := array_append(refs, left(k->>'pid',40)); end if;
      exception when others then null;
      end;
    end loop;
    st := 'active';
  else
    st := 'pending';
    reg := jsonb_build_object('first', public.kg_clean(pl->>'first',40), 'last', public.kg_clean(pl->>'last',40), 'phone', public.kg_phone(pl->>'phone'));
    if l.role = 'player' then
      reg := reg || jsonb_build_object('birth', case when coalesce(pl->>'birth','') ~ '^\d{4}-\d{2}-\d{2}$' then pl->>'birth' else '' end,
        'pos', public.kg_clean(pl->>'pos',20), 'foot', public.kg_clean(pl->>'foot',10),
        'g_name', public.kg_clean(pl->>'g_name',60), 'g_rel', public.kg_clean(pl->>'g_rel',10), 'g_phone', public.kg_phone(pl->>'g_phone'));
    end if;
  end if;
  insert into public.memberships(club_id, user_id, role, ref_id, status, refs, team, reg, link_id, perms)
  values (l.club_id, p_user, l.role, '', st, (select array(select distinct unnest(refs))), case when l.role in ('player','coach') then l.team else '' end, reg, l.id,
          case when l.role = 'admin' then '{"finance":false}'::jsonb else '{}'::jsonb end)
  returning id into mid;
  update public.join_links set uses = uses + 1 where id = l.id;
  insert into public.events(user_id, club_id, kind, meta) values (p_user, l.club_id, 'joined', jsonb_build_object('role', l.role, 'status', st, 'kids', cardinality(refs)));
  return jsonb_build_object('membership', mid, 'status', st, 'role', l.role);
end $$;

create or replace function public.kg_join(p_code text, p_payload jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  if not public.kg_confirmed() then raise exception 'email_not_confirmed' using errcode = '28000'; end if;
  if not public.kg_rate('jn:'||auth.uid(), 10, interval '1 hour') then raise exception 'rate_limited' using errcode = '54000'; end if;
  return public.kg_apply_join(auth.uid(), p_code, p_payload);
end $$;

-- ---------- açılış ----------
create function public.kg_bootstrap()
returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); em text; meta jsonb;
begin
  if uid is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  if not public.kg_confirmed() then raise exception 'email_not_confirmed' using errcode = '28000'; end if;
  select lower(u.email), coalesce(u.raw_user_meta_data,'{}'::jsonb) into em, meta from auth.users u where u.id = uid;
  insert into public.profiles(id) values (uid) on conflict (id) do nothing;
  update public.profiles set last_seen_at = now() where id = uid;
  -- davet bağlantısıyla kaydolan kişinin katılımı ilk girişte bir kez uygulanır
  if meta ? 'join' then
    begin
      perform public.kg_apply_join(uid, meta->'join'->>'code', meta->'join'->'payload');
    exception when others then null;
    end;
    update auth.users set raw_user_meta_data = raw_user_meta_data - 'join' where id = uid;
  end if;
  return jsonb_build_object(
    'user', (select jsonb_build_object('id', p.id, 'email', case when em like '%@uye.kulupgo.com' then '' else em end, 'username', p.username,
                 'full_name', p.full_name, 'phone', p.phone, 'marketing_ok', p.marketing_ok, 'is_platform_admin', p.is_platform_admin, 'must_change', p.must_change,
                 'consent_ok', exists (select 1 from public.consents c where c.user_id = uid and c.doc = 'uyelik' and c.accepted))
             from public.profiles p where p.id = uid),
    'prefs', coalesce((select data from public.user_prefs where user_id = uid), '{}'::jsonb),
    'memberships', coalesce((
      select jsonb_agg(jsonb_build_object('id', m.id, 'club_id', m.club_id, 'role', m.role, 'owner', m.owner, 'status', m.status, 'ref_id', m.ref_id, 'refs', to_jsonb(m.refs),
                                          'club_name', c.name, 'flags', public.kg_club_flags(c.id)) order by c.name, m.role)
        from public.memberships m join public.clubs c on c.id = m.club_id
       where m.user_id = uid and c.status <> 'cancelled'), '[]'::jsonb));
end $$;

-- kulüp verisi: rolüne göre süzülmüş hâli
create or replace function public.kg_restricted(p_m public.memberships)
returns boolean language sql immutable set search_path = '' as $$
  select p_m.role = 'coach' or (p_m.role = 'admin' and not p_m.owner and coalesce((p_m.perms->>'finance')::boolean, true) = false)
$$;
create or replace function public.kg_strip_fin(p_data jsonb)
returns jsonb language sql immutable set search_path = '' as $$
  select (coalesce(p_data,'{}'::jsonb) - 'tx' - 'staff' - 'startBalance')
         || jsonb_build_object('players', coalesce((select jsonb_agg(case when jsonb_typeof(p) = 'object' then p || '{"salary":0}'::jsonb else p end)
                                                      from jsonb_array_elements(coalesce(p_data->'players','[]'::jsonb)) p), '[]'::jsonb))
$$;
create or replace function public.kg_view_refs(p_club uuid)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(distinct r), '[]'::jsonb) from (
    select m.ref_id as r from public.memberships m where m.club_id = p_club and m.status = 'active' and m.role = 'player' and m.ref_id <> ''
    union all
    select 'v:'||x from public.memberships m, unnest(m.refs) x where m.club_id = p_club and m.status = 'active' and m.role = 'veli') q
$$;

create function public.kg_load_state(p_membership uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare m public.memberships; c public.clubs; s public.club_state; out jsonb; staff boolean;
begin
  if auth.uid() is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  select * into m from public.memberships where id = p_membership and user_id = auth.uid();
  if m.id is null then raise exception 'forbidden' using errcode = '42501'; end if;
  if m.status <> 'active' then raise exception 'pending' using errcode = '42501'; end if;
  select * into c from public.clubs where id = m.club_id;
  if c.status = 'cancelled' then raise exception 'club_closed' using errcode = '42501'; end if;
  select * into s from public.club_state where club_id = m.club_id;
  staff := m.role in ('admin','coach');
  out := jsonb_build_object('club', jsonb_build_object('id', c.id, 'name', c.name, 'city', c.city, 'phone', c.phone, 'logo', c.logo),
    'role', m.role, 'owner', m.owner, 'perms', m.perms, 'ref_id', m.ref_id, 'refs', to_jsonb(m.refs),
    'flags', public.kg_club_flags(c.id), 'version', coalesce(s.version, 0));
  if staff then
    out := out || jsonb_build_object('data', case when public.kg_restricted(m) then public.kg_strip_fin(s.data) else coalesce(s.data,'{}'::jsonb) end,
                                     'view_refs', public.kg_view_refs(m.club_id));
    if m.role = 'admin' and (m.owner or coalesce((m.perms->>'club')::boolean, true)) then
      out := out || jsonb_build_object('pending', (select count(*) from public.memberships x where x.club_id = m.club_id and x.status = 'pending' and (x.role <> 'admin' or m.owner)));
    end if;
  else
    out := out || jsonb_build_object('views', coalesce((select jsonb_object_agg(case when m.role = 'veli' then substr(v.ref_id,3) else v.ref_id end, v.data)
                 from public.member_views v where v.club_id = m.club_id and v.ref_id = any(case when m.role = 'veli' then array(select 'v:'||x from unnest(m.refs) x) else array[m.ref_id] end)), '{}'::jsonb));
  end if;
  return out;
end $$;

create or replace function public.kg_state_version(p_membership uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare m public.memberships;
begin
  select * into m from public.memberships where id = p_membership and user_id = auth.uid() and status = 'active';
  if m.id is null then raise exception 'forbidden' using errcode = '42501'; end if;
  return jsonb_build_object('version', (select coalesce(version,0) from public.club_state where club_id = m.club_id), 'flags', public.kg_club_flags(m.club_id),
    'view_refs', case when m.role in ('admin','coach') then public.kg_view_refs(m.club_id) end,
    'pending', case when m.role = 'admin' and (m.owner or coalesce((m.perms->>'club')::boolean, true))
                    then (select count(*) from public.memberships x where x.club_id = m.club_id and x.status = 'pending' and (x.role <> 'admin' or m.owner)) end);
end $$;

create function public.kg_save_state(p_club uuid, p_data jsonb, p_base bigint)
returns bigint language plpgsql security definer set search_path = '' as $$
declare m public.memberships; s public.club_state; d jsonb; nv bigint; sal jsonb;
begin
  if auth.uid() is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  select * into m from public.memberships where club_id = p_club and user_id = auth.uid() and status = 'active' and role in ('admin','coach')
   order by (role = 'admin') desc, owner desc limit 1;
  if m.id is null then raise exception 'forbidden' using errcode = '42501'; end if;
  if not (public.kg_club_flags(p_club)->>'writable')::boolean then raise exception 'read_only' using errcode = '42501'; end if;
  if jsonb_typeof(p_data) <> 'object' then raise exception 'bad_input' using errcode = '22023'; end if;
  if octet_length(p_data::text) > 8000000 then raise exception 'too_large' using errcode = '54000'; end if;
  select * into s from public.club_state where club_id = p_club for update;
  if s.club_id is null then insert into public.club_state(club_id, data, version, updated_by) values (p_club, '{}'::jsonb, 0, auth.uid()) returning * into s; end if;
  if coalesce(p_base, -1) <> s.version then raise exception 'conflict' using errcode = '40001'; end if;
  d := p_data - 'users' - 'invites' - 'club' - 'prefs' - 'nseen';
  -- mali bilgileri göremeyen kişi onları değiştiremez: sunucudaki değerler korunur
  if public.kg_restricted(m) then
    d := d - 'tx' - 'staff' - 'startBalance';
    if s.data ? 'tx' then d := d || jsonb_build_object('tx', s.data->'tx'); end if;
    if s.data ? 'staff' then d := d || jsonb_build_object('staff', s.data->'staff'); end if;
    if s.data ? 'startBalance' then d := d || jsonb_build_object('startBalance', s.data->'startBalance'); end if;
    select coalesce(jsonb_object_agg(p->>'id', p->'salary'), '{}'::jsonb) into sal from jsonb_array_elements(coalesce(s.data->'players','[]'::jsonb)) p where p ? 'salary';
    d := d || jsonb_build_object('players', coalesce((select jsonb_agg(case when jsonb_typeof(p) = 'object' then p || jsonb_build_object('salary', coalesce(sal->(p->>'id'), '0'::jsonb)) else p end)
                                                      from jsonb_array_elements(coalesce(d->'players','[]'::jsonb)) p), '[]'::jsonb));
  end if;
  nv := s.version + 1;
  update public.club_state set data = d, version = nv, updated_by = auth.uid(), updated_at = now() where club_id = p_club;
  return nv;
end $$;

create function public.kg_publish_views(p_club uuid, p_views jsonb)
returns integer language plpgsql security definer set search_path = '' as $$
declare k text; v jsonb; allowed jsonb; n int := 0;
begin
  if not public.kg_has_role(p_club, array['admin','coach']) then raise exception 'forbidden' using errcode = '42501'; end if;
  if jsonb_typeof(p_views) <> 'object' then raise exception 'bad_input' using errcode = '22023'; end if;
  allowed := public.kg_view_refs(p_club);
  for k, v in select * from jsonb_each(p_views) loop
    continue when not (allowed ? k) or jsonb_typeof(v) <> 'object' or octet_length(v::text) > 3000000;
    insert into public.member_views(club_id, ref_id, data, updated_at) values (p_club, k, v, now())
      on conflict (club_id, ref_id) do update set data = excluded.data, updated_at = now();
    n := n + 1;
  end loop;
  return n;
end $$;

-- ---------- kulüp sayfası ----------
create function public.kg_members(p_club uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare own boolean := public.kg_is_owner(p_club);
begin
  if not public.kg_admin_can(p_club, 'club') then raise exception 'forbidden' using errcode = '42501'; end if;
  return jsonb_build_object(
    'members', coalesce((select jsonb_agg(jsonb_build_object('id', m.id, 'role', m.role, 'owner', m.owner, 'status', m.status, 'ref_id', m.ref_id, 'refs', to_jsonb(m.refs),
          'perms', m.perms, 'team', m.team, 'reg', m.reg, 'name', p.full_name, 'phone', p.phone, 'username', p.username,
          'email', case when p.username is null then lower(u.email) end, 'created_at', m.created_at, 'me', m.user_id = auth.uid()) order by m.owner desc, m.role, p.full_name)
        from public.memberships m join auth.users u on u.id = m.user_id left join public.profiles p on p.id = m.user_id
       where m.club_id = p_club and (m.status = 'active' or m.role <> 'admin' or own)), '[]'::jsonb),
    'links', coalesce((select jsonb_agg(jsonb_build_object('id', l.id, 'code', l.code, 'role', l.role, 'team', l.team, 'expires_at', l.expires_at,
          'active', l.active, 'uses', l.uses, 'created_at', l.created_at) order by l.created_at desc)
        from public.join_links l where l.club_id = p_club and l.active and (l.role <> 'admin' or own)), '[]'::jsonb));
end $$;

create or replace function public.kg_link_create(p_club uuid, p_role text, p_team text, p_days int)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_code text; l public.join_links; a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int; tries int := 0;
begin
  if not public.kg_admin_can(p_club, 'club') then raise exception 'forbidden' using errcode = '42501'; end if;
  if p_role not in ('admin','coach','player','veli') then raise exception 'bad_input' using errcode = '22023'; end if;
  if p_role = 'admin' and not public.kg_is_owner(p_club) then raise exception 'forbidden' using errcode = '42501'; end if;
  if not (public.kg_club_flags(p_club)->>'writable')::boolean then raise exception 'read_only' using errcode = '42501'; end if;
  if (select count(*) from public.join_links where club_id = p_club and created_at > now() - interval '1 day') >= 50 then raise exception 'rate_limited' using errcode = '54000'; end if;
  loop
    v_code := '';
    for i in 1..6 loop v_code := v_code || substr(a, 1 + (get_byte(uuid_send(gen_random_uuid()), 0) % 32), 1); end loop;
    exit when not exists (select 1 from public.join_links where join_links.code = v_code);
    tries := tries + 1; if tries > 20 then raise exception 'try_again' using errcode = '40001'; end if;
  end loop;
  insert into public.join_links(club_id, code, role, team, expires_at, created_by)
  values (p_club, v_code, p_role, case when p_role in ('player','coach') then left(coalesce(p_team,''),40) else '' end,
          case when coalesce(p_days,0) > 0 then now() + make_interval(days => least(p_days, 365)) end, auth.uid())
  returning * into l;
  perform public.kg_ev('link_created', p_club, jsonb_build_object('role', p_role));
  return to_jsonb(l);
end $$;

create or replace function public.kg_link_off(p_link uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare l public.join_links;
begin
  select * into l from public.join_links where id = p_link;
  if l.id is null or not public.kg_admin_can(l.club_id, 'club') or (l.role = 'admin' and not public.kg_is_owner(l.club_id)) then raise exception 'forbidden' using errcode = '42501'; end if;
  update public.join_links set active = false where id = p_link;
end $$;

create or replace function public.kg_approve(p_membership uuid, p_ref text)
returns void language plpgsql security definer set search_path = '' as $$
declare m public.memberships;
begin
  select * into m from public.memberships where id = p_membership;
  if m.id is null or m.status <> 'pending' then raise exception 'not_found' using errcode = 'P0002'; end if;
  if not public.kg_admin_can(m.club_id, 'club') or (m.role = 'admin' and not public.kg_is_owner(m.club_id)) then raise exception 'forbidden' using errcode = '42501'; end if;
  if m.role in ('player','coach') and coalesce(p_ref,'') = '' then raise exception 'bad_input' using errcode = '22023'; end if;
  update public.memberships set status = 'active', ref_id = left(coalesce(p_ref,''),40), reg = null,
         perms = case when role = 'admin' then '{"finance":false}'::jsonb else perms end
   where id = p_membership;
  perform public.kg_ev('member_approved', m.club_id, jsonb_build_object('role', m.role));
end $$;

create or replace function public.kg_reject(p_membership uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare m public.memberships;
begin
  select * into m from public.memberships where id = p_membership;
  if m.id is null or m.status <> 'pending' then raise exception 'not_found' using errcode = 'P0002'; end if;
  if not public.kg_admin_can(m.club_id, 'club') or (m.role = 'admin' and not public.kg_is_owner(m.club_id)) then raise exception 'forbidden' using errcode = '42501'; end if;
  delete from public.memberships where id = p_membership;
  perform public.kg_ev('member_rejected', m.club_id, jsonb_build_object('role', m.role));
end $$;

create or replace function public.kg_set_perms(p_membership uuid, p_perms jsonb)
returns void language plpgsql security definer set search_path = '' as $$
declare m public.memberships; clean jsonb := '{}'::jsonb; k text;
begin
  select * into m from public.memberships where id = p_membership;
  if m.id is null or m.role <> 'admin' or m.owner then raise exception 'not_found' using errcode = 'P0002'; end if;
  if not public.kg_is_owner(m.club_id) then raise exception 'forbidden' using errcode = '42501'; end if;
  foreach k in array array['finance','players','teams','transfers','training','matches','dev','inv','reports','club'] loop
    if p_perms ? k then clean := clean || jsonb_build_object(k, coalesce((p_perms->>k)::boolean, true)); end if;
  end loop;
  update public.memberships set perms = clean where id = p_membership;
  perform public.kg_ev('perms_changed', m.club_id, clean);
end $$;

create function public.kg_remove_member(p_membership uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare m public.memberships;
begin
  select * into m from public.memberships where id = p_membership;
  if m.id is null then raise exception 'not_found' using errcode = 'P0002'; end if;
  if not public.kg_admin_can(m.club_id, 'club') then raise exception 'forbidden' using errcode = '42501'; end if;
  if m.owner then raise exception 'owner_protected' using errcode = '42501'; end if;
  if m.role = 'admin' and not public.kg_is_owner(m.club_id) then raise exception 'forbidden' using errcode = '42501'; end if;
  if m.user_id = auth.uid() then raise exception 'forbidden' using errcode = '42501'; end if;
  delete from public.memberships where id = p_membership;
  perform public.kg_views_gc(m.club_id);
  perform public.kg_ev('member_removed', m.club_id, jsonb_build_object('role', m.role));
end $$;

create or replace function public.kg_set_logo(p_club uuid, p_logo text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.kg_admin_can(p_club, 'club') then raise exception 'forbidden' using errcode = '42501'; end if;
  if p_logo is not null and (char_length(p_logo) > 200000 or p_logo !~ '^data:image/(png|webp|jpeg);base64,[A-Za-z0-9+/=]+$') then raise exception 'logo_too_large' using errcode = '22023'; end if;
  update public.clubs set logo = p_logo, updated_at = now() where id = p_club;
end $$;

-- yayımlanmış görünümlerden artık kimsenin göremediği kayıtlar silinir
create or replace function public.kg_views_gc(p_club uuid)
returns void language sql security definer set search_path = '' as $$
  delete from public.member_views v where v.club_id = p_club and not (public.kg_view_refs(p_club) ? v.ref_id)
$$;

-- ---------- veli: çocuk ekleme / kaldırma ----------
create or replace function public.kg_kid_search(p_membership uuid, p_q text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare m public.memberships;
begin
  select * into m from public.memberships where id = p_membership and user_id = auth.uid() and role = 'veli' and status = 'active';
  if m.id is null then raise exception 'forbidden' using errcode = '42501'; end if;
  if char_length(public.kg_norm(p_q)) < 3 then return '[]'::jsonb; end if;
  if not public.kg_rate('ks:'||auth.uid(), 60, interval '10 minutes') then raise exception 'rate_limited' using errcode = '54000'; end if;
  return public.kg_kids_match(m.club_id, p_q);
end $$;
create or replace function public.kg_veli_add_kid(p_membership uuid, p_pid text, p_birth text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare m public.memberships;
begin
  select * into m from public.memberships where id = p_membership and user_id = auth.uid() and role = 'veli' and status = 'active' for update;
  if m.id is null then raise exception 'forbidden' using errcode = '42501'; end if;
  if cardinality(m.refs) >= 12 then raise exception 'bad_input' using errcode = '22023'; end if;
  if not public.kg_kid_check(m.club_id, p_pid, p_birth, auth.uid()::text) then raise exception 'birth_mismatch' using errcode = '22023'; end if;
  update public.memberships set refs = (select array(select distinct x from unnest(array_append(refs, left(p_pid,40))) x)) where id = m.id returning * into m;
  perform public.kg_ev('kid_added', m.club_id, '{}'::jsonb);
  return jsonb_build_object('refs', to_jsonb(m.refs));
end $$;
create or replace function public.kg_veli_remove_kid(p_membership uuid, p_pid text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare m public.memberships;
begin
  update public.memberships set refs = array_remove(refs, p_pid)
   where id = p_membership and user_id = auth.uid() and role = 'veli' returning * into m;
  if m.id is null then raise exception 'forbidden' using errcode = '42501'; end if;
  perform public.kg_views_gc(m.club_id);
  return jsonb_build_object('refs', to_jsonb(m.refs));
end $$;

-- ---------- kulüp bilgileri, profil, kullanım kaydı ----------
create function public.kg_update_club(p_club uuid, p_name text, p_city text, p_phone text)
returns void language plpgsql security definer set search_path = '' as $$
declare n text := public.kg_clean(p_name, 80);
begin
  if not public.kg_admin_can(p_club, 'club') then raise exception 'forbidden' using errcode = '42501'; end if;
  if char_length(n) < 2 then raise exception 'bad_input' using errcode = '22023'; end if;
  update public.clubs set name = n, city = public.kg_clean(p_city, 40), phone = public.kg_phone(p_phone), updated_at = now() where id = p_club;
  perform public.kg_ev('club_updated', p_club, '{}'::jsonb);
end $$;

create function public.kg_update_profile(p_name text, p_phone text, p_marketing boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); n text := public.kg_clean(p_name, 80); old boolean;
begin
  if uid is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  if char_length(n) < 2 then raise exception 'bad_input' using errcode = '22023'; end if;
  select marketing_ok into old from public.profiles where id = uid;
  update public.profiles set full_name = n, phone = public.kg_phone(p_phone), marketing_ok = coalesce(p_marketing, marketing_ok) where id = uid;
  if p_marketing is not null and p_marketing is distinct from old then
    insert into public.consents(user_id, doc, version, accepted) values (uid, 'ticari_ileti', 'ayarlar', p_marketing);
  end if;
end $$;

create function public.kg_track(p_kind text, p_club uuid default null)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or coalesce(p_kind,'') not in ('login','logout','export','password_changed') then return; end if;
  if p_club is not null and not exists (select 1 from public.memberships m where m.club_id = p_club and m.user_id = auth.uid()) then p_club := null; end if;
  if not public.kg_rate('tr:'||auth.uid(), 120, interval '1 hour') then return; end if;
  insert into public.events(user_id, club_id, kind, meta) values (auth.uid(), p_club, p_kind, '{}'::jsonb);
end $$;

-- ---------- kişisel tercihler ve şifre ----------
create or replace function public.kg_prefs_set(p_data jsonb)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  if jsonb_typeof(p_data) <> 'object' or octet_length(p_data::text) > 16000 then raise exception 'bad_input' using errcode = '22023'; end if;
  insert into public.user_prefs(user_id, data, updated_at) values (auth.uid(), p_data, now())
    on conflict (user_id) do update set data = excluded.data, updated_at = now();
end $$;

create or replace function public.kg_password_set(p_consent text, p_marketing boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  update public.profiles set must_change = false where id = uid;
  if coalesce(p_consent,'') <> '' then
    insert into public.consents(user_id, doc, version, accepted) values
      (uid, 'uyelik', left(p_consent,20), true), (uid, 'kvkk', left(p_consent,20), true), (uid, 'gizlilik', left(p_consent,20), true),
      (uid, 'ticari_ileti', left(p_consent,20), coalesce(p_marketing,false));
    if p_marketing is not null then update public.profiles set marketing_ok = p_marketing where id = uid; end if;
    perform public.kg_ev('terms_accepted', null, jsonb_build_object('version', p_consent));
  end if;
  perform public.kg_ev('password_set', null, '{}'::jsonb);
end $$;

-- ---------- KulüpGO sunucu fonksiyonu (Edge Function) için: yalnızca service_role ----------
create or replace function public.kg_svc_user_by_email(p_email text)
returns uuid language sql stable security definer set search_path = '' as $$
  select id from auth.users where lower(email) = lower(btrim(p_email)) limit 1
$$;
create or replace function public.kg_svc_is_platform_admin(p_user uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce((select is_platform_admin from public.profiles where id = p_user), false)
$$;
create or replace function public.kg_svc_create_owner(p_user uuid, p_by uuid, p_club text, p_city text, p_phone text, p_name text, p_lead uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare cid uuid; cname text := public.kg_clean(p_club, 80);
begin
  if char_length(cname) < 2 then raise exception 'bad_input' using errcode = '22023'; end if;
  insert into public.profiles(id, full_name, phone) values (p_user, public.kg_clean(p_name,80), public.kg_phone(p_phone))
    on conflict (id) do update set full_name = coalesce(nullif(public.profiles.full_name,''), excluded.full_name), phone = coalesce(nullif(public.profiles.phone,''), excluded.phone);
  update public.profiles set must_change = true where id = p_user and not exists (select 1 from auth.users u where u.id = p_user and u.last_sign_in_at is not null);
  insert into public.clubs(name, city, phone, created_by, status, trial_ends_at, source_lead)
  values (cname, public.kg_clean(p_city,40), public.kg_phone(p_phone), p_user, 'trial', now() + interval '30 days', p_lead)
  returning id into cid;
  insert into public.memberships(club_id, user_id, role, owner, status) values (cid, p_user, 'admin', true, 'active');
  insert into public.club_state(club_id, data, version, updated_by) values (cid, '{}'::jsonb, 0, p_user);
  if p_lead is not null then update public.leads set status = 'won', admin_note = left(coalesce(admin_note,'')||case when coalesce(admin_note,'')='' then '' else ' · ' end||'Başkan hesabı açıldı',2000) where id = p_lead; end if;
  insert into public.events(user_id, club_id, kind, meta) values (p_by, cid, 'owner_created', jsonb_build_object('club', cname));
  return cid;
end $$;
drop function if exists public.kg_svc_link_check(text, text);
create or replace function public.kg_svc_link_check(p_code text, p_username text, p_ip text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare l public.join_links;
begin
  l := public.kg_link_valid(p_code);
  if l.id is null or l.role <> 'player' then return jsonb_build_object('ok', false, 'error', 'link_invalid'); end if;
  if p_username !~ '^[a-z0-9](?:[a-z0-9._]{1,18})[a-z0-9]$' or p_username ~ '[._]{2}' then return jsonb_build_object('ok', false, 'error', 'bad_username'); end if;
  if exists (select 1 from public.profiles where username = p_username) or exists (select 1 from auth.users where lower(email) = p_username||'@uye.kulupgo.com') then
    return jsonb_build_object('ok', false, 'error', 'username_taken'); end if;
  if not public.kg_rate('jc:'||left(coalesce(p_ip,''),60), 10, interval '1 hour') then return jsonb_build_object('ok', false, 'error', 'rate_limited'); end if;
  return jsonb_build_object('ok', true, 'club', l.club_id);
end $$;
create or replace function public.kg_svc_rate(p_key text, p_max int, p_secs int)
returns boolean language sql security definer set search_path = '' as $$
  select public.kg_rate('fn:'||left(p_key,120), p_max, make_interval(secs => p_secs))
$$;
create or replace function public.kg_svc_child(p_username text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid; emails jsonb;
begin
  select p.id into uid from public.profiles p where p.username = lower(btrim(p_username));
  if uid is null then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  select coalesce(jsonb_agg(distinct lower(u.email)), '[]'::jsonb) into emails
    from public.memberships c join public.memberships v on v.club_id = c.club_id and v.role = 'veli' and v.status = 'active' and c.ref_id = any(v.refs)
    join auth.users u on u.id = v.user_id
   where c.user_id = uid and c.role = 'player' and c.status = 'active' and c.ref_id <> '' and u.email not like '%@uye.kulupgo.com';
  return jsonb_build_object('ok', true, 'user', uid, 'emails', emails);
end $$;
create or replace function public.kg_svc_code_set(p_user uuid, p_hash text)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if not public.kg_rate('rc:'||p_user, 5, interval '1 hour') then return false; end if;
  insert into public.reset_codes(user_id, code_hash, expires_at, tries) values (p_user, p_hash, now() + interval '10 minutes', 0)
    on conflict (user_id) do update set code_hash = excluded.code_hash, expires_at = excluded.expires_at, tries = 0, created_at = now();
  return true;
end $$;
create or replace function public.kg_svc_code_check(p_user uuid, p_hash text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare r public.reset_codes;
begin
  select * into r from public.reset_codes where user_id = p_user for update;
  if r.user_id is null or r.expires_at < now() or r.tries >= 5 then return false; end if;
  if r.code_hash <> p_hash then update public.reset_codes set tries = tries + 1 where user_id = p_user; return false; end if;
  delete from public.reset_codes where user_id = p_user;
  return true;
end $$;
create or replace function public.kg_svc_reset_target(p_caller uuid, p_membership uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare m public.memberships; ok boolean;
begin
  select * into m from public.memberships where id = p_membership and role = 'player';
  if m.id is null or not exists (select 1 from public.profiles where id = m.user_id and username is not null) then return null; end if;
  select exists (select 1 from public.memberships a where a.club_id = m.club_id and a.user_id = p_caller and a.role = 'admin' and a.status = 'active'
                   and (a.owner or coalesce((a.perms->>'club')::boolean, true))) into ok;
  if not ok then return null; end if;
  update public.profiles set must_change = true where id = m.user_id;
  insert into public.events(user_id, club_id, kind, meta) values (p_caller, m.club_id, 'child_password_reset', '{}'::jsonb);
  return m.user_id;
end $$;
create or replace function public.kg_svc_clear_must_change(p_user uuid)
returns void language sql security definer set search_path = '' as $$
  update public.profiles set must_change = false where id = p_user;
$$;

-- ---------- hesabı silme: başkan kulübü açıkken hesabını silemez ----------
create function public.kg_delete_account()
returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  if exists (select 1 from public.memberships m join public.clubs c on c.id = m.club_id where m.user_id = uid and m.owner and c.status <> 'cancelled') then
    raise exception 'sole_admin' using errcode = '42501';
  end if;
  insert into public.events(user_id, kind, meta) values (null, 'account_deleted', jsonb_build_object('user', uid));
  delete from auth.users where id = uid;
end $$;

-- ---------- yetkiler ----------
do $$ declare f record; begin
  for f in select p.oid::regprocedure as sig, p.proname from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname like 'kg\_%' loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sig);
  end loop;
end $$;
do $$ declare f record; begin
  for f in select p.oid::regprocedure as sig, p.proname from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname in (
      'kg_join_info','kg_join_kids','kg_join_phone','kg_join_verify','kg_submit_lead',
      'kg_bootstrap','kg_load_state','kg_state_version','kg_save_state','kg_publish_views','kg_members','kg_link_create','kg_link_off','kg_approve','kg_reject',
      'kg_set_perms','kg_remove_member','kg_set_logo','kg_kid_search','kg_veli_add_kid','kg_veli_remove_kid','kg_prefs_set','kg_password_set','kg_join',
      'kg_delete_account','kg_track','kg_update_club','kg_update_profile') loop
    execute format('grant execute on function %s to authenticated', f.sig);
    if f.proname in ('kg_join_info','kg_join_kids','kg_join_phone','kg_join_verify','kg_submit_lead') then
      execute format('grant execute on function %s to anon', f.sig);
    end if;
  end loop;
end $$;
do $$ declare f record; begin
  for f in select p.oid::regprocedure as sig from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname like 'kg\_svc\_%' loop
    execute format('grant execute on function %s to service_role', f.sig);
  end loop;
end $$;

commit;
-- Bitti. "Success. No rows returned" görmeniz yeterli.
