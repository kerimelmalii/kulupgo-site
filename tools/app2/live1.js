
/* =====================================================================
   KulüpGO canlı katman: hesaplar Supabase'de, kulüp verisi sunucuda.
   Bu katman yalnızca canlı kipte (MODE==='live') devreye girer; örnek kulüp kipinde çekirdek olduğu gibi çalışır.
   ===================================================================== */
const SITE='https://kulupgo.com',SUPPORT='info@kulupgo.com',CONSENT_V='2026-12-08',CHILD_DOMAIN='uye.kulupgo.com';
const KGO_L='/marka/kulupgo-logo-acik-zemin.png',KGO_D='/marka/kulupgo-logo-koyu-zemin.png',KGO_ICON='/icon-192.png';
const kgoLogo=h=>`<img class="kgo l" src="${KGO_L}" alt="KulüpGO" style="height:${h}px;width:auto"><img class="kgo d" src="${KGO_D}" alt="KulüpGO" style="height:${h}px;width:auto">`;
const $=id=>document.getElementById(id);
const LIVE={on:MODE==='live',kg:null,user:null,mems:[],mem:null,club:null,flags:{},version:0,base:null,staff:false,owner:false,perms:{},
  dirty:false,pushing:false,again:false,timer:null,retry:0,views:[],pub:{},kidViews:{},prefs:{},members:null,memLoading:false,busy:false,screen:'',pendingCount:0};
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
/* sunucuya hiç gönderilmeyen, yalnızca ekranda kullanılan alanlar */
const LOCAL_KEYS=['users','invites','club','prefs','nseen'];

/* ---------- hata metinleri ---------- */
const kgErr=e=>{
  const c=String((e&&(e.code||e.message||e.error_code))||'');
  const M={network:'Bağlantı kurulamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.',
    invalid_credentials:'E-posta / kullanıcı adı veya şifre hatalı.',invalid_login:'E-posta / kullanıcı adı veya şifre hatalı.',
    email_not_confirmed:'E-posta adresiniz henüz doğrulanmadı. Gelen kutunuzdaki bağlantıya tıklayın (gereksiz klasörüne de bakın).',
    over_email_send_rate_limit:'Kısa sürede çok fazla e-posta istendi. Birkaç dakika sonra tekrar deneyin.',
    over_request_rate_limit:'Çok fazla deneme yapıldı. Birkaç dakika sonra tekrar deneyin.',rate_limited:'Çok fazla deneme yapıldı. Birkaç dakika sonra tekrar deneyin.',
    weak_password:'Şifre çok zayıf. En az 8 karakter kullanın; harf ve rakam içersin.',same_password:'Yeni şifre eskisiyle aynı olamaz.',
    otp_expired:'Kodun süresi dolmuş ya da kod hatalı. Yeni bir kod isteyin.',invalid_code:'Kod hatalı ya da süresi dolmuş.',
    user_already_exists:'Bu e-posta adresiyle bir hesap zaten var. Giriş yapın; giriş yaptıktan sonra katılımınız tamamlanır.',email_exists:'Bu e-posta adresiyle bir hesap zaten var.',
    username_taken:'Bu kullanıcı adı alınmış. Başka bir kullanıcı adı deneyin.',bad_username:'Kullanıcı adı 3–20 karakter olmalı; yalnızca küçük harf (Türkçe karakter olmadan), rakam, nokta ve alt çizgi kullanılabilir.',
    forbidden:'Bu işlem için yetkiniz yok.',read_only:'Kulüp hesabı şu an salt okunur. Abonelik durumunu Ayarlar sayfasından kontrol edin.',
    last_admin:'Kulübün son yöneticisi çıkarılamaz.',owner_protected:'Kulüp başkanının hesabı kaldırılamaz.',
    sole_admin:'Kulübün başkanısınız. Hesabınızı silmeden önce kulübün kapatılması için '+SUPPORT+' adresine yazın.',
    too_large:'Kulüp verisi çok büyüdü. Lütfen '+SUPPORT+' ile iletişime geçin.',not_authenticated:'Oturumunuz sona erdi. Lütfen tekrar giriş yapın.',
    club_closed:'Bu kulüp hesabı kapatılmış.',link_invalid:'Bu davet bağlantısı kapatılmış ya da süresi dolmuş.',bad_input:'Bilgileri kontrol edip tekrar deneyin.',
    birth_mismatch:'Doğum tarihi kulüp kaydıyla uyuşmuyor.',not_found:'Kayıt bulunamadı.',already_member:'Bu kişi zaten kulübe bağlı.',pending:'Başvurunuz henüz onaylanmadı.',
    no_guardian:'Bu hesaba bağlı bir veli e-postası bulunamadı. Şifrenizi yenilemesi için kulüp başkanınıza başvurun.',not_child:'Bu işlem yalnızca kullanıcı adıyla açılan sporcu hesapları içindir.',
    conflict:'Başka bir cihazdaki değişikliklerle çakıştı; tekrar deneyin.',logo_too_large:'Logo dosyası çok büyük.',
    mail_failed:'Kod e-postası gönderilemedi. Birkaç dakika sonra tekrar deneyin.',mail_not_configured:'Kod e-postası şu an gönderilemiyor. Lütfen '+SUPPORT+' adresine yazın.',
    server_not_configured:'Sunucu şu an yanıt veremiyor. Lütfen '+SUPPORT+' adresine yazın.',http_404:'Sunucu şu an yanıt veremiyor. Lütfen '+SUPPORT+' adresine yazın.'};
  for(const k in M)if(c.includes(k))return M[k];
  if(/JWT|jwt|401/.test(c))return M.not_authenticated;
  return 'Bir sorun oluştu. Tekrar deneyin; sürerse '+SUPPORT+' adresine yazın.';
};
const pwOk=v=>typeof v==='string'&&v.length>=8&&v.length<=72&&/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(v)&&/\d/.test(v);
const unameOk=v=>/^[a-z0-9](?:[a-z0-9._]{1,18})[a-z0-9]$/.test(v)&&!/[._]{2}/.test(v);
const loginId=v=>{v=String(v||'').trim();return v.includes('@')?normEmail(v):(v.toLocaleLowerCase('tr').replace(/ı/g,'i')+'@'+CHILD_DOMAIN)};
const isChildEmail=e=>String(e||'').endsWith('@'+CHILD_DOMAIN);
const dateTR=s=>{if(!s)return '—';const d=new Date(s);return isNaN(d)?'—':d.toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})};
const daysLeft=s=>Math.ceil((new Date(s)-Date.now())/864e5);
const slugify=s=>normName(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'kulup';

/* ---------- uzak çağrılar ---------- */
async function rpc(name,args,o){return LIVE.kg.rpc(name,args||{},Object.assign({auth:true},o||{}))}
async function rpcAnon(name,args){return LIVE.kg.rpc(name,args||{},{auth:false})}
async function fn(action,body,auth){
  const cfg=window.KG_CFG,headers={apikey:cfg.key,'Content-Type':'application/json'};
  if(auth){const {data:{session}}=await LIVE.kg.auth.getSession();if(!session)throw Object.assign(new Error('not_authenticated'),{code:'not_authenticated'});headers.Authorization='Bearer '+session.access_token}
  else headers.Authorization='Bearer '+cfg.key;
  let r;const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),25000);
  try{r=await fetch(cfg.url.replace(/\/+$/,'')+'/functions/v1/kulupgo',{method:'POST',headers,signal:ctl.signal,body:JSON.stringify(Object.assign({action},body||{}))})}
  catch(e){throw Object.assign(new Error('network'),{code:'network'})}finally{clearTimeout(t)}
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok||!j||j.error)throw Object.assign(new Error((j&&j.error)||('http_'+r.status)),{code:(j&&j.error)||('http_'+r.status),status:r.status});
  return j;
}

/* ---------- eşitleme durumu ---------- */
function syncEl(){let e=$('sync');if(!e){e=document.createElement('div');e.id='sync';e.className='sync';e.setAttribute('role','status');e.setAttribute('aria-live','polite');document.body.appendChild(e)}return e}
let syncHide;
function setSync(s){
  if(!LIVE.on)return;const e=syncEl();clearTimeout(syncHide);
  const T={saving:'Kaydediliyor…',saved:'Kaydedildi',offline:'Bağlantı yok · tekrar denenecek',error:'Kaydedilemedi',ro:'Salt okunur'};
  e.textContent=T[s]||'';e.className='sync show '+s;if(s==='saved')syncHide=setTimeout(()=>{e.className='sync'},1600);
}
window.addEventListener('beforeunload',e=>{if(LIVE.on&&(LIVE.dirty||LIVE.pushing)){e.preventDefault();e.returnValue=''}});

/* ---------- kaydetme ---------- */
function emptyState(){
  return {v:19,notifs:[],nseq:0,archTeamTr:[],archTr:[],archive:[],teams:[],coaches:[],playerPid:null,nextCode:1,startBalance:0,players:[],trainings:[],matches:[],staff:[],tx:[],veliPid:null,
    templates:[],tests:[],reports:[],items:[],moves:[],assigns:[],transfers:[],catsCustom:{gelir:[],gider:[]},catsHidden:{gelir:[],gider:[]}};
}
const stripLocal=o=>{const x={};for(const k in o)if(!LOCAL_KEYS.includes(k))x[k]=o[k];return x};
const _coreSave=save;
save=function(){
  if(!LIVE.on)return _coreSave();
  if(!LIVE.mem)return;
  if(!LIVE.staff){savePrefsSoon();return}
  if(!LIVE.flags.writable){roNotice();return}
  LIVE.dirty=true;setSync('saving');clearTimeout(LIVE.timer);LIVE.timer=setTimeout(push,800);
};
let roShown=0;
function roNotice(){
  setSync('ro');if(Date.now()-roShown<4000)return;roShown=Date.now();
  toast(LIVE.flags.status==='suspended'?'Kulüp hesabı askıya alındı; değişiklik kaydedilmedi. Verileriniz güvende.':'Kullanım süresi doldu; değişiklik kaydedilmedi. Verileriniz güvende, Ayarlar › Abonelik bölümünden devam edebilirsiniz.');
}
async function push(){
  if(!LIVE.on||!LIVE.staff||!LIVE.dirty)return;
  if(LIVE.pushing){LIVE.again=true;return}
  LIVE.pushing=true;const snap=JSON.parse(JSON.stringify(stripLocal(S)));LIVE.dirty=false;
  try{
    const v=await rpc('kg_save_state',{p_club:LIVE.club.id,p_data:snap,p_base:LIVE.version},{timeout:30000});
    LIVE.version=v;LIVE.base=snap;LIVE.retry=0;if(!LIVE.dirty)setSync('saved');schedulePublish();
  }catch(e){
    const c=e.code||'';
    if(c==='conflict'){LIVE.dirty=true;await mergeRemote()}
    else if(c==='read_only'){LIVE.flags.writable=false;roNotice()}
    else if(c==='not_authenticated'||e.status===401){LIVE.dirty=true;setSync('error');sessionLost()}
    else if(c==='too_large'){LIVE.dirty=true;setSync('error');toast(kgErr(e))}
    else{LIVE.dirty=true;setSync('offline');LIVE.retry=Math.min(LIVE.retry+1,6);clearTimeout(LIVE.timer);LIVE.timer=setTimeout(push,1500*2**LIVE.retry)}
  }finally{
    LIVE.pushing=false;
    if(LIVE.again||(LIVE.dirty&&LIVE.retry===0)){LIVE.again=false;clearTimeout(LIVE.timer);LIVE.timer=setTimeout(push,300)}
  }
}
const jeq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function merge3(b,l,s){
  if(jeq(l,b))return s;if(jeq(s,b))return l;
  const isObj=x=>x&&typeof x==='object'&&!Array.isArray(x);
  if(Array.isArray(l)&&Array.isArray(s)&&Array.isArray(b)&&[...l,...s,...b].every(x=>isObj(x)&&x.id!=null)){
    const mb=new Map(b.map(x=>[x.id,x])),ml=new Map(l.map(x=>[x.id,x])),ms=new Map(s.map(x=>[x.id,x])),out=[];
    for(const id of new Set([...s.map(x=>x.id),...l.map(x=>x.id)])){
      const xb=mb.get(id),xl=ml.get(id),xs=ms.get(id);
      if(xl&&xs)out.push(xb?merge3(xb,xl,xs):xl);
      else if(xl){if(!xb||!jeq(xl,xb))out.push(xl)}
      else if(xs){if(!xb||!jeq(xs,xb))out.push(xs)}
    }
    return out;
  }
  if(isObj(l)&&isObj(s)&&isObj(b)){
    const o={};
    for(const k of new Set([...Object.keys(s),...Object.keys(l)])){
      if(!(k in l)){if(k in b&&jeq(s[k],b[k]))continue;o[k]=s[k];continue}
      if(!(k in s)){if(k in b&&jeq(l[k],b[k]))continue;o[k]=l[k];continue}
      o[k]=merge3(b[k],l[k],s[k]);
    }
    return o;
  }
  return l;
}
async function mergeRemote(){
  try{
    const r=await rpc('kg_load_state',{p_membership:LIVE.mem.id});
    const server=r.data&&Object.keys(r.data).length?r.data:emptyState();
    const keep={};LOCAL_KEYS.forEach(k=>{if(k in S)keep[k]=S[k]});
    const merged=merge3(LIVE.base||emptyState(),stripLocal(JSON.parse(JSON.stringify(S))),server);
    S=Object.assign(merged,keep);LIVE.base=server;LIVE.version=r.version;LIVE.flags=r.flags||LIVE.flags;
    fixState();if(!document.getElementById('modal').classList.contains('open')&&!UI.trMode&&!UI.mMode&&!UI.gMode)render();
    toast('Başka bir cihazdaki değişikliklerle birleştirildi');
    LIVE.dirty=true;clearTimeout(LIVE.timer);LIVE.timer=setTimeout(push,200);
  }catch(e){setSync('offline');LIVE.timer=setTimeout(push,5000)}
}
/* başka bir cihazda yapılan değişiklikleri arada bir çek (yalnızca açık sayfada, düzenleme yokken) */
const myRefs=()=>!LIVE.mem?[]:LIVE.mem.role==='veli'?(LIVE.mem.refs||[]):[LIVE.mem.ref_id].filter(Boolean);
async function pollRemote(){
  if(!LIVE.on||!LIVE.mem||LIVE.dirty||LIVE.pushing||document.hidden)return;
  if(document.getElementById('modal').classList.contains('open')||UI.trMode||UI.mMode||UI.gMode)return;
  try{const r=await rpc('kg_state_version',{p_membership:LIVE.mem.id});
    if(r&&r.version>LIVE.version&&!LIVE.dirty)await reloadState(true);
    if(r&&Array.isArray(r.view_refs)&&LIVE.staff){const nv=r.view_refs.filter(k=>!LIVE.views.includes(k));if(nv.length){LIVE.views=[...new Set([...LIVE.views,...r.view_refs])];publishViews()}}
    if(!LIVE.staff&&myRefs().some(id=>!LIVE.kidViews[id])){await reloadState(true);return}
    if(r&&r.flags)LIVE.flags=r.flags;if(r&&typeof r.pending==='number'&&r.pending!==LIVE.pendingCount){LIVE.pendingCount=r.pending;LIVE.members=null;renderBellSafe()}}catch(e){}
}
setInterval(pollRemote,45000);
/* bilgisi henüz yayımlanmamış veli/sporcu ekranı daha sık yoklanır */
setInterval(()=>{if(LIVE.on&&!LIVE.staff&&myRefs().some(id=>!LIVE.kidViews[id]))pollRemote()},15000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pollRemote()});

/* ---------- sporcu ve veli için kısıtlı görünüm (yalnızca kendi bilgisi) ---------- */
function buildView(key){
  const veli=key.startsWith('v:'),pid=veli?key.slice(2):key;
  const p=S.players.find(x=>x.id===pid);if(!p)return null;
  const T=new Set((p.teams&&p.teams.length?p.teams:[p.team]).filter(t=>t&&t!=='none'));
  const inT=t=>T.has(t);
  const mate=x=>({id:x.id,first:x.first,last:x.last,pos:x.pos,team:x.team,teams:(x.teams||[]).filter(inT),code:'',birth:x.birth?x.birth.slice(0,4)+'-07-01':'',joined:x.joined||'',
    injuries:[],teamHistory:[],guardian:{name:'',rel:'',phone:'',phone2:''},photo:x.photo||null,phone:'',address:'',school:'',license:'',licenseExp:'',fee:0,salary:0,notes:'',foot:x.foot||'',height:'',weight:''});
  const own={...p,notes:'',salary:0};
  const mates=S.players.filter(x=>x.id!==pid&&(x.teams&&x.teams.length?x.teams:[x.team]).some(inT)).map(mate);
  const trim=o=>{const r={};for(const k in o||{})if(k===pid)r[k]=o[k];return r};
  return {v:19,view:true,playerPid:pid,veliPid:pid,nextCode:0,startBalance:0,
    teams:(S.teams||[]).filter(t=>inT(t.id)),
    coaches:(S.coaches||[]).filter(c=>(c.teams||[]).some(inT)).map(c=>({id:c.id,name:c.name,phone:c.phone||'',email:'',teams:(c.teams||[]).filter(inT)})),
    players:[own,...mates],staff:[],
    trainings:(S.trainings||[]).filter(t=>inT(t.team)).map(t=>({...t,rec:Object.fromEntries(Object.entries(t.rec||{}).filter(([k])=>k===pid).map(([k,v])=>[k,veli?{s:v.s}:{s:v.s,p:v.p}]))})),
    archTr:(S.archTr||[]).filter(a=>a.pid===pid).map(a=>veli?{...a,p:null,avg:null}:a),archTeamTr:(S.archTeamTr||[]).filter(a=>inT(a.team)).map(a=>veli?{...a,avg:null}:a),
    archive:(S.archive||[]).filter(a=>inT(a.team)).map(a=>{const x={...a};if(x.apps)x.apps=trim(x.apps);if(veli&&x.apps)for(const k in x.apps)x.apps[k]={...x.apps[k],rt:null};return x}),
    matches:(S.matches||[]).filter(m=>inT(m.team)).map(m=>{const x={...m};delete x.scout;delete x.report;x.ratings=m.ratings&&!veli?trim(m.ratings):{};return x}),
    tx:(S.tx||[]).filter(t=>t.pid===pid&&t.cat==='Aidat'),
    reports:(S.reports||[]).filter(r=>r.pid===pid&&r.shared).map(r=>({...r,note:''})),
    tests:(S.tests||[]).filter(t=>inT(t.team)).map(t=>({...t,res:trim(t.res||{})})),
    items:(S.items||[]).filter(i=>(S.assigns||[]).some(a=>a.pid===pid&&a.item===i.id)).map(i=>({id:i.id,name:i.name,cat:i.cat,qty:0,min:0,assignable:true,note:''})),
    assigns:(S.assigns||[]).filter(a=>a.pid===pid),moves:[],transfers:[],
    notifs:(S.notifs||[]).filter(n=>(n.aud||'team')==='team'&&inT(n.team)).slice(-80),nseq:S.nseq||0,
    templates:[],catsCustom:{gelir:[],gider:[]},catsHidden:{gelir:[],gider:[]}};
}
function schedulePublish(){clearTimeout(LIVE.pubT);LIVE.pubT=setTimeout(publishViews,1500)}
async function publishViews(force){
  if(!LIVE.on||!LIVE.staff||!LIVE.flags.writable||!LIVE.views.length)return;
  const out={};let n=0;
  for(const key of LIVE.views){const v=buildView(key);if(!v)continue;const h=JSON.stringify(v);if(force||LIVE.pub[key]!==h){out[key]=v;LIVE.pub[key]=h;n++}}
  if(!n)return;
  try{await rpc('kg_publish_views',{p_club:LIVE.club.id,p_views:out},{timeout:30000})}
  catch(e){for(const k in out)delete LIVE.pub[k]}
}
