
/* ---------- görünüm tercihleri: zemin rengi, yazı boyutu, hareket (koyu tema yok) ---------- */
const ZEMIN={beyaz:['Beyaz','#ffffff','#101d34'],krem:['Krem','#f6f2e7','#101d34'],lacivert:['Lacivert','#101d34','#c5f438']};
const uiPref=()=>{let p=(LIVE.prefs&&LIVE.prefs.ui)||null;if(!p){try{p=JSON.parse(LS.get('kg-ui')||'{}')}catch(e){p={}}}return Object.assign({zemin:'beyaz',size:'normal',calm:false},p)};
function applyPrefs(){
  const p=uiPref(),h=document.documentElement;if(!(p.zemin in ZEMIN))p.zemin='beyaz';
  h.dataset.theme='light';h.dataset.zemin=p.zemin;h.classList.toggle('calm',!!p.calm);h.classList.toggle('big',p.size==='large');
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=p.zemin==='lacivert'?'#101d34':p.zemin==='krem'?'#f6f2e7':'#ffffff';
}
function setUiPref(k,v){
  const p=uiPref();p[k]=v;LS.set('kg-ui',JSON.stringify(p));
  if(LIVE.on&&LIVE.user){LIVE.prefs.ui=p;savePrefsSoon()}
  applyPrefs();
}
/* koyu tema kaldırıldı: eski tercih ne olursa olsun açık görünüm */
getTheme=()=>'light';applyTheme=()=>{document.documentElement.dataset.theme='light'};setTheme=()=>{};
applyPrefs();

/* bildirim tercihleri: canlı kipte hesaba kaydedilir */
const _getPref=getPref,_setPref=setPref;
getPref=function(k){if(!LIVE.on)return _getPref(k);const n=(LIVE.prefs&&LIVE.prefs.notif)||{};return k in n?n[k]:PREF_DEF[k]};
setPref=function(k,v){if(!LIVE.on)return _setPref(k,v);LIVE.prefs.notif=Object.assign({},LIVE.prefs.notif,{[k]:v});savePrefsSoon()};
const _toggleBell=toggleBell;
toggleBell=function(){_toggleBell();if(LIVE.on)savePrefsSoon()};

/* ---------- oturumdaki kişi (canlı) ---------- */
const _curUser=curUser;
curUser=function(){
  if(!LIVE.on)return _curUser();
  if(!LIVE.user||!LIVE.mem)return null;
  const u=LIVE.user,m=LIVE.mem;
  return {id:u.id,email:u.username?'':u.email,username:u.username||'',name:u.full_name||u.username||(u.email||'').split('@')[0]||'Kullanıcı',phone:u.phone||'',
    role:LIVE.owner?'baskan':m.role,ref:m.ref_id||null,refs:m.refs||[],perms:LIVE.perms||{},active:true,mustChange:false};
};
clubName=()=>(S.club&&S.club.name)||(LIVE.club&&LIVE.club.name)||'KulüpGO';
const CLUB_PH='<img src="'+KGO_ICON+'" alt="" width="34" height="34" style="border-radius:10px;display:block">';
logoHtml=function(size){return S.club&&S.club.logo?`<img class="clogo" src="${esc(S.club.logo)}" alt="" style="width:${size}px;height:${size}px">`:CLUB_PH.replace(/34/g,String(size))};
const _renderBrand=renderBrand;
renderBrand=function(){
  _renderBrand();
  document.querySelectorAll('.brand small').forEach(el=>el.textContent=LIVE.on?(LIVE.club&&LIVE.club.city?LIVE.club.city+' · ':'')+'KulüpGO':'Örnek kulüp · KulüpGO');
  const sf=$('sideFoot');
  if(sf){
    if(LIVE.on)sf.innerHTML=`<div class="side-logo">${kgoLogo(22)}</div>`;
    else sf.innerHTML=`<div>Örnek kulüp: değişiklikler yalnızca bu tarayıcıda tutulur.</div><button data-act="reset">Örnek verileri sıfırlayın</button><button data-act="kgExitDemo">Örnek kulüpten çıkın</button><div class="side-logo">${kgoLogo(22)}</div>`;
  }
};
const _renderWho=renderWho;
renderWho=function(){
  if(!LIVE.on)return _renderWho();
  const u=curUser(),el=$('whoBox');if(!el||!u)return;
  el.innerHTML=`<button class="whochip" data-act="go" data-v="settings" title="Hesabım ve ayarlar"><i class="av" style="width:34px;height:34px;background:var(--navy);font-size:13px">${esc(initials(u.name))}</i><span class="whot"><b>${esc(u.name)}</b><small>${ROLE_L[u.role]}</small></span></button><button class="btn sm whoout" data-act="logout">Çıkış</button>`;
};
const _logout=logout;
logout=async function(){
  if(!LIVE.on)return _logout();
  if(LIVE.dirty||LIVE.pushing){clearTimeout(LIVE.timer);await push()}
  if(LIVE.user){clearTimeout(prefT);await savePrefs()}
  try{await rpc('kg_track',{p_kind:'logout',p_club:LIVE.club&&LIVE.club.id})}catch(e){}
  try{await LIVE.kg.auth.signOut()}catch(e){}
  LS.set('kg-mem',null);LIVE.user=null;location.href='/';
};

/* ---------- yetki ve sayfalar ---------- */
const _allowedViews=allowedViews;
allowedViews=function(){
  const a=_allowedViews();
  if((UI.role==='veli'||UI.role==='player')&&!a.includes('fees')){const i=a.indexOf('settings');a.splice(i<0?a.length:i,0,'fees')}
  return a;
};
Object.assign(VIEWS,{fees:'Aidatlar'});Object.assign(HASH,{fees:'aidatlar'});IC.fees=IC.finance;

/* veli ve sporcu: aidat geçmişi */
function vFees(){
  const p=byId(UI.role==='player'?S.playerPid:S.veliPid);if(!p)return '<div class="empty">Kayıtlı oyuncu bulunamadı.</div>';
  const fee=+p.fee||0,paid=(S.tx||[]).filter(t=>t.cat==='Aidat'&&t.pid===p.id).sort((a,b)=>(b.period||b.date).localeCompare(a.period||a.date));
  const start=(p.joined||TODAY).slice(0,7),months=[];let ym=CUR_YM;for(let i=0;i<12&&ym>=start;i++){months.push(ym);const [y,m]=ym.split('-').map(Number);ym=m===1?(y-1)+'-12':y+'-'+String(m-1).padStart(2,'0')}
  const isPaid=ym=>paid.some(t=>t.period===ym);
  const due=months.filter(m=>!isPaid(m));
  return `<div class="card"><div class="row between" style="flex-wrap:wrap;gap:8px"><h3 style="margin:0">${esc(pName(p))} · aidat</h3>${fee?`<span class="pill ${due.length?'warn':'good'}">${due.length?due.length+' ay bekliyor':'Güncel'}</span>`:'<span class="pill neu">Aidat tanımlı değil</span>'}</div>
    <div class="muted" style="font-size:13.5px;margin-top:6px">${fee?`Aylık aidat: <b>${tl(fee)}</b>. Ödemeler kulüp tarafından işlenir; bir yanlışlık görürseniz kulübünüze bildirin.`:'Bu oyuncu için kulüp henüz aidat tanımlamadı.'}</div></div>
  ${fee?`<div class="card"><h3>Aylar</h3><div class="list">${months.map(m=>{const t=paid.find(x=>x.period===m);return `<div class="li"><span class="grow"><b>${ymLabel(m)}</b>${t?`<div class="muted" style="font-size:12.5px">${fmtD(t.date)} tarihinde ödendi</div>`:''}</span><span class="num">${tl(t?t.amount:fee)}</span><span class="pill ${t?'good':m===CUR_YM?'warn':'bad'}">${t?'Ödendi':m===CUR_YM?'Bekliyor':'Ödenmedi'}</span></div>`}).join('')}</div></div>`:''}`;
}

/* ---------- veli: birden fazla çocuk (her çocuğun görünümü ayrı gelir) ---------- */
const kidRec=id=>{const v=LIVE.kidViews[id];return v&&(v.players||[]).find(p=>p.id===id)||null};
const _kidBar=kidBar;
kidBar=function(){
  if(!LIVE.on)return _kidBar();
  const refs=(LIVE.mem&&LIVE.mem.refs)||[];if(!refs.length)return '';
  return `<div class="kidbar" role="tablist" aria-label="Çocuklarım">${refs.map(id=>{const p=kidRec(id),on=id===S.veliPid;
    return p?`<button class="kidchip ${on?'on':''}" role="tab" aria-selected="${on}" data-act="kidSel" data-id="${esc(id)}"><span class="av" style="width:34px;height:34px;background:var(--navy);font-size:13px">${esc(initials(pName(p)))}</span><span><b>${esc(p.first)}</b><small>${esc(((LIVE.kidViews[id].teams||[]).find(t=>t.id===p.team)||{}).name||'')}</small></span></button>`
      :`<button class="kidchip ${on?'on':''}" role="tab" aria-selected="${on}" data-act="kidSel" data-id="${esc(id)}"><span><b>Çocuğunuz</b><small>Bilgiler bekleniyor</small></span></button>`}).join('')}
    <button class="kidchip add" data-act="kidNew"><span class="tplus" style="font-size:22px">+</span><span><b>Çocuk ekleyin</b><small>Doğum tarihiyle doğrulayın</small></span></button></div>`;
};
const _vNoKid=vNoKid;
vNoKid=function(){
  if(!LIVE.on)return _vNoKid();
  const refs=(LIVE.mem&&LIVE.mem.refs)||[];
  if(refs.length)return kidBar()+`<div class="card" style="max-width:640px"><h3>Bilgiler henüz paylaşılmadı</h3><div class="muted" style="font-size:14px">Çocuğunuz hesabınıza bağlandı. Kulübün antrenörü veya yöneticisi uygulamayı açtığında idman, maç ve gelişim bilgileri burada görünür.</div><div class="row" style="margin-top:12px"><button class="btn" data-act="kgReload">Yenileyin</button></div></div>`;
  return `<div class="card" style="max-width:640px"><h3>Çocuğunuzu ekleyin</h3><div class="muted" style="font-size:14px;margin-bottom:12px">Hesabınıza henüz bir çocuk bağlı değil. Çocuğunuzu kulüp kaydında bulun ve doğum tarihiyle doğrulayın; idman, maç ve gelişim bilgileri burada görünür. Birden fazla çocuğunuz varsa hepsini ekleyebilirsiniz.</div>${liveKidFinder('app')}</div>`;
};
const _kidsCard=kidsCard;
kidsCard=function(){
  if(!LIVE.on)return _kidsCard();
  const refs=(LIVE.mem&&LIVE.mem.refs)||[];
  return `<div class="card"><div class="row between" style="flex-wrap:wrap;gap:8px"><h3 style="margin:0">Çocuklarım</h3><button class="btn sm pri" data-act="kidNew">+ Çocuk ekleyin</button></div>
    <div class="list" style="margin-top:6px">${refs.map(id=>{const p=kidRec(id);return `<div class="li"><span class="grow"><b>${p?esc(pName(p)):'Çocuğunuz'}</b><div class="muted" style="font-size:12.5px">${p?'Kulüp numarası '+esc(p.code||'—'):'Bilgiler kulüp tarafından henüz paylaşılmadı'}</div></span><button class="btn sm danger" data-act="kidRemove" data-id="${esc(id)}">${UI.pendDel==='kr'+id?'Kaldırmayı onaylayın':'Kaldırın'}</button></div>`}).join('')||'<div class="muted" style="font-size:13.5px">Henüz çocuk eklenmedi.</div>'}</div></div>`;
};
function switchKid(id){
  const v=LIVE.kidViews[id];LS.set('kg-kid:'+LIVE.mem.id,id);
  const keep={};LOCAL_KEYS.forEach(k=>{if(k in S)keep[k]=S[k]});
  S=v?JSON.parse(JSON.stringify(v)):emptyState();Object.assign(S,keep);S.playerPid=S.veliPid=id;fixState();
  if(TEAMS.length&&!TEAM[UI.gTeam])UI.gTeam=TEAMS[0].id;render();
}

/* ---------- canlı kipte uydurma lig tablosu yok: yalnızca kendi maç sonuçlarımızın özeti ---------- */
const _standingsCard=standingsCard;
standingsCard=function(tid,season){
  if(!LIVE.on)return _standingsCard(tid,season);
  const cur=season===SEASON_CUR;
  const ms=cur?S.matches.filter(m=>m.team===tid&&m.status==='played'&&seasonOf(m.date)===season):(S.archive||[]).filter(a=>a.team===tid&&a.season===season);
  const g=ms.filter(m=>m.us>m.them).length,b=ms.filter(m=>m.us===m.them).length,l=ms.length-g-b,af=ms.reduce((s,m)=>s+(+m.us||0),0),ag=ms.reduce((s,m)=>s+(+m.them||0),0);
  if(!ms.length)return `<div class="card"><h3>${esc(TEAM[tid].name)}</h3><div class="muted">${season} sezonunda henüz oynanan maç yok.</div></div>`;
  return `<div class="card"><h3>${esc(TEAM[tid].name)} · ${season} sezonu</h3><div class="stats"><div><b>${ms.length}</b><span>Maç</span></div><div><b>${g}-${b}-${l}</b><span>G-B-M</span></div><div><b>${g*3+b}</b><span>Puan</span></div><div><b>${af}:${ag}</b><span>Atılan:yenen</span></div></div>
    <p class="muted" style="font-size:12.5px;margin:10px 0 0">Özet yalnızca kulübünüzün girdiği maç sonuçlarından hesaplanır.</p></div>`;
};
const _standingsView=standingsView;
standingsView=function(tids,key){
  const h=_standingsView(tids,key);
  return LIVE.on?h.replace(/<div class="muted" style="font-size:12px">Bizim maçlarımız[\s\S]*?<\/div>\s*$/,''):h;
};

/* ---------- uyarı şeritleri: kullanım süresi ve salt okunur ---------- */
function liveBanner(){
  if(!LIVE.on||!LIVE.club)return '';
  const f=LIVE.flags||{},mgr=UI.role==='admin';
  if(!f.writable){
    const t=f.status==='suspended'?'Kulüp hesabı askıya alındı. Verileriniz güvende; yalnızca görüntüleyebilirsiniz.':'Kullanım süreniz doldu. Verileriniz güvende; değişiklik yapmak için aboneliği başlatın.';
    return `<div class="kg-banner bad" role="status">${t} ${mgr?'<button class="linkbtn" data-act="go" data-v="settings">Abonelik</button>':''}</div>`;
  }
  if(f.status==='trial'&&mgr){const d=daysLeft(f.trial_ends_at);if(d<=7)return `<div class="kg-banner warn" role="status">Ücretsiz kullanım süreniz ${d} gün sonra bitiyor. <button class="linkbtn" data-act="go" data-v="settings">Aboneliği başlatın</button></div>`}
  return '';
}
const _render=render;
render=function(){
  _render();
  const v=$('view');if(!v)return;
  if(!LIVE.on&&!UI.trMode&&!UI.mMode&&!UI.gMode&&UI.uid)v.insertAdjacentHTML('afterbegin','<div class="kg-banner demo" role="status">Örnek kulübü inceliyorsunuz. Değişiklikler yalnızca bu tarayıcıda tutulur. <button class="linkbtn" data-act="kgExitDemo">Örnek kulüpten çıkın</button></div>');
  const b=liveBanner();if(b&&!UI.trMode&&!UI.mMode&&!UI.gMode)v.insertAdjacentHTML('afterbegin',b);
};
/* bekleyen başvurular yapılacaklarda */
const _myTodos=myTodos;
myTodos=function(){
  const out=_myTodos();
  if(LIVE.on&&UI.role==='admin'&&LIVE.pendingCount&&(LIVE.owner||perm('club')))out.unshift({kind:'team',title:LIVE.pendingCount+' başvuru onay bekliyor',text:'Davet bağlantısıyla kaydolan kişileri Kulüp sayfasından onaylayın',view:'club'});
  return out;
};
