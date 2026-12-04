/* ---------- v3.1 görünümü (kullanıcının gönderdiği HTML): yan menü, gösterge ana sayfa, menü yaprağı, zemin rengi, KulüpGO logosu ---------- */
const KGO_L='/marka/kulupgo-logo-acik-zemin.png',KGO_D='/marka/kulupgo-logo-koyu-zemin.png';
const kgoLogo=h=>`<img class="kgo l" src="${KGO_L}" alt="KulüpGO" style="height:${h}px"><img class="kgo d" src="${KGO_D}" alt="KulüpGO" style="height:${h}px">`;
I.menu=ico('<path d="M4 6h16M4 12h16M4 18h16"/>');
const MENU={
  admin:[['home','Ana Sayfa','home'],['calendar','Takvim','cal'],['players','Oyuncular','players'],['teams','Takımlar','teams'],['training','İdman','training'],['matches','Maçlar','ball'],['dev','Gelişim','dev'],['finance','Gelir-Gider','wallet'],['inv','Malzeme','box'],['settings','Ayarlar','gear']],
  coach:[['home','Ana Sayfa','home'],['calendar','Takvim','cal'],['training','İdman','training'],['matches','Maçlar','ball'],['fixture','Fikstür','table'],['players','Oyuncular','players'],['dev','Gelişim','dev'],['settings','Ayarlar','gear']],
  player:[['home','Ana Sayfa','home'],['calendar','Takvim','cal'],['matches','Maçlarım','ball'],['training','İdmanlarım','training'],['dev','Gelişimim','dev'],['profile','Profilim','idc'],['settings','Ayarlar','gear']],
  veli:[['home','Ana Sayfa','home'],['calendar','Takvim','cal'],['child','Oyuncu profili','idc'],['dev','Gelişim','dev'],['myfees','Aidatlar','wallet'],['settings','Ayarlar','gear']]
};
const PARENT={mali:'finance',fees:'finance',salaries:'finance',tx:'finance',cash:'finance',team:'teams',coaches:'teams',search:'players',sport:'matches',users:'settings'};
const menuItems=()=>(MENU[UI.role]||MENU.admin).filter(([v])=>allowedViews().includes(v));
[...new Set(Object.values(MENU).flat().map(x=>x[0]))].forEach(v=>{if(!TABS.includes(v))TABS.push(v)});
const menuCur=()=>{const v=UI.view,m=menuItems().map(x=>x[0]);return m.includes(v)?v:m.includes(PARENT[v])?PARENT[v]:null};
const menuLabel=v=>{const x=menuItems().find(m=>m[0]===v);return x?x[1]:null};
function homeTitle(){return UI.role==='veli'?'Veli Paneli':UI.role==='player'?'Sporcu Paneli':'Ana Sayfa'}
function railFoot(){
  let f=document.getElementById('railFoot');
  if(!f){const r=document.querySelector('.rail');if(!r)return null;f=document.createElement('div');f.className='rail-foot';f.id='railFoot';r.appendChild(f)}
  return f;
}
function chrome(){
  const cur=menuCur(),M=menuItems(),u=me();
  $('rail').innerHTML=M.map(([v,l,ic])=>`<button class="${cur===v?'on':''}" data-act="go" data-v="${v}" ${cur===v?'aria-current="page"':''}>${I[ic]}<span>${l}</span></button>`).join('');
  const f=railFoot();if(f)f.innerHTML=`<button class="rail-me ${UI.view==='account'?'on':''}" data-act="go" data-v="account" aria-label="Hesabım · ${esc(u.name)}"><span class="mebtn" aria-hidden="true">${esc(initials(u.name))}</span><span class="tx2"><b>${esc(u.name)}</b><span>${esc(u.role)}</span></span></button><div class="rail-logo">${kgoLogo(20)}</div>`;
  const onHome=UI.view==='home'&&!UI.menuOpen,lbl=cur&&cur!=='home'?menuLabel(cur):null;
  $('bnav').innerHTML=`<button class="${onHome?'on':''}" data-act="go" data-v="home" ${onHome?'aria-current="page"':''}><i>${I.home}</i><span>Ana Sayfa</span></button>
    <button class="${!onHome?'on':''}" data-act="mMenu" aria-haspopup="dialog" aria-expanded="${!!UI.menuOpen}"><i>${I.menu}</i><span>${UI.menuOpen?'Menü':esc(lbl||'Menü')}</span></button>`;
  const meB=`<button class="mebtn" data-act="go" data-v="account" aria-label="Hesabım · ${esc(u.name)}">${esc(initials(u.name))}</button>`;
  const bar=$('appbar');
  if(UI.view==='home'){
    bar.innerHTML=`<div class="grow"><p class="kicker">${DOW[dowOf(TODAY)]} · ${fmtD(TODAY)}</p><h1>${homeTitle()}</h1></div>${bellBtn()}${meB}`;
  }else{
    const [title,sub]=titleOf(UI.view),top=TABS.includes(UI.view)&&UI.view!=='account'&&UI.view!=='notes';
    bar.innerHTML=`${top?'':`<button class="iconbtn" data-act="back" aria-label="Geri">${I.back}</button>`}<div class="grow"><h1>${top?(menuLabel(UI.view)||title):title}</h1>${sub?`<p>${sub}</p>`:''}</div>${UI.view==='notes'?'':bellBtn()}${meB}`;
  }
  renderMenuSheet();
}
function renderMenuSheet(){
  let el=document.getElementById('msheet');
  if(!el){el=document.createElement('div');el.id='msheet';document.body.appendChild(el)}
  if(!UI.menuOpen){el.innerHTML='';return}
  const cur=menuCur(),u=me();
  el.innerHTML=`<div class="ms-bg" data-act="mMenu"></div><div class="msheet" role="dialog" aria-modal="true" aria-label="Menü"><div class="grip"></div>
    <div class="mh"><div><b>Menü</b><span>${esc(u.name)} · ${esc(u.role)}</span></div><button class="iconbtn" data-act="mMenu" aria-label="Menüyü kapat">${I.x}</button></div>
    <div class="msgrid">${menuItems().filter(([v])=>v!=='home').map(([v,l,ic])=>`<button class="${cur===v?'on':''}" data-act="go" data-v="${v}">${I[ic]}<span>${l}</span></button>`).join('')}
      <button class="${UI.view==='account'?'on':''}" data-act="go" data-v="account">${I.user}<span>Hesabım</span></button></div>
    <div class="ms-logo">${kgoLogo(20)}</div></div>`;
  const f=el.querySelector('.msgrid button');if(f)setTimeout(()=>f.focus({preventScroll:true}),0);
}
Object.assign(ACT,{
  mMenu:()=>{UI.menuOpen=!UI.menuOpen;chrome();if(!UI.menuOpen){const b=document.querySelector('.bnav [data-act=mMenu]');if(b)b.focus()}},
  go:el=>{UI.menuOpen=false;closeModal();leaveSheet();go(el.dataset.v)},
  nav:el=>{UI.menuOpen=false;const set=el.dataset.set?JSON.parse(el.dataset.set):null;closeModal();leaveSheet();if(set)Object.assign(UI,set);go(el.dataset.v)}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&UI.menuOpen){e.stopPropagation();ACT.mMenu()}},true);
window.addEventListener('resize',()=>{if(UI.menuOpen&&innerWidth>=900){UI.menuOpen=false;renderMenuSheet()}});

/* ---------- ana sayfalar (v3.1 göstergeleri) ---------- */
function vHomeAdmin(){
  const g=sumM(CUR_YM,'gelir'),c=sumM(CUR_YM,'gider'),pg=sumM(PREV_YM,'gelir'),mn=monthName(CUR_YM),pm=monthName(PREV_YM);
  const pendA=pendFees(CUR_YM),pendS=sumOf(pendSal(CUR_YM),r=>r.sal);
  const cats={};S.tx.filter(t=>t.kind==='gider'&&t.date.startsWith(PREV_YM)).forEach(t=>cats[t.cat]=(cats[t.cat]||0)+t.amount);
  const cl=Object.entries(cats).sort((a,b)=>b[1]-a[1]),cmax=cl[0]?cl[0][1]:1,fin=can.fin();
  return `<div class="dash">
  <div class="grid g4">
    <div class="card kpi"><div class="l">${mn} geliri</div><div class="v">${tl(g)}</div><div class="s">${pm}: ${tl(pg)}</div></div>
    <div class="card kpi"><div class="l">${mn} gideri</div><div class="v">${tl(c)}</div><div class="s">Ödenmemiş maaş: ${tl(pendS)}</div></div>
    <div class="card kpi"><div class="l">${mn} net</div><div class="v ${g-c>=0?'pos':'neg'}">${tl(g-c)}</div><div class="s">Maaşlar ödenince: ${tl(g-c-pendS)}</div></div>
    <div class="card kpi"><div class="l">Kasa bakiyesi</div><div class="v">${tl(balance())}</div><div class="s">${S.players.length} oyuncu · ${TEAMS.length} takım</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><div class="row between" style="gap:10px;flex-wrap:wrap"><h3 style="margin:0">Gelir ve gider · son 6 ay</h3><button class="btn sm" data-act="finTab" data-t="tx">Tüm hareketler</button></div><div style="margin-top:12px">${S.tx.length?incomeChart():'<div class="muted">Henüz gelir veya gider kaydı yok.</div>'}</div></div>
    <div class="card"><div class="row between" style="margin-bottom:10px;gap:8px;flex-wrap:wrap"><h3 style="margin:0">Bekleyen aidatlar · ${mn}</h3>${pendA.length?`<span class="pill warn">${pendA.length} kişi · ${tl(sumOf(pendA,p=>p.fee))}</span>`:''}</div>
      <div class="list">${pendA.slice(0,5).map(p=>`<div class="li">${av(p,32)}<span class="grow"><b>${esc(pName(p))}</b><div class="muted" style="font-size:12.5px">${teamsLabel(p)}${p.guardian&&p.guardian.name?` · Veli: ${esc(p.guardian.name)}`:''}${p.guardian&&p.guardian.phone?` · ${esc(p.guardian.phone)}`:''}</div></span><span class="num">${tl(p.fee)}</span>${fin?`<button class="btn sm" data-act="payFee" data-id="${p.id}" data-ym="${CUR_YM}">Tahsil et</button>`:''}</div>`).join('')||'<div class="empty">Bu ay bekleyen aidat yok.</div>'}</div>
      ${pendA.length>5?`<button class="btn sm" style="margin-top:8px" data-act="finTab" data-t="fee">Tümünü gör (${pendA.length})</button>`:''}
    </div>
  </div>
  <div class="grid g3">
    <div class="card"><h3>Gider dağılımı · ${pm}</h3>${cl.map(([k,v])=>`<div class="hbar"><span>${esc(k)}</span><span class="t"><i style="width:${v/cmax*100}%"></i></span><span class="num">${tl(v)}</span></div>`).join('')||'<div class="muted">Bu ay gider kaydı yok.</div>'}</div>
    ${attendanceCard()}
    ${alertsCard()}
  </div></div>`;
}
function vHomeCoach(){
  const c=curCoach();if(!c)return '<div class="nothing">Antrenör bulunamadı.</div>';
  const tm=todayMatches(),tt=todayTrainTeams(),T=myTeamObjs();
  return `<div class="dash">
    <div class="hello"><div><div class="muted">${fmtD(TODAY)} · ${DOW[dowOf(TODAY)]}</div><h2>Merhaba ${esc(first(c.name))} Hoca</h2></div>
      <div class="row" style="gap:6px;flex-wrap:wrap">${T.map(t=>`<span class="pill neu">${esc(t.name)}</span>`).join('')||'<span class="pill warn">Takım atanmadı</span>'}</div></div>
    ${tm.map(todayMatchCard).join('')}${tt.map(todayTrainingCard).join('')}
    ${!tm.length&&!tt.length?'<div class="card"><div class="muted">Bugün takımlarının idmanı veya maçı yok.</div></div>':''}
    ${T.length?`<div class="grid ${T.length>1?'g2e':''}">${T.map(teamOverviewCard).join('')}</div>`:''}
  </div>`;
}
function vHomePlayer(){
  const p=byId(S.playerPid);if(!p)return '<div class="nothing">Sporcu kaydı bulunamadı.</div>';
  return `<div class="dash">
    <div class="card hello"><div><div class="muted">Merhaba</div><h3 style="margin:0">${esc(pName(p))}</h3></div><span class="pill neu">${teamsLabel(p)}${p.code?' · ID '+esc(p.code):''}</span></div>
    ${nextTwo(p)}
    <button class="linkcard" data-act="go" data-v="profile"><span style="display:flex;align-items:center;gap:12px;min-width:0">${av(p,40)}<span><b>Profilim</b><span class="muted">Oyuncu kartın, bilgilerin, test sonuçların ve takım geçmişin</span></span></span><span class="chev">${I.chev}</span></button>
  </div>`;
}
function vHomeVeli(){
  const p=byId(S.veliPid);if(!p)return '<div class="nothing">Kayıtlı çocuk bulunamadı.</div>';
  const paid=aidatPaid(p.id,CUR_YM);
  return `<div class="dash">
    <div class="card hello"><div><div class="muted">Hoş geldiniz</div><h3 style="margin:0">${esc(p.guardian&&p.guardian.name||me().name)}</h3><div class="muted" style="font-size:13px">${esc(pName(p))} · ${teamsLabel(p)}${p.code?' · ID '+esc(p.code):''}</div></div>
      ${p.fee>0?`<span class="pill ${paid?'good':'warn'}">${monthName(CUR_YM)} aidatı: ${paid?'Ödendi':'Bekliyor · '+tl(p.fee)}</span>`:''}</div>
    ${nextTwo(p)}
    <div class="card"><h3>${esc(p.first)} için yaklaşan program</h3><div class="list">${upcomingList(p)||'<div class="muted">Önümüzdeki iki haftada planlanmış idman veya maç yok.</div>'}</div></div>
    <button class="linkcard" data-act="go" data-v="child"><span style="display:flex;align-items:center;gap:12px;min-width:0">${av(p,40)}<span><b>Oyuncu profili · ${esc(p.first)}</b><span class="muted">Oyuncu kartı, istatistikler, sakatlık durumu, test sonuçları ve takım geçmişi</span></span></span><span class="chev">${I.chev}</span></button>
    <div class="lockbox">Veli hesabı yalnızca kendi çocuğunun kartını ve takımının programını görür. Antrenörün verdiği puanlar ve notlar sadece antrenör ve yöneticilere açıktır.</div>
  </div>`;
}

/* ---------- zemin rengi (Ayarlar > Görünüm): menü ve giriş ekranı. Varsayılan beyaz. Koyu tema yok. ---------- */
const ZEMIN={beyaz:['Beyaz','#ffffff','#101d34'],krem:['Krem','#f6f2e7','#101d34'],lacivert:['Lacivert','#101d34','#c5f438']};
function applyPrefs(){
  const h=document.documentElement;if(!(PREF.zemin in ZEMIN))PREF.zemin='beyaz';PREF.theme='light';
  h.dataset.theme='light';h.dataset.zemin=PREF.zemin;h.classList.toggle('calm',!!PREF.calm);
  document.body.style.zoom=PREF.size==='large'?'1.12':'';
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=PREF.zemin==='lacivert'?'#101d34':PREF.zemin==='krem'?'#f6f2e7':'#ffffff';
}
function vSettingsV31(){
  const z=PREF.zemin||'beyaz';
  const card=`<div class="card"><h3>Görünüm</h3><p class="pref-h">Zemin rengi</p><p class="muted" style="margin:0 0 12px;font-size:13px">Menünün ve giriş ekranının zemini. Bu cihazda saklanır.</p>
    <div class="zopts" role="radiogroup" aria-label="Zemin rengi">${Object.entries(ZEMIN).map(([k,[n,bg,sel]])=>`<button class="zopt" role="radio" aria-checked="${z===k}" data-act="pref" data-k="zemin" data-v="${k}"><span class="zprev" aria-hidden="true" style="--zsel:${sel}"><i style="background:${bg}"></i><i></i></span><span class="zl"><span>${n}${k==='beyaz'?' <span class="muted" style="font-weight:600;font-size:12px">· varsayılan</span>':''}</span>${z===k?I.check:''}</span></button>`).join('')}</div>`;
  // eski Tema (Açık/Koyu/Otomatik) seçimini kaldır, yerine zemin rengini koy
  return vSettings().replace(/<div class="card"><h3>Görünüm<\/h3>\s*<p class="pref-h">Tema<\/p>[\s\S]*?<p class="pref-h" style="margin-top:18px">Yazı boyutu<\/p>/,card+'<p class="pref-h" style="margin-top:18px">Yazı boyutu</p>');
}
VIEWF.settings=()=>vSettingsV31();

/* ---------- giriş ekranı: solda zemin paneli ve KulüpGO logosu ---------- */
const PITCH='<svg viewBox="0 0 320 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 20h292M14 20v164" opacity=".3"/><path d="M14 52a32 32 0 0 0 32-32"/><path d="M40 40Q150 -6 214 92" stroke-dasharray="8 9"/><path d="M196 140l12 12M208 140l-12 12M256 128l12 12M268 128l-12 12" opacity=".5"/></g><circle cx="32" cy="34" r="9" fill="#c5f438" stroke="#101d34" stroke-width="2.4"/><circle cx="218" cy="100" r="13" fill="#c5f438" stroke="#101d34" stroke-width="2.4"/><text x="218" y="105" text-anchor="middle" font-family="Manrope,Arial" font-weight="800" font-size="13" fill="#101d34">9</text></svg>';
const lgSide=()=>`<aside class="lg-side" aria-label="KulüpGO">${kgoLogo(36)}<div class="lg-copy"><p class="kicker">Futbol kulübü yönetimi</p><h2>Takımın seni bekliyor.</h2><p>Yönetici, antrenör, sporcu ve veli aynı girişi kullanır. Seni rolüne uygun ekrana yönlendiririz.</p></div><div class="lg-art">${PITCH}</div></aside>`;
function authCard(inner){return `<div class="lg2">${lgSide()}<div class="lg-main">${_authCard(inner)}</div></div>`}
function showLogin(err){_showLogin(err);const el=loginEl();if(el.querySelector('.lg2'))return;el.innerHTML=`<div class="lg2">${lgSide()}<div class="lg-main">${el.innerHTML}</div></div>`;const i=el.querySelector('[name=email]');if(i)setTimeout(()=>i.focus({preventScroll:true}),30)}

/* ---------- Gelir-Gider: v3.1'deki tek sayfa (sekmeli) ---------- */
function allowedViews(){
  const base=['home','calendar','account','notes','settings'];
  return base.concat({
    admin:['search','finance','mali','fees','salaries','tx','cash','teams','team','coaches','players','sport','matches','training','fixture','dev','inv'],
    coach:['search','training','matches','fixture','players','dev'],
    player:['matches','training','dev','profile'],
    veli:['dev','myfees','child']
  }[UI.role]||[]);
}
function go(v){
  if(!allowedViews().includes(v))v='home';
  if(TABS.includes(v))UI.stack=v==='home'?[]:[{view:'home',y:0}];
  else if(UI.view!==v){UI.stack.push({view:UI.view,y:window.scrollY,team:UI.teamId});if(UI.stack.length>20)UI.stack.shift()}
  UI.view=v;UI.inSheet=false;UI.pendDel=null;UI.pendAll=false;
  setHash();render();window.scrollTo(0,0);
  if(v!=='home')armGuard();
  if(v==='search'){const n=$('sq');if(n)n.focus()}else $('view').focus({preventScroll:true});
}
Object.assign(HASH,{finance:'gelir-gider',tx:'hareketler'});
VIEWS.finance='Gelir-Gider';
if(!UI.finYm)UI.finYm=CUR_YM;if(!UI.finTab)UI.finTab='tx';
VIEWF.finance=()=>vFinance();
Object.assign(ACT,{finTab:el=>{UI.finTab=el.dataset.t;UI.finYm=UI.finYm||CUR_YM;if(UI.view!=='finance')go('finance');else render()}});
