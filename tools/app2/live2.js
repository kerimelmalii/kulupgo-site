
/* ---------- açılış ---------- */
function fixState(){
  const d=S||{},e=emptyState();
  for(const k in e)if(d[k]==null)d[k]=e[k];
  S=d;if(typeof sanitizeState==='function')sanitizeState();refreshTeams();
}
const ROLE_OF=m=>m.role==='admin'&&m.owner?'baskan':m.role;
async function kgBoot(){
  if(!LIVE.on)return;
  document.documentElement.classList.add('kg-live');
  authScreen('loading');
  const hash=new URLSearchParams(location.hash.slice(1));
  const hashErr=hash.get('error_description')||hash.get('error');
  const hashType=hash.get('type');
  const jm=location.pathname.match(/^\/katil\/([A-Za-z0-9]{4,12})\/?$/)||(location.hash||'').match(/^#katil-([A-Za-z0-9]{4,12})$/);
  LIVE.kg=KGClient.createKG(KG_CFG.url,KG_CFG.key);
  LIVE.kg.auth.onAuthStateChange((ev)=>{
    if(ev==='PASSWORD_RECOVERY'){LIVE.mode='recovery';setTimeout(()=>authScreen('setpw',{recovery:true}),0)}
    if(ev==='SIGNED_OUT'&&LIVE.user){LIVE.user=null;LIVE.mem=null;authScreen('login',{msg:'Oturumunuz kapandı.'})}
  });
  let session=null;
  try{const r=await LIVE.kg.auth.getSession();session=r.data&&r.data.session}catch(e){}
  if(hashErr){cleanUrl();return authScreen('login',{err:/expired|invalid/i.test(hashErr)?'Bağlantının süresi dolmuş ya da daha önce kullanılmış. Giriş yapmayı deneyin veya yeni bir bağlantı isteyin.':'Bağlantı doğrulanamadı.'})}
  if(jm){cleanUrl();const code=jm[1].toUpperCase();if(session){LS.set('kg-join',JSON.stringify({code}));return afterLogin('')}return startLiveJoin(code)}
  if(hashType==='recovery'||LIVE.mode==='recovery'){cleanUrl();if(session)return authScreen('setpw',{recovery:true})}
  if(hashType==='invite'&&session){cleanUrl();return afterLogin('',{invite:true})}
  if(!session)return authScreen(location.hash==='#sifre'?'forgot':'login');
  if(hashType==='signup'||hashType==='magiclink'||hashType==='email_change')cleanUrl();
  await afterLogin(hashType==='signup'?'E-posta adresiniz doğrulandı.':'');
}
function cleanUrl(){try{history.replaceState(null,'','/')}catch(e){}}
async function afterLogin(welcome,o={}){
  authScreen('loading');
  let b;
  /* davet bağlantısıyla gelip giriş yapan kişi: katılımı tamamla */
  const pj=(()=>{try{return JSON.parse(LS.get('kg-join')||'null')}catch(e){return null}})();
  if(pj&&pj.code&&pj.payload){try{await rpc('kg_join',{p_code:pj.code,p_payload:pj.payload})}catch(e){if(!/already|pending/.test(e.code||''))toast(kgErr(e))}LS.set('kg-join',null)}
  else if(pj&&pj.code){LS.set('kg-join',null);Object.assign(JOIN,{code:pj.code,info:null,step:2,data:{},kids:[],noEmail:false,phoneKids:[],authed:true});
    try{JOIN.info=await rpcAnon('kg_join_info',{p_code:pj.code})}catch(e){JOIN.info={ok:false,err:kgErr(e)}}
    try{const u=(await rpc('kg_bootstrap',{})).user||{};const nm=String(u.full_name||'').trim().split(/\s+/);JOIN.data.first=nm.slice(0,-1).join(' ')||nm[0]||'';JOIN.data.last=nm.length>1?nm[nm.length-1]:'';JOIN.data.phone=u.phone||''}catch(e){}
    return authScreen('join')}
  try{b=await rpc('kg_bootstrap',{})}
  catch(e){
    if((e.code||'').includes('email_not_confirmed'))return authScreen('verify',{email:''});
    if(e.code==='not_authenticated'||e.status===401){try{await LIVE.kg.auth.signOut({scope:'local'})}catch(x){}return authScreen('login',{err:kgErr(e)})}
    return authScreen('error',{err:kgErr(e)});
  }
  LIVE.user=b.user;LIVE.mems=b.memberships||[];LIVE.prefs=b.prefs||{};applyPrefs();
  if(o.invite||b.user.must_change)return authScreen('setpw',{first:true,consent:!b.user.consent_ok});
  if(!b.user.consent_ok&&LIVE.mems.some(m=>m.owner))return authScreen('setpw',{consentOnly:true});
  const act=LIVE.mems.filter(m=>m.status==='active'),pend=LIVE.mems.filter(m=>m.status==='pending');
  if(!act.length)return authScreen(pend.length?'pending':'noclub',{mem:pend[0]});
  const last=LS.get('kg-mem'),m=act.find(x=>x.id===last)||(act.length===1?act[0]:null);
  if(!m)return authScreen('choose');
  await openMembership(m,welcome);
}
async function openMembership(m,welcome){
  authScreen('loading');
  let r;
  try{r=await rpc('kg_load_state',{p_membership:m.id},{timeout:30000})}
  catch(e){return authScreen('error',{err:kgErr(e)})}
  LS.set('kg-mem',m.id);
  LIVE.mem=m;LIVE.club=r.club;LIVE.flags=r.flags||{};LIVE.version=r.version||0;LIVE.views=r.view_refs||[];LIVE.pub={};LIVE.members=null;
  LIVE.owner=!!r.owner;LIVE.perms=r.perms||{};LIVE.pendingCount=r.pending||0;LIVE.kidViews=r.views||{};
  LIVE.staff=r.role==='admin'||r.role==='coach';
  const data=r.data&&Object.keys(r.data).length?r.data:null;
  if(LIVE.staff){S=data?JSON.parse(JSON.stringify(data)):emptyState();LIVE.base=data?JSON.parse(JSON.stringify(data)):null}
  else{
    const refs=r.role==='veli'?(r.refs||[]):[r.ref_id].filter(Boolean);
    const want=refs.includes(LS.get('kg-kid:'+m.id))?LS.get('kg-kid:'+m.id):refs.find(id=>LIVE.kidViews[id])||refs[0]||null;
    S=want&&LIVE.kidViews[want]?JSON.parse(JSON.stringify(LIVE.kidViews[want])):emptyState();
    S.playerPid=S.veliPid=want;LIVE.base=null;
  }
  S.club={name:r.club.name,logo:r.club.logo||null};
  fixState();
  S.nseen={};S.nseen['u:'+LIVE.user.id]=((LIVE.prefs.nseen||{})[LIVE.club.id])||0;
  const role=r.role==='admin'?'admin':r.role;
  UI.uid=LIVE.user.id;UI.role=role;UI.coachId=role==='coach'?r.ref_id:null;
  Object.assign(UI,{rp:null,mTeam:'all',trMode:null,tr:null,mMode:null,mx:null,gMode:null,gx:null,menuOpen:false,bellOpen:false,pendDel:null,team:'all',hTeam:'all'});
  if(TEAMS.length&&!TEAM[UI.gTeam])UI.gTeam=TEAMS[0].id;
  enterLive();
  if(LIVE.staff&&LIVE.flags.writable)publishViews(true);
  try{rpc('kg_track',{p_kind:'login',p_club:LIVE.club.id})}catch(e){}
  if(!LIVE.staff&&!data&&!Object.keys(LIVE.kidViews).length)toast('Kulübünüz henüz sizin için bilgi paylaşmadı. Antrenör veya yönetici uygulamayı açtığında bilgileriniz burada görünür.');
  else if(welcome)toast(welcome);
  else toast('Hoş geldiniz, '+String((LIVE.user.full_name||'').split(' ')[0]||''));
}
function enterLive(){
  const a=$('auth');a.hidden=true;a.innerHTML='';a.classList.remove('kg');document.body.classList.remove('locked');
  document.title='KulüpGO · '+clubName();renderBrand();
  const h=location.hash.slice(1),hv=Object.keys(HASH).find(k=>HASH[k]===h);
  go(hv&&allowedViews().includes(hv)?hv:'home');
}
async function reloadState(quiet){
  if(!LIVE.mem)return;
  try{const r=await rpc('kg_load_state',{p_membership:LIVE.mem.id});
    LIVE.flags=r.flags||{};LIVE.version=r.version||0;LIVE.views=r.view_refs||LIVE.views;LIVE.pendingCount=r.pending||0;LIVE.perms=r.perms||{};LIVE.club=r.club||LIVE.club;
    const keep={};LOCAL_KEYS.forEach(k=>{if(k in S)keep[k]=S[k]});
    if(LIVE.staff){if(r.data&&Object.keys(r.data).length){S=r.data;LIVE.base=JSON.parse(JSON.stringify(r.data))}}
    else{LIVE.kidViews=r.views||{};if(Array.isArray(r.refs)&&LIVE.mem)LIVE.mem.refs=r.refs;const id=S.veliPid&&LIVE.kidViews[S.veliPid]?S.veliPid:(myRefs().find(x=>LIVE.kidViews[x])||S.veliPid);if(id&&LIVE.kidViews[id])S=JSON.parse(JSON.stringify(LIVE.kidViews[id]));S.playerPid=S.veliPid=id}
    Object.assign(S,keep);S.club={name:LIVE.club.name,logo:LIVE.club.logo||null};
    fixState();LIVE.dirty=false;
    if(!document.getElementById('modal').classList.contains('open')&&!UI.trMode&&!UI.mMode&&!UI.gMode)render();
  }catch(e){if(!quiet)toast(kgErr(e))}
}
function sessionLost(){authScreen('login',{err:'Oturumunuz sona erdi. Kaydedilmemiş değişikliğiniz varsa tekrar giriş yaptığınızda kaydedilir.'});LIVE.relogin=true}

/* ---------- kişisel tercihler (sunucuda saklanır: her cihazda aynı) ---------- */
let prefT=null;
function savePrefsSoon(){clearTimeout(prefT);prefT=setTimeout(savePrefs,700)}
async function savePrefs(){
  if(!LIVE.on||!LIVE.user)return;
  if(LIVE.club&&S.nseen){const v=S.nseen['u:'+LIVE.user.id]||0;LIVE.prefs.nseen=Object.assign({},LIVE.prefs.nseen,{[LIVE.club.id]:v})}
  try{await rpc('kg_prefs_set',{p_data:LIVE.prefs})}catch(e){}
}
