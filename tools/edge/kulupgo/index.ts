// KulüpGO sunucu fonksiyonu · sürüm 2 (8 Aralık 2026)
// Supabase › Edge Functions › "kulupgo". JWT doğrulaması KAPALI olmalı (yayınlanabilir anahtar JWT değildir);
// kimlik denetimi aşağıda her işlemde ayrıca yapılır.
// Gerekli gizli değişkenler (Supabase › Edge Functions › Secrets): RESEND_API_KEY
// Supabase'in kendi sağladıkları: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (veya SUPABASE_SECRET_KEYS)
// İşlemler: create-owner, join-child, child-forgot, child-reset, owner-reset-child

const URL_ = (Deno.env.get("SUPABASE_URL") || "").replace(/\/+$/, "");
const SECRET = (() => {
  const legacy = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (legacy) return legacy;
  try {
    const all = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    return all.default || Object.values(all)[0] || "";
  } catch { return ""; }
})() as string;
const RESEND = Deno.env.get("RESEND_API_KEY") || "";
const APP = "https://app.kulupgo.com";
const FROM = "KulüpGO <no-reply@kulupgo.com>";
const CHILD_DOMAIN = "uye.kulupgo.com";
const ORIGINS = new Set(["https://app.kulupgo.com", "https://kulupgo.com", "https://www.kulupgo.com"]);
const UNAME = /^[a-z0-9](?:[a-z0-9._]{1,18})[a-z0-9]$/;

class Fail extends Error { constructor(public code: string, public status = 400) { super(code); } }

function svcHeaders(extra: Record<string, string> = {}) {
  const h: Record<string, string> = { apikey: SECRET, "Content-Type": "application/json", ...extra };
  if (!SECRET.startsWith("sb_")) h.Authorization = "Bearer " + SECRET; // eski tip (JWT) anahtar
  return h;
}

async function rpc(name: string, args: Record<string, unknown>) {
  const r = await fetch(`${URL_}/rest/v1/rpc/${name}`, { method: "POST", headers: svcHeaders(), body: JSON.stringify(args) });
  const t = await r.text();
  let j: unknown = null; try { j = t ? JSON.parse(t) : null; } catch { /* boş */ }
  if (!r.ok) {
    const m = (j && (j as { message?: string }).message) || `db_${r.status}`;
    console.error("rpc", name, r.status, m);
    throw new Fail(/^[a-z_]+$/.test(m) ? m : "server_error", r.status >= 500 ? 500 : 400);
  }
  return j;
}

async function authAdmin(method: string, path: string, body?: unknown) {
  const r = await fetch(`${URL_}/auth/v1${path}`, { method, headers: svcHeaders(), body: body ? JSON.stringify(body) : undefined });
  const t = await r.text();
  let j: Record<string, unknown> = {}; try { j = t ? JSON.parse(t) : {}; } catch { /* boş */ }
  return { ok: r.ok, status: r.status, data: j };
}

// isteği yapan oturumun kullanıcısı (erişim anahtarı Supabase Auth'a sorularak doğrulanır)
async function caller(req: Request): Promise<string> {
  const tok = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!tok || tok.startsWith("sb_")) throw new Fail("not_authenticated", 401);
  const r = await fetch(`${URL_}/auth/v1/user`, { headers: { apikey: SECRET, Authorization: "Bearer " + tok } });
  if (!r.ok) throw new Fail("not_authenticated", 401);
  const u = await r.json();
  if (!u || !u.id) throw new Fail("not_authenticated", 401);
  return u.id as string;
}

function clientIp(req: Request) {
  return (req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0] || req.headers.get("x-real-ip") || "yok").trim().slice(0, 60);
}
async function limit(key: string, max: number, secs: number) {
  if (!(await rpc("kg_svc_rate", { p_key: key, p_max: max, p_secs: secs }))) throw new Fail("rate_limited", 429);
}

const pwOk = (p: unknown) => typeof p === "string" && p.length >= 8 && p.length <= 72 && /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(p) && /\d/.test(p);
const clean = (s: unknown, n: number) => String(s ?? "").replace(/[<>"`\\]/g, "").trim().slice(0, n);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

function randInt(max: number) { // eşit dağılımlı rastgele sayı
  const a = new Uint32Array(1), lim = Math.floor(0x100000000 / max) * max;
  do { crypto.getRandomValues(a); } while (a[0] >= lim);
  return a[0] % max;
}
const sixDigits = () => String(randInt(1000000)).padStart(6, "0");
function tempPassword() {
  const L = "abcdefghjkmnpqrstuvwxyz", D = "23456789";
  let s = ""; for (let i = 0; i < 6; i++) s += L[randInt(L.length)];
  for (let i = 0; i < 4; i++) s += D[randInt(D.length)];
  return s;
}
async function sha(s: string) {
  const b = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}
const codeHash = (uid: string, code: string) => sha(`kulupgo-sifre:${uid}:${code}`);

async function sendMail(to: string[], subject: string, html: string, text: string) {
  if (!RESEND) throw new Fail("mail_not_configured", 500);
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: "Bearer " + RESEND, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to, subject, html, text }),
  });
  if (!r.ok) { console.error("resend", r.status, await r.text()); throw new Fail("mail_failed", 502); }
}

function childCodeMail(username: string, code: string) {
  const subject = `Sporcu hesabı şifre yenileme kodu: ${code}`;
  const text = `Merhaba,\n\nKulüpGO'da "${username}" kullanıcı adlı sporcu hesabı için şifre yenileme istendi.\n` +
    `Kod: ${code}\nKod 10 dakika geçerlidir. Bu isteği siz ya da çocuğunuz yapmadıysa bu e-postayı dikkate almayın; şifre değişmez.\n\nKulüpGO · kulupgo.com`;
  const html = `<!doctype html><html lang="tr"><body style="margin:0;background:#f4f6fa;font-family:Arial,Helvetica,sans-serif;color:#0f1b33">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6fa;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e3e8f0">
<tr><td style="background:#0f2347;padding:22px 28px;color:#ffffff;font-size:20px;font-weight:bold">KulüpGO</td></tr>
<tr><td style="padding:28px">
<p style="margin:0 0 14px;font-size:16px;line-height:1.55">Merhaba,</p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.6">KulüpGO'da <b>${esc(username)}</b> kullanıcı adlı sporcu hesabı için şifre yenileme istendi. Bu hesap size bağlı olduğu için kod size gönderildi.</p>
<div style="margin:0 0 18px;padding:18px;border-radius:12px;background:#eef3fb;text-align:center;font-size:32px;letter-spacing:8px;font-weight:bold;color:#0f2347">${code}</div>
<p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#44516b">Kod 10 dakika geçerlidir.</p>
<p style="margin:0;font-size:14px;line-height:1.6;color:#44516b">Bu isteği siz ya da çocuğunuz yapmadıysa bu e-postayı dikkate almayın; şifre değişmez.</p>
</td></tr><tr><td style="padding:16px 28px;border-top:1px solid #e3e8f0;font-size:12px;color:#7a869c">KulüpGO · <a href="https://kulupgo.com" style="color:#7a869c">kulupgo.com</a></td></tr>
</table></td></tr></table></body></html>`;
  return { subject, html, text };
}

type Body = Record<string, unknown>;
const actions: Record<string, (b: Body, req: Request) => Promise<Record<string, unknown>>> = {

  // Yönetim paneli: doğrulanan kulüp için başkan hesabı açar; 30 günlük süre şimdi başlar
  async "create-owner"(b, req) {
    const me = await caller(req);
    if (!(await rpc("kg_svc_is_platform_admin", { p_user: me }))) throw new Fail("forbidden", 403);
    const email = String(b.email || "").trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 120 || email.endsWith("@" + CHILD_DOMAIN)) throw new Fail("bad_email");
    const club = clean(b.club, 80), name = clean(b.full_name, 80), phone = clean(b.phone, 20), city = clean(b.city, 40);
    if (club.length < 2) throw new Fail("bad_input");
    const lead = typeof b.lead_id === "string" && /^[0-9a-f-]{36}$/i.test(b.lead_id) ? b.lead_id : null;
    let uid = (await rpc("kg_svc_user_by_email", { p_email: email })) as string | null;
    let invited = false;
    if (!uid) {
      const r = await authAdmin("POST", `/invite?redirect_to=${encodeURIComponent(APP + "/")}`, { email, data: { full_name: name, phone } });
      if (!r.ok) { console.error("invite", r.status, r.data); throw new Fail(r.status === 429 ? "rate_limited" : "invite_failed", 502); }
      uid = (r.data.id as string) || ((r.data.user as Record<string, unknown> | undefined)?.id as string);
      if (!uid) uid = (await rpc("kg_svc_user_by_email", { p_email: email })) as string | null;
      if (!uid) throw new Fail("invite_failed", 502);
      invited = true;
    }
    const clubId = await rpc("kg_svc_create_owner", { p_user: uid, p_by: me, p_club: club, p_city: city, p_phone: phone, p_name: name, p_lead: lead });
    return { ok: true, club_id: clubId, invited };
  },

  // E-postası olmayan küçük sporcu: kullanıcı adı ve şifreyle hesap; başkan onayıyla kulübe girer
  async "join-child"(b, req) {
    const username = String(b.username || "").trim().toLowerCase();
    if (!UNAME.test(username) || /[._]{2}/.test(username)) throw new Fail("bad_username");
    if (!pwOk(b.password)) throw new Fail("weak_password");
    const code = String(b.code || "").trim().toUpperCase();
    const chk = (await rpc("kg_svc_link_check", { p_code: code, p_username: username, p_ip: clientIp(req) })) as { ok: boolean; error?: string };
    if (!chk.ok) throw new Fail(chk.error || "link_invalid", chk.error === "rate_limited" ? 429 : 400);
    const p = (b.payload && typeof b.payload === "object" ? b.payload : {}) as Body;
    const payload = {
      first: clean(p.first, 40), last: clean(p.last, 40), phone: clean(p.phone, 20), birth: /^\d{4}-\d{2}-\d{2}$/.test(String(p.birth || "")) ? String(p.birth) : "",
      pos: clean(p.pos, 20), foot: clean(p.foot, 10), g_name: clean(p.g_name, 60), g_rel: clean(p.g_rel, 10), g_phone: clean(p.g_phone, 20),
    };
    if (payload.first.length < 2 || payload.last.length < 2) throw new Fail("bad_input");
    const consent = clean(b.consent, 20);
    const r = await authAdmin("POST", "/admin/users", {
      email: `${username}@${CHILD_DOMAIN}`, password: b.password, email_confirm: true,
      user_metadata: { username, full_name: `${payload.first} ${payload.last}`, phone: payload.phone, terms_ok: true, consent_version: consent, join: { code, payload } },
    });
    if (!r.ok) {
      const m = JSON.stringify(r.data);
      if (/already|exists|registered/i.test(m)) throw new Fail("username_taken");
      if (/password/i.test(m)) throw new Fail("weak_password");
      console.error("create child", r.status, m); throw new Fail("server_error", 502);
    }
    return { ok: true };
  },

  // Sporcu şifresini unuttu: 6 haneli kod bağlı velinin e-postasına gider
  async "child-forgot"(b, req) {
    const username = String(b.username || "").trim().toLowerCase();
    if (!UNAME.test(username)) throw new Fail("bad_username");
    await limit("cf:" + clientIp(req), 10, 3600);
    const c = (await rpc("kg_svc_child", { p_username: username })) as { ok: boolean; user?: string; emails?: string[] };
    if (!c.ok || !c.user) return { ok: true }; // var olmayan kullanıcı adı açığa çıkmasın
    const emails = (c.emails || []).filter((e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)).slice(0, 4);
    if (!emails.length) throw new Fail("no_guardian");
    const code = sixDigits();
    if (!(await rpc("kg_svc_code_set", { p_user: c.user, p_hash: await codeHash(c.user, code) }))) throw new Fail("rate_limited", 429);
    const m = childCodeMail(username, code);
    await sendMail(emails, m.subject, m.html, m.text);
    return { ok: true };
  },

  async "child-reset"(b, req) {
    const username = String(b.username || "").trim().toLowerCase();
    const code = String(b.code || "").replace(/\D/g, "");
    if (!UNAME.test(username) || code.length !== 6) throw new Fail("invalid_code");
    if (!pwOk(b.password)) throw new Fail("weak_password");
    await limit("cr:" + clientIp(req), 20, 3600);
    const c = (await rpc("kg_svc_child", { p_username: username })) as { ok: boolean; user?: string };
    if (!c.ok || !c.user) throw new Fail("invalid_code");
    if (!(await rpc("kg_svc_code_check", { p_user: c.user, p_hash: await codeHash(c.user, code) }))) throw new Fail("invalid_code");
    const r = await authAdmin("PUT", `/admin/users/${c.user}`, { password: b.password });
    if (!r.ok) { if (/password/i.test(JSON.stringify(r.data))) throw new Fail("weak_password"); throw new Fail("server_error", 502); }
    await rpc("kg_svc_clear_must_change", { p_user: c.user });
    return { ok: true };
  },

  // Başkan: yalnızca kullanıcı adıyla giriş yapan sporcuların şifresini yeniler (geçici şifre; ilk girişte değiştirilir)
  async "owner-reset-child"(b, req) {
    const me = await caller(req);
    const mid = String(b.membership || "");
    if (!/^[0-9a-f-]{36}$/i.test(mid)) throw new Fail("bad_input");
    await limit("or:" + me, 30, 3600);
    const target = (await rpc("kg_svc_reset_target", { p_caller: me, p_membership: mid })) as string | null;
    if (!target) throw new Fail("forbidden", 403);
    const password = tempPassword();
    const r = await authAdmin("PUT", `/admin/users/${target}`, { password });
    if (!r.ok) { console.error("reset child", r.status, r.data); throw new Fail("server_error", 502); }
    return { ok: true, password };
  },
};

Deno.serve(async (req) => {
  const origin = req.headers.get("Origin") || "";
  const cors: Record<string, string> = {
    "Access-Control-Allow-Origin": ORIGINS.has(origin) ? origin : "https://app.kulupgo.com",
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
  const out = (status: number, body: unknown) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return out(405, { error: "method_not_allowed" });
  if (!URL_ || !SECRET) return out(500, { error: "server_not_configured" });
  try {
    const len = Number(req.headers.get("content-length") || "0");
    if (len > 20000) throw new Fail("too_large", 413);
    const b = (await req.json().catch(() => ({}))) as Body;
    const fn = actions[String(b.action || "")];
    if (!fn) throw new Fail("unknown_action", 404);
    return out(200, await fn(b, req));
  } catch (e) {
    if (e instanceof Fail) return out(e.status, { error: e.code });
    console.error(e);
    return out(500, { error: "server_error" });
  }
});
