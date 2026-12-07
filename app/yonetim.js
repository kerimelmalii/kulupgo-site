/* KulüpGO yönetim paneli: yalnızca platform yöneticileri (profiles.is_platform_admin) erişebilir.
   Tüm veriler sunucudaki yetki denetimli fonksiyonlardan gelir; bu sayfa kendi başına hiçbir yetki vermez. */
(function(){
'use strict';
var CFG=window.KG_CFG||{},kg=null,me=null,tab='ozet',cache={},filt={clubQ:'',clubS:'',userQ:'',leadS:'',evK:''},dClub=null;
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var dt=function(s,t){if(!s)return '—';var d=new Date(s);if(isNaN(d))return '—';return d.toLocaleDateString('tr-TR',{day:'2-digit',month:'short',year:'numeric'})+(t?' '+d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}):'')};
var ago=function(s){if(!s)return '—';var m=(Date.now()-new Date(s))/6e4;if(m<1)return 'şimdi';if(m<60)return Math.round(m)+' dk önce';if(m<1440)return Math.round(m/60)+' sa önce';return Math.round(m/1440)+' gün önce'};
var days=function(s){return Math.ceil((new Date(s)-Date.now())/864e5)};
var tl=function(n){return Number(n||0).toLocaleString('tr-TR')+' TL'};
var kb=function(n){return n?(n>1048576?(n/1048576).toFixed(1)+' MB':Math.round(n/1024)+' KB'):'—'};
var ROLE={admin:'Yönetici',coach:'Antrenör',player:'Sporcu',veli:'Veli'};
var LS={new:['Yeni','warn'],contacted:['Görüşüldü','neu'],won:['Kazanıldı','good'],lost:['Kaybedildi','neu'],spam:['Spam','bad']};
var LK={demo:'Demo talebi',contact:'İletişim',subscribe:'Abonelik talebi',cancel:'Abonelik iptali',newsletter:'Bülten'};
var EV={signup:'Kayıt oldu',login:'Giriş yaptı',logout:'Çıkış yaptı',club_created:'Kulüp kurdu',club_updated:'Kulüp bilgisini güncelledi',invite_created:'Davet oluşturdu',invite_accepted:'Daveti kabul etti',invite_revoked:'Daveti iptal etti',member_added:'Üye ekledi',member_removed:'Üye çıkardı',password_changed:'Şifre değiştirdi',export:'Veri indirdi',account_deleted:'Hesabını sildi',admin_club_changed:'Yönetici kulüp durumunu değiştirdi',admin_club_deleted:'Yönetici kulübü sildi',owner_created:'Başkan hesabı açıldı',joined:'Davetle katıldı',link_created:'Davet bağlantısı oluşturdu',member_approved:'Üyeyi onayladı',member_rejected:'Başvuruyu reddetti',perms_changed:'Yönetici yetkilerini değiştirdi',kid_added:'Çocuk ekledi',password_set:'Şifre belirledi',terms_accepted:'Sözleşmeleri onayladı',child_password_reset:'Sporcu şifresini yeniledi'};
function toast(m){var t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(function(){t.style.display='none'},3200)}
function errMsg(e){var c=String((e&&(e.code||e.message))||'');if(c.indexOf('forbidden')>=0)return 'Bu işlem için yetkin yok.';if(c==='network')return 'Bağlantı kurulamadı.';if(c.indexOf('confirm_mismatch')>=0)return 'Kulüp adı birebir aynı yazılmalı.';if(/JWT|401|not_authenticated/.test(c))return 'Oturum sona erdi, tekrar giriş yap.';return 'İşlem yapılamadı: '+c}
function status(c){if(c.status==='trial'){var d=days(c.trial_ends_at);return d>0?'<span class="pill '+(d<=7?'warn':'good')+'">Deneme · '+d+' gün</span>':'<span class="pill bad">Deneme bitti</span>'}
  if(c.status==='active'){var p=c.paid_until?days(c.paid_until):null;return '<span class="pill good">Aktif'+(p!=null?' · '+(p>0?p+' gün':'süresi geçti'):'')+'</span>'}
  return c.status==='suspended'?'<span class="pill bad">Askıda</span>':'<span class="pill neu">İptal</span>'}
function csv(name,rows){
  if(!rows.length)return toast('Dışa aktarılacak kayıt yok');
  var keys=Object.keys(rows[0]);var q=function(v){v=v==null?'':typeof v==='object'?JSON.stringify(v):String(v);if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};
  var s='﻿'+keys.join(';')+'\n'+rows.map(function(r){return keys.map(function(k){return q(r[k])}).join(';')}).join('\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/csv;charset=utf-8'}));a.download=name+'-'+new Date().toISOString().slice(0,10)+'.csv';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
function rpc(fn,a){return kg.rpc(fn,a||{},{auth:true,timeout:30000})}
/* KulüpGO sunucu fonksiyonu (başkan hesabı açma) */
function edge(action,body){return kg.auth.getSession().then(function(r){var ss=r&&r.data&&r.data.session;if(!ss)throw {code:'not_authenticated'};
  return fetch(CFG.url.replace(/\/+$/,'')+'/functions/v1/kulupgo',{method:'POST',headers:{apikey:CFG.key,Authorization:'Bearer '+ss.access_token,'Content-Type':'application/json'},body:JSON.stringify(Object.assign({action:action},body||{}))})
    .catch(function(){throw {code:'network'}}).then(function(res){return res.json().catch(function(){return {}}).then(function(j){if(!res.ok||j.error)throw {code:j.error||('http_'+res.status)};return j})})})}
var OWN_ERR={bad_email:'Geçerli bir e-posta adresi yazın.',bad_input:'Kulüp adını yazın (en az 2 harf).',invite_failed:'Davet e-postası gönderilemedi. Supabase e-posta ayarlarını kontrol edin.',rate_limited:'Çok fazla deneme yapıldı; biraz sonra tekrar deneyin.',forbidden:'Bu işlem için yetkiniz yok.',server_not_configured:'Sunucu fonksiyonu kurulmamış.',http_404:'Sunucu fonksiyonu (kulupgo) bulunamadı.'};
function ownerForm(id){var l=id?(cache.leads||[]).find(function(x){return x.id===id}):null;l=l||{};
  var d=$('drawer'),p=$('dPn');d.classList.add('open');document.body.style.overflow='hidden';
  var f=function(lb,n,v,t,ex){return '<label class="f">'+lb+'<input name="'+n+'" type="'+(t||'text')+'" value="'+esc(v||'')+'" '+(ex||'')+'></label>'};
  p.innerHTML='<div style="display:flex;justify-content:space-between;gap:10px;align-items:start"><div><h2 id="dT">Başkan hesabı aç</h2><span class="sub">Telefonla doğrulanan kulüp için</span></div><button class="btn sm" data-a="closeD" aria-label="Kapat">Kapat</button></div>'+
   '<form class="card" id="ownerF" data-lead="'+esc(l.id||'')+'">'+f('Başkanın adı soyadı','full_name',l.name,'text','required maxlength="80" autocomplete="off"')+f('E-posta','email',l.email,'email','required maxlength="120" autocomplete="off"')+
   f('Telefon','phone',l.phone,'tel','maxlength="20"')+f('Kulüp adı','club',l.club,'text','required minlength="2" maxlength="80"')+f('Şehir','city',l.city,'text','maxlength="40"')+
   '<p class="sub">Kulüp ve başkan hesabı açılır, 30 günlük kullanım süresi şimdi başlar. Başkana şifresini belirlemesi için davet e-postası gider. Bu e-postayla zaten bir hesap varsa kulüp o hesaba bağlanır.</p>'+
   '<div class="acts"><button class="btn pri" type="submit">Hesabı aç ve davet gönder</button></div></form>';
  p.querySelector('input').focus()}
document.addEventListener('submit',function(e){if(e.target.id!=='ownerF')return;e.preventDefault();var F=e.target,b=F.querySelector('button[type=submit]');if(b.disabled)return;
  var v=function(n){return F.elements[n].value.trim()};b.disabled=true;b.textContent='Açılıyor…';
  edge('create-owner',{email:v('email'),full_name:v('full_name'),phone:v('phone'),club:v('club'),city:v('city'),lead_id:F.dataset.lead||null}).then(function(r){
    toast(r.invited?'Kulüp açıldı; başkana davet e-postası gönderildi.':'Kulüp açıldı ve mevcut hesaba bağlandı.');closeD();cache.clubs=null;
    return rpc('adm_overview').then(function(o){cache.ov=o;shell();show('talepler')})
  }).catch(function(x){b.disabled=false;b.textContent='Hesabı aç ve davet gönder';toast(OWN_ERR[x&&x.code]||errMsg(x))})});

/* ---------- giriş ---------- */
function loginView(msg){
  $('root').innerHTML='<div class="login"><div class="logo"><img src="/marka/kulupgo-logo-acik-zemin.png" alt="KulüpGO" height="26"><small>Yönetim</small></div><h1 style="margin-top:22px">Yönetici girişi</h1><p class="sub" style="margin-top:6px">Bu sayfa yalnızca KulüpGO ekibi içindir.</p>'+
  '<form id="lf" novalidate><input type="email" name="e" placeholder="E-posta" autocomplete="username" aria-label="E-posta" maxlength="120"><input type="password" name="p" placeholder="Şifre" autocomplete="current-password" aria-label="Şifre" maxlength="72"><p class="err" id="le" role="alert">'+esc(msg||'')+'</p><button class="btn pri" type="submit" style="min-height:50px">Giriş yap</button></form><p class="sub" style="margin-top:16px;font-size:14px">Şifreni mi unuttun? Yönetim paneli, app.kulupgo.com hesabınla aynı e-posta ve şifreyi kullanır. <a href="/#sifre" style="color:#101D34;font-weight:700">Şifremi unuttum</a></p></div>';
  $('lf').addEventListener('submit',function(e){e.preventDefault();var f=e.target,b=f.querySelector('button');b.disabled=true;
    kg.auth.signInWithPassword({email:f.e.value.trim().toLowerCase(),password:f.p.value}).then(function(r){b.disabled=false;if(r.error)return $('le').textContent=/invalid/i.test(r.error.message)?'E-posta veya şifre hatalı.':/confirm/i.test(r.error.message)?'E-posta doğrulanmamış.':'Giriş yapılamadı.';boot()})});
  setTimeout(function(){var i=document.querySelector('#lf input');if(i)i.focus()},30);
}
function boot(){
  if(!window.KGClient||!CFG.url||!CFG.key){$('root').innerHTML='<div class="login"><h1>Kurulum bekleniyor</h1><p>config.js içine Supabase adresi ve anahtarı girilmeli.</p></div>';return}
  kg=kg||KGClient.createKG(CFG.url,CFG.key);
  kg.auth.getSession().then(function(r){
    var s=r.data&&r.data.session;if(!s)return loginView();
    me=s.user;
    return rpc('adm_overview').then(function(o){cache.ov=o;shell();show(tab)}).catch(function(e){
      if(String(e.code||'').indexOf('forbidden')>=0){$('root').innerHTML='<div class="login"><h1>Yetkin yok</h1><p>'+esc(me.email)+' hesabı KulüpGO yöneticisi değil.</p><button class="btn" data-a="out">Çıkış yap</button></div>';return}
      loginView(errMsg(e))});
  });
}
function shell(){
  var ov=cache.ov||{};
  $('root').innerHTML='<header class="top"><div class="in"><div class="logo"><img src="/marka/kulupgo-logo-acik-zemin.png" alt="KulüpGO" height="26"><small>Yönetim</small></div><span class="grow"></span><span class="who">'+esc(me.email)+'</span><button class="btn sm" data-a="refresh">Yenile</button><button class="btn sm" data-a="out">Çıkış</button></div>'+
  '<nav class="tabs" aria-label="Bölümler">'+[['ozet','Özet'],['kulupler','Kulüpler'],['kullanicilar','Kullanıcılar'],['talepler','Talepler'+(ov.leads_new?'<b>'+ov.leads_new+'</b>':'')],['olaylar','Olay kaydı']].map(function(t){return '<button data-a="tab" data-t="'+t[0]+'" aria-pressed="'+(tab===t[0])+'">'+t[1]+'</button>'}).join('')+'</nav></header><main id="main" tabindex="-1"></main>';
}
function show(t){tab=t;document.querySelectorAll('.tabs button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===t)});
  var m=$('main');if(!m)return;m.innerHTML='<div class="empty">Yükleniyor…</div>';
  ({ozet:vOzet,kulupler:vClubs,kullanicilar:vUsers,talepler:vLeads,olaylar:vEvents}[t]||vOzet)(m)}

/* ---------- özet ---------- */
function vOzet(m){
  Promise.all([rpc('adm_overview'),rpc('adm_clubs',{p_q:''}),rpc('adm_leads',{p_status:'new'})]).then(function(r){
    var o=cache.ov=r[0],cl=cache.clubs=r[1],ld=r[2];
    var T=[['Aylık gelir (aktif, KDV hariç)',tl(o.mrr),'navy'],['Kulüp',o.clubs],['Denemede',o.trial],['Aktif abonelik',o.active],['Deneme bitti',o.trial_expired],['Askıda',o.suspended],['Kullanıcı',o.users],['E-postası doğrulanmamış',o.unconfirmed],['Son 7 gün kayıt',o.signups_7],['Son 30 gün kayıt',o.signups_30],['Son 7 gün aktif kullanıcı',o.active_7],['Yeni talep',o.leads_new]];
    var ending=cl.filter(function(c){return c.status==='trial'&&days(c.trial_ends_at)<=7}).sort(function(a,b){return new Date(a.trial_ends_at)-new Date(b.trial_ends_at)}).slice(0,10);
    var recent=cl.slice(0,8);
    m.innerHTML='<div class="grid">'+T.map(function(x){return '<div class="tile '+(x[2]||'')+'"><b>'+esc(x[1])+'</b><span>'+x[0]+'</span></div>'}).join('')+'</div>'+
    '<div class="cols"><div class="card"><h3>Denemesi bitmek üzere / biten</h3><div class="list">'+(ending.map(function(c){return '<div class="it"><span><b>'+esc(c.name)+'</b><span class="sub">'+esc(c.owner_email||'')+' · '+esc(c.owner_phone||'')+'</span></span><span>'+status(c)+' <button class="btn sm" data-a="club" data-id="'+esc(c.id)+'">Aç</button></span></div>'}).join('')||'<div class="empty">Yok</div>')+'</div></div>'+
    '<div class="card"><h3>Yeni talepler</h3><div class="list">'+(ld.slice(0,8).map(function(l){return '<div class="it"><span><b>'+esc(l.name)+'</b> · '+esc(LK[l.kind]||l.kind)+'<span class="sub">'+esc(l.club||'')+' · <a href="mailto:'+esc(l.email)+'">'+esc(l.email)+'</a> '+(l.phone?'· <a href="tel:'+esc(l.phone)+'">'+esc(l.phone)+'</a>':'')+'</span></span><span class="sub">'+ago(l.created_at)+'</span></div>'}).join('')||'<div class="empty">Yeni talep yok</div>')+'</div></div></div>'+
    '<div class="card"><h3>Son kurulan kulüpler</h3><div class="list">'+(recent.map(function(c){return '<div class="it"><span><b>'+esc(c.name)+'</b><span class="sub">'+esc(c.city)+' · '+esc(c.owner_name||'')+' · '+dt(c.created_at)+'</span></span><span>'+status(c)+' <button class="btn sm" data-a="club" data-id="'+esc(c.id)+'">Aç</button></span></div>'}).join('')||'<div class="empty">Henüz kulüp yok</div>')+'</div></div>';
  }).catch(function(e){m.innerHTML='<div class="empty">'+esc(errMsg(e))+'</div>'});
}

/* ---------- kulüpler ---------- */
function vClubs(m){
  rpc('adm_clubs',{p_q:filt.clubQ}).then(function(cl){cache.clubs=cl;
    var S=[['','Tümü'],['trial','Denemede'],['expired','Deneme bitti'],['active','Aktif'],['suspended','Askıda'],['cancelled','İptal']];
    var list=cl.filter(function(c){return !filt.clubS||(filt.clubS==='expired'?c.status==='trial'&&days(c.trial_ends_at)<=0:filt.clubS==='trial'?c.status==='trial'&&days(c.trial_ends_at)>0:c.status===filt.clubS)});
    m.innerHTML='<div class="bar"><input type="search" id="cq" placeholder="Kulüp, şehir veya e-posta ara" value="'+esc(filt.clubQ)+'" aria-label="Kulüp ara">'+S.map(function(s){return '<button class="chip" data-a="cs" data-v="'+s[0]+'" aria-pressed="'+(filt.clubS===s[0])+'">'+s[1]+'</button>'}).join('')+'<button class="btn sm" data-a="csv" data-k="clubs">CSV indir</button></div>'+
    '<div class="tw"><table><thead><tr><th>Kulüp</th><th>Sahibi</th><th>Durum</th><th>Üye</th><th>Oyuncu</th><th>Son etkinlik</th><th>Veri</th><th>Kayıt</th></tr></thead><tbody>'+
    (list.map(function(c){return '<tr class="click" data-a="club" data-id="'+esc(c.id)+'" tabindex="0"><td><b>'+esc(c.name)+'</b><span class="sub">'+esc(c.city)+(c.website_addon?' · Web sitesi':'')+'</span></td><td>'+esc(c.owner_name||'')+'<span class="sub">'+esc(c.owner_email||'')+'</span><span class="sub">'+esc(c.owner_phone||c.phone||'')+'</span></td><td>'+status(c)+'</td><td>'+c.members+'</td><td>'+(c.players||0)+'</td><td>'+ago(c.last_seen_at)+'</td><td>'+kb(c.data_bytes)+'</td><td>'+dt(c.created_at)+'</td></tr>'}).join('')||'<tr><td colspan="8" class="empty">Kayıt yok</td></tr>')+'</tbody></table></div>';
    var q=$('cq');q.addEventListener('keydown',function(e){if(e.key==='Enter'){filt.clubQ=q.value.trim();vClubs(m)}});
  }).catch(function(e){m.innerHTML='<div class="empty">'+esc(errMsg(e))+'</div>'});
}
function openClub(id){
  var c=(cache.clubs||[]).find(function(x){return x.id===id});
  if(!c){rpc('adm_clubs',{p_q:''}).then(function(cl){cache.clubs=cl;if(cl.some(function(x){return x.id===id}))openClub(id)});return}
  dClub=c;var d=$('drawer'),p=$('dPn');d.classList.add('open');document.body.style.overflow='hidden';
  p.innerHTML='<div class="empty">Yükleniyor…</div>';
  rpc('adm_club_detail',{p_club:id}).then(function(x){
    var plus=function(n){var base=Math.max(Date.now(),new Date(c.trial_ends_at).getTime());return new Date(base+n*864e5).toISOString()};
    p.innerHTML='<div style="display:flex;justify-content:space-between;gap:10px;align-items:start"><div><h2 id="dT">'+esc(c.name)+'</h2><span class="sub">'+esc(c.city)+' · kuruldu '+dt(c.created_at)+'</span></div><button class="btn sm" data-a="closeD" aria-label="Kapat">Kapat</button></div>'+
    '<div class="card"><div class="kv"><span>Durum</span><span>'+status(c)+'</span><span>Deneme bitişi</span><b>'+dt(c.trial_ends_at)+'</b><span>Ödeme geçerliliği</span><b>'+dt(c.paid_until)+'</b><span>Paket</span><b>Standart · 1.500 TL/ay'+(c.website_addon?' + web sitesi 500 TL':'')+'</b><span>Sahibi</span><b>'+esc(c.owner_name||'—')+'</b><span>E-posta</span><a href="mailto:'+esc(c.owner_email||'')+'">'+esc(c.owner_email||'—')+'</a><span>Telefon</span>'+(c.owner_phone?'<a href="tel:'+esc(c.owner_phone)+'">'+esc(c.owner_phone)+'</a>':'<b>—</b>')+'<span>Oyuncu / üye</span><b>'+(c.players||0)+' / '+c.members+'</b><span>Veri boyutu</span><b>'+kb(c.data_bytes)+'</b><span>Kulüp no</span><span class="mono">'+esc(c.id)+'</span></div></div>'+
    '<div class="card"><h3>Abonelik işlemleri</h3><div class="acts">'+
      '<button class="btn sm" data-a="set" data-s="trial" data-te="'+plus(7)+'">Denemeyi 7 gün uzat</button>'+
      '<button class="btn sm" data-a="set" data-s="trial" data-te="'+plus(30)+'">Denemeyi 30 gün uzat</button></div>'+
      '<label class="f">Ödeme geçerlilik tarihi<input type="date" id="pu" value="'+(c.paid_until?c.paid_until.slice(0,10):new Date(Date.now()+31*864e5).toISOString().slice(0,10))+'"></label>'+
      '<label class="f" style="flex-direction:row;align-items:center;gap:8px;font-weight:600"><input type="checkbox" id="wa" '+(c.website_addon?'checked':'')+'> Web sitesi eklentisi (500 TL/ay)</label>'+
      '<div class="acts"><button class="btn pri sm" data-a="activate">Aktifleştir / ödemeyi kaydet</button><button class="btn sm danger" data-a="set" data-s="suspended">Askıya al</button>'+(c.status!=='trial'?'':'')+'<button class="btn sm danger" data-a="set" data-s="cancelled">İptal et</button></div>'+
      '<p class="sub" style="margin-top:8px">Askıya alınan ve denemesi biten kulüp verisini görür ama değiştiremez. İptal edilen kulüp hiç giriş yapamaz.</p></div>'+
    '<div class="card"><h3>Notlar</h3><textarea id="nt" maxlength="2000" placeholder="Örn. 12.12 havale geldi, fatura no 2026-014" style="width:100%;border:1.5px solid var(--line);border-radius:12px;padding:10px"></textarea><div class="acts"><button class="btn sm pri" data-a="note">Not ekle</button></div><div class="list">'+(x.notes.map(function(n){return '<div class="it"><span class="msg">'+esc(n.note)+'</span><span class="sub">'+dt(n.created_at,1)+'<br>'+esc(n.by||'')+'</span></div>'}).join('')||'<div class="empty">Not yok</div>')+'</div></div>'+
    '<div class="card"><h3>Kullanıcılar</h3><div class="list">'+(x.members.map(function(u){return '<div class="it"><span><b>'+esc(u.full_name||u.email)+'</b><span class="sub">'+ROLE[u.role]+' · '+esc(u.email)+'</span></span><span class="sub">'+ago(u.last_seen_at)+'</span></div>'}).join('')||'<div class="empty">Yok</div>')+
      (x.invites.length?'<p class="sub" style="margin-top:10px">Bekleyen davetler: '+x.invites.map(function(i){return esc(i.email)+' ('+ROLE[i.role]+')'}).join(', ')+'</p>':'')+'</div></div>'+
    '<div class="card"><h3>Son olaylar</h3><div class="list">'+(x.events.map(function(e){return '<div class="it"><span>'+esc(EV[e.kind]||e.kind)+'<span class="sub">'+esc(e.email||'')+'</span></span><span class="sub">'+dt(e.created_at,1)+'</span></div>'}).join('')||'<div class="empty">Yok</div>')+'</div></div>'+
    '<div class="card" style="border-color:var(--bad-soft)"><h3>Kulübü kalıcı olarak sil</h3><p class="sub">Kulübün tüm verisi, üyelikleri ve davetleri silinir. Geri alınamaz. Onay için kulüp adını aynen yaz.</p><label class="f">Kulüp adı<input type="text" id="dc" autocomplete="off"></label><div class="acts"><button class="btn sm destroy" data-a="delclub">Kalıcı olarak sil</button></div></div>';
    $('dPn').focus&&p.querySelector('button').focus();
  }).catch(function(e){p.innerHTML='<div class="empty">'+esc(errMsg(e))+'</div>'});
}
function closeD(){$('drawer').classList.remove('open');document.body.style.overflow='';dClub=null}
function setClub(st,te,pu,wa){
  var c=dClub;if(!c)return;
  if((st==='suspended'||st==='cancelled')&&!confirmBox(st==='suspended'?c.name+' askıya alınsın mı? Kulüp verisini görür ama değiştiremez.':c.name+' iptal edilsin mi? Kulüp kullanıcıları giriş yapamaz.'))return;
  rpc('adm_set_club',{p_club:c.id,p_status:st,p_trial_ends:te||null,p_paid_until:pu===undefined?c.paid_until:pu,p_website:wa==null?c.website_addon:wa}).then(function(){toast('Kulüp güncellendi');return rpc('adm_clubs',{p_q:''})}).then(function(cl){cache.clubs=cl;openClub(c.id);if(tab!=='ozet')show(tab)}).catch(function(e){toast(errMsg(e))});
}
var pendingConfirm=null;
function confirmBox(text){if(pendingConfirm===text){pendingConfirm=null;return true}pendingConfirm=text;toast(text+' Onaylamak için tekrar bas.');setTimeout(function(){if(pendingConfirm===text)pendingConfirm=null},6000);return false}

/* ---------- kullanıcılar ---------- */
function vUsers(m){
  rpc('adm_users',{p_q:filt.userQ}).then(function(us){cache.users=us;
    m.innerHTML='<div class="bar"><input type="search" id="uq" placeholder="E-posta, ad veya telefon ara" value="'+esc(filt.userQ)+'" aria-label="Kullanıcı ara"><button class="btn sm" data-a="csv" data-k="users">CSV indir</button></div>'+
    '<div class="tw"><table><thead><tr><th>Kullanıcı</th><th>Telefon</th><th>Kulüp ve rol</th><th>Doğrulama</th><th>Son giriş</th><th>Kayıt</th><th>İleti izni</th></tr></thead><tbody>'+
    (us.map(function(u){return '<tr><td><b>'+esc(u.full_name||'—')+'</b>'+(u.is_platform_admin?' <span class="pill good">Yönetici</span>':'')+'<span class="sub"><a href="mailto:'+esc(u.email)+'">'+esc(u.email)+'</a></span></td><td>'+(u.phone?'<a href="tel:'+esc(u.phone)+'">'+esc(u.phone)+'</a>':'—')+'</td><td>'+((u.clubs||[]).map(function(c){return '<button class="btn sm" data-a="club" data-id="'+esc(c.club_id)+'">'+esc(c.club)+' · '+ROLE[c.role]+'</button>'}).join(' ')||(u.signup_club?'<span class="sub">Kayıtta: '+esc(u.signup_club)+'</span>':'<span class="sub">Kulübe bağlı değil</span>'))+(u.wants_website?'<span class="sub"><span class="pill warn">Web sitesi istiyor</span></span>':'')+'</td><td>'+(u.email_confirmed_at?'<span class="pill good">Doğrulandı</span>':'<span class="pill warn">Bekliyor</span>')+'</td><td>'+ago(u.last_sign_in_at)+'</td><td>'+dt(u.created_at)+'</td><td>'+(u.marketing_ok?'Evet':'Hayır')+'</td></tr>'}).join('')||'<tr><td colspan="7" class="empty">Kayıt yok</td></tr>')+'</tbody></table></div>';
    var q=$('uq');q.addEventListener('keydown',function(e){if(e.key==='Enter'){filt.userQ=q.value.trim();vUsers(m)}});
  }).catch(function(e){m.innerHTML='<div class="empty">'+esc(errMsg(e))+'</div>'});
}

/* ---------- talepler ---------- */
function vLeads(m){
  rpc('adm_leads',{p_status:filt.leadS}).then(function(ld){cache.leads=ld;
    m.innerHTML='<div class="bar">'+[['','Tümü']].concat(Object.keys(LS).map(function(k){return [k,LS[k][0]]})).map(function(s){return '<button class="chip" data-a="ls" data-v="'+s[0]+'" aria-pressed="'+(filt.leadS===s[0])+'">'+s[1]+'</button>'}).join('')+'<span class="grow"></span><button class="btn sm pri" data-a="ownerForm">Başkan hesabı aç</button><button class="btn sm" data-a="csv" data-k="leads">CSV indir</button></div>'+
    '<div class="tw"><table><thead><tr><th>Tarih</th><th>Tür</th><th>Kişi</th><th>Kulüp</th><th>Mesaj</th><th>Durum ve not</th></tr></thead><tbody>'+
    (ld.map(function(l){return '<tr><td>'+dt(l.created_at,1)+'</td><td>'+esc(LK[l.kind]||l.kind)+'</td><td><b>'+esc(l.name)+'</b><span class="sub"><a href="mailto:'+esc(l.email)+'">'+esc(l.email)+'</a></span>'+(l.phone?'<span class="sub"><a href="tel:'+esc(l.phone)+'">'+esc(l.phone)+'</a></span>':'')+'</td><td>'+esc(l.club||'—')+'<span class="sub">'+esc(l.city||'')+'</span></td><td class="msg">'+esc(l.message||'')+'</td><td><select class="inl" data-lead="'+esc(l.id)+'" aria-label="Durum">'+Object.keys(LS).map(function(k){return '<option value="'+k+'" '+(l.status===k?'selected':'')+'>'+LS[k][0]+'</option>'}).join('')+'</select><textarea data-leadnote="'+esc(l.id)+'" maxlength="2000" placeholder="Not" style="display:block;margin-top:6px;width:100%;min-height:54px;border:1.5px solid var(--line);border-radius:10px;padding:6px 8px">'+esc(l.admin_note||'')+'</textarea><button class="btn sm" style="margin-top:6px" data-a="leadSave" data-id="'+esc(l.id)+'">Kaydet</button>'+(l.kind==='demo'&&l.status!=='won'?' <button class="btn sm pri" data-a="ownerForm" data-id="'+esc(l.id)+'">Başkan hesabı aç</button>':'')+'</td></tr>'}).join('')||'<tr><td colspan="6" class="empty">Talep yok</td></tr>')+'</tbody></table></div>';
  }).catch(function(e){m.innerHTML='<div class="empty">'+esc(errMsg(e))+'</div>'});
}

/* ---------- olay kaydı ---------- */
function vEvents(m){
  rpc('adm_events',{p_kind:filt.evK,p_limit:500}).then(function(ev){
    var K=[['','Tümü'],['signup','Kayıt'],['login','Giriş'],['club_created','Kulüp kuruldu'],['invite_accepted','Davet kabul'],['admin_club_changed','Yönetici işlemi'],['account_deleted','Hesap silme']];
    m.innerHTML='<div class="bar">'+K.map(function(k){return '<button class="chip" data-a="ek" data-v="'+k[0]+'" aria-pressed="'+(filt.evK===k[0])+'">'+k[1]+'</button>'}).join('')+'</div>'+
    '<div class="tw"><table><thead><tr><th>Zaman</th><th>Olay</th><th>Kullanıcı</th><th>Kulüp</th><th>Ayrıntı</th></tr></thead><tbody>'+
    (ev.map(function(e){var mt=e.meta||{};var det=Object.keys(mt).map(function(k){return k+': '+(typeof mt[k]==='object'?JSON.stringify(mt[k]):mt[k])}).join(' · ');return '<tr><td style="white-space:nowrap">'+dt(e.created_at,1)+'</td><td>'+esc(EV[e.kind]||e.kind)+'</td><td>'+esc(e.email||'—')+'</td><td>'+esc(e.club||'—')+'</td><td class="sub">'+esc(det)+'</td></tr>'}).join('')||'<tr><td colspan="5" class="empty">Kayıt yok</td></tr>')+'</tbody></table></div>';
  }).catch(function(e){m.innerHTML='<div class="empty">'+esc(errMsg(e))+'</div>'});
}

/* ---------- olaylar ---------- */
document.addEventListener('click',function(e){
  var el=e.target.closest('[data-a]');if(!el)return;var a=el.dataset.a;
  if(a==='tab')return show(el.dataset.t);
  if(a==='refresh'){rpc('adm_overview').then(function(o){cache.ov=o;shell();show(tab)});return}
  if(a==='out'){kg.auth.signOut().then(function(){location.reload()});return}
  if(a==='club')return openClub(el.dataset.id);
  if(a==='closeD')return closeD();
  if(a==='cs'){filt.clubS=el.dataset.v;return show('kulupler')}
  if(a==='ls'){filt.leadS=el.dataset.v;return show('talepler')}
  if(a==='ek'){filt.evK=el.dataset.v;return show('olaylar')}
  if(a==='set')return setClub(el.dataset.s,el.dataset.te||null);
  if(a==='activate'){var pu=$('pu').value;if(!pu)return toast('Ödeme geçerlilik tarihini seç');return setClub('active',null,new Date(pu+'T23:59:59').toISOString(),$('wa').checked)}
  if(a==='note'){var t=$('nt').value.trim();if(!t)return toast('Not boş olamaz');rpc('adm_add_note',{p_club:dClub.id,p_note:t}).then(function(){toast('Not eklendi');openClub(dClub.id)}).catch(function(x){toast(errMsg(x))});return}
  if(a==='delclub'){var n=$('dc').value;if(n!==dClub.name)return toast('Kulüp adını birebir aynı yaz');if(!confirmBox('Kulüp kalıcı olarak silinecek.'))return;
    rpc('adm_delete_club',{p_club:dClub.id,p_confirm:n}).then(function(){toast('Kulüp silindi');closeD();show(tab)}).catch(function(x){toast(errMsg(x))});return}
  if(a==='ownerForm')return ownerForm(el.dataset.id||'');
  if(a==='leadSave'){var id=el.dataset.id,s=document.querySelector('[data-lead="'+id+'"]').value,nt=document.querySelector('[data-leadnote="'+id+'"]').value;
    rpc('adm_set_lead',{p_lead:id,p_status:s,p_note:nt}).then(function(){toast('Talep güncellendi');return rpc('adm_overview')}).then(function(o){cache.ov=o}).catch(function(x){toast(errMsg(x))});return}
  if(a==='csv'){var k=el.dataset.k;
    if(k==='clubs')csv('kulupler',(cache.clubs||[]).map(function(c){return {kulup:c.name,sehir:c.city,durum:c.status,deneme_bitis:c.trial_ends_at,odeme_gecerli:c.paid_until,web_sitesi:c.website_addon?'evet':'hayir',sahibi:c.owner_name,eposta:c.owner_email,telefon:c.owner_phone,uye:c.members,oyuncu:c.players,kayit:c.created_at}}));
    if(k==='users')csv('kullanicilar',(cache.users||[]).map(function(u){return {ad:u.full_name,eposta:u.email,telefon:u.phone,dogrulandi:u.email_confirmed_at?'evet':'hayir',son_giris:u.last_sign_in_at,kayit:u.created_at,ileti_izni:u.marketing_ok?'evet':'hayir',kulupler:(u.clubs||[]).map(function(c){return c.club+' ('+ROLE[c.role]+')'}).join(', ')}}));
    if(k==='leads')csv('talepler',(cache.leads||[]).map(function(l){return {tarih:l.created_at,tur:LK[l.kind]||l.kind,ad:l.name,eposta:l.email,telefon:l.phone,kulup:l.club,sehir:l.city,mesaj:l.message,durum:LS[l.status]?LS[l.status][0]:l.status,not:l.admin_note}}));
  }
});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&$('drawer').classList.contains('open'))closeD();
  if(e.key==='Enter'&&e.target.matches&&e.target.matches('tr.click'))openClub(e.target.dataset.id);
});
boot();
})();
