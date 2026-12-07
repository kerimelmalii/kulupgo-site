
/* ---------- Ayarlar: görünüm, bildirimler, hesap, abonelik ---------- */
vSettings=function(){
  const z=uiPref(),u=curUser()||{},mgr=UI.role==='admin',own=isOwner();
  const tog=(k,t,d)=>`<label class="setrow"><span class="grow"><b>${t}</b><span class="muted" style="display:block;font-size:13px">${d}</span></span><span class="sw"><input type="checkbox" data-ch="pref" data-k="${k}" ${getPref(k)?'checked':''} aria-label="${t}"><i></i></span></label>`;
  const look=`<div class="card"><h3>Görünüm</h3><div class="muted" style="font-size:13px;margin-bottom:12px">Menünün ve giriş ekranının zemin rengi.${LIVE.on?' Tercihleriniz hesabınıza kaydedilir; başka bir cihazdan girdiğinizde de geçerli olur.':''}</div>
    <div class="zopts" role="radiogroup" aria-label="Zemin rengi">${Object.entries(ZEMIN).map(([k,[n,bg,sel]])=>`<button class="zopt" role="radio" aria-checked="${z.zemin===k}" data-act="kgUi" data-k="zemin" data-v="${k}"><span class="zprev" aria-hidden="true" style="--zsel:${sel}"><i style="background:${bg}"></i><i></i></span><span class="zl">${n}${k==='beyaz'?' <span class="muted" style="font-weight:600;font-size:12px">· varsayılan</span>':''}</span></button>`).join('')}</div>
    <div class="setrow" style="cursor:default"><span class="grow"><b>Yazı boyutu</b><span class="muted" style="display:block;font-size:13px">Büyük seçeneği tüm ekranları biraz büyütür.</span></span><span class="seg" role="radiogroup" aria-label="Yazı boyutu"><button class="${z.size!=='large'?'on':''}" data-act="kgUi" data-k="size" data-v="normal" role="radio" aria-checked="${z.size!=='large'}">Normal</button><button class="${z.size==='large'?'on':''}" data-act="kgUi" data-k="size" data-v="large" role="radio" aria-checked="${z.size==='large'}">Büyük</button></span></div>
    <label class="setrow"><span class="grow"><b>Hareketi azaltın</b><span class="muted" style="display:block;font-size:13px">Geçiş ve animasyonları kapatır.</span></span><span class="sw"><input type="checkbox" data-ch="kgCalm" ${z.calm?'checked':''} aria-label="Hareketi azaltın"><i></i></span></label></div>`;
  const notif=`<div class="card"><h3>Bildirimler</h3>${prefRows().map(r=>tog(...r)).join('')}
    <div class="muted" style="font-size:12.5px;margin-top:8px">Kapattığınız bildirim türleri zildeki listede gösterilmez.</div></div>`;
  if(!LIVE.on)return look+notif+`<div class="card"><h3>Hesap</h3><div class="list"><div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">Giriş yapan</span><div><b>${esc(whoLabel())}</b></div></span></div><div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">Kulüp</span><div><b>${esc(clubName())}</b></div></span></div></div>
    <div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn danger" data-act="logout">Çıkış yapın</button></div></div>${UI.role==='veli'?kidsCard():''}
    <div class="card"><h3>Örnek kulüp</h3><div class="muted" style="font-size:13px">Örnek veriler bu tarayıcıda tutulur. Sıfırlarsanız deneme değişiklikleriniz silinir.</div><div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn" data-act="reset">Örnek verileri sıfırlayın</button><button class="btn" data-act="kgExitDemo">Örnek kulüpten çıkın</button></div></div>`;
  const L=LIVE.user||{};
  const acc=`<form id="kgProfile" class="card form" novalidate><h3 class="full" style="margin:0">Hesap</h3>
    <label>Ad soyad<input type="text" name="name" maxlength="80" value="${esc(L.full_name||'')}" autocomplete="name"></label>
    <label>Telefon<input type="tel" name="phone" maxlength="20" value="${esc(L.phone||'')}" autocomplete="tel" inputmode="tel"></label>
    <div class="full muted" style="font-size:13.5px">${L.username?'Kullanıcı adı: <b>'+esc(L.username)+'</b>':'E-posta: <b>'+esc(L.email||'')+'</b>'} · Kulüp: <b>${esc(clubName())}</b> · Rol: <b>${ROLE_L[u.role]||''}</b></div>
    ${u.role==='admin'?`<div class="full"><span class="muted" style="font-size:12.5px">Erişiminiz · kulüp başkanı belirler</span><div style="margin-top:4px">${permSummary(u)}</div></div>`:''}
    ${L.username?'':`<label class="chk full" style="flex-direction:row;align-items:center;gap:8px;color:var(--ink);font-weight:500"><input type="checkbox" name="mkt" ${L.marketing_ok?'checked':''}> Kampanya ve yenilik e-postaları almak istiyorum</label>`}
    <div class="full row" style="gap:8px;flex-wrap:wrap"><button class="btn pri" type="submit">Kaydedin</button><button type="button" class="btn" data-act="pwChange">Şifrenizi değiştirin</button>${LIVE.mems.filter(m=>m.status==='active').length>1?'<button type="button" class="btn" data-act="kgSwitch">Başka kulübe geçin</button>':''}<button type="button" class="btn danger" data-act="logout">Çıkış yapın</button></div></form>`;
  let sub='';
  if(mgr&&LIVE.club){const f=LIVE.flags||{},st=f.status;let pill='',txt='';
    if(st==='trial'){const d=daysLeft(f.trial_ends_at);pill=d>0?`<span class="pill ${d<=7?'warn':'good'}">Ücretsiz kullanım · ${d} gün kaldı</span>`:'<span class="pill bad">Ücretsiz kullanım bitti</span>';
      txt=d>0?`Ücretsiz kullanım süreniz <b>${dateTR(f.trial_ends_at)}</b> tarihinde bitiyor. Süre bitince otomatik ücret alınmaz; verileriniz saklanır ve salt okunur olur.`:'Ücretsiz kullanım süreniz bitti. Verileriniz duruyor ve okunabilir; değişiklik yapmak için aboneliği başlatın.'}
    else if(st==='active'){pill='<span class="pill good">Aktif abonelik</span>';txt=f.paid_until?`Ödemeniz <b>${dateTR(f.paid_until)}</b> tarihine kadar geçerli.`:'Aboneliğiniz aktif.'}
    else if(st==='suspended'){pill='<span class="pill bad">Askıda</span>';txt='Kulüp hesabınız askıya alındı. Verileriniz saklanıyor; hesabı yeniden açmak için bize yazın.'}
    sub=`<div class="card"><div class="row between" style="gap:8px;flex-wrap:wrap"><h3 style="margin:0">Abonelik</h3>${pill}</div>
      <p class="muted" style="margin:10px 0 0;font-size:14px">${txt}</p><div class="muted" style="font-size:13.5px;margin-top:8px">Paket: <b>KulüpGO · aylık 1.500 TL + KDV</b></div>
      ${own&&st!=='active'?`<div class="row" style="margin-top:12px"><button class="btn pri" data-act="kgSubscribe">Aboneliği başlatın</button></div><p class="muted" style="font-size:12.5px;margin:8px 0 0">Talebinizi aldıktan sonra fatura ve ödeme bilgisini e-postayla iletiyoruz. Ödeme onaylanınca hesabınız kesintisiz devam eder.</p>`:''}
      ${own&&st==='active'?`<div class="row" style="margin-top:12px"><button class="btn danger" data-act="kgCancel">Aboneliği sona erdirin</button></div>`:''}
      <p class="muted" style="font-size:12.5px;margin:10px 0 0">Sorularınız için <a href="mailto:${SUPPORT}">${SUPPORT}</a></p></div>`}
  const data=own?`<div class="card"><h3>Kulüp verisi</h3><div class="muted" style="font-size:13.5px">Kulübünüzün tüm kayıtlarını bilgisayarınıza yedek olarak indirebilirsiniz.</div><div class="row" style="margin-top:10px"><button class="btn" data-act="kgExport">Kulüp verisini indirin (JSON)</button></div></div>`:'';
  const danger=`<div class="card"><h3>Hesabı silme</h3><div class="muted" style="font-size:13.5px">Giriş bilgileriniz ve profiliniz kalıcı olarak silinir, kulüp bağlantılarınız kaldırılır. Kulübün kayıtlarındaki bilgiler kulübün sorumluluğunda kalır.</div><div class="row" style="margin-top:10px"><button class="btn danger" data-act="kgDelete">Hesabımı silin</button></div>
    <p class="muted" style="font-size:12.5px;margin:10px 0 0">Kişisel verilerinizle ilgili haklarınız için <a href="${SITE}/#kvkk" target="_blank" rel="noopener">KVKK Aydınlatma Metni</a> · <a href="mailto:${SUPPORT}">${SUPPORT}</a></p></div>`;
  return look+notif+acc+(UI.role==='veli'?kidsCard():'')+sub+data+danger;
};
prefRows=function(){
  if(UI.role==='player'||UI.role==='veli')return [['idman','Yeni ve değişen idmanlar','Antrenör idman eklediğinde veya saatini değiştirdiğinde'],['mac','Maç bildirimleri','Maçın günü ve saati açıklandığında veya güncellendiğinde'],['iptal','İptal ve ertelemeler','İdman veya maç iptal edildiğinde ya da ertelendiğinde']];
  if(UI.role==='coach')return [['team','Kadro değişiklikleri','Yönetici takımınıza oyuncu eklediğinde veya çıkardığında'],['todo','Yapılacaklar hatırlatmaları','Yoklama, puanlama ve tarihi girilmemiş maç hatırlatmaları']];
  return [['activity','Antrenör hareketleri','Antrenörlerin oluşturduğu idman ve maçlar, iptaller'],['todo','Yapılacaklar hatırlatmaları','Onay bekleyen başvuru, takımsız oyuncu, lisans bitişi, bekleyen aidat']];
};

/* ---------- Kulüp sayfası (canlı): üyeler ve davet bağlantıları sunucudan gelir ---------- */
async function loadMembers(force){
  if(!LIVE.on||!LIVE.club)return;
  if(LIVE.memLoading&&!force)return;LIVE.memLoading=true;
  try{const r=await rpc('kg_members',{p_club:LIVE.club.id});LIVE.members=r;mapMembers();LIVE.pendingCount=(r.members||[]).filter(m=>m.status==='pending').length;
    const refs=(r.members||[]).filter(m=>m.status==='active').flatMap(m=>m.role==='player'&&m.ref_id?[m.ref_id]:m.role==='veli'?(m.refs||[]).map(x=>'v:'+x):[]);
    const nv=[...new Set([...LIVE.views,...refs])];if(nv.length!==LIVE.views.length){LIVE.views=nv;publishViews()}
    if(UI.view==='club')render()}
  catch(e){toast(kgErr(e))}finally{LIVE.memLoading=false}
}
function mapMembers(){
  const r=LIVE.members||{};
  S.users=(r.members||[]).map(m=>({id:m.id,email:m.username?'':m.email,username:m.username||'',name:m.name||m.username||m.email||'—',phone:m.phone||'',role:m.owner?'baskan':m.role,
    ref:m.ref_id||null,refs:m.refs||[],perms:m.perms||{},pending:m.status==='pending',team:m.team||'',reg:m.reg||null,created:(m.created_at||'').slice(0,10),active:true,mustChange:false,me:!!m.me}));
  S.invites=(r.links||[]).map(l=>({id:l.id,code:l.code,role:l.role,team:l.team||'',created:(l.created_at||'').slice(0,10),expires:l.expires_at?String(l.expires_at).slice(0,10):null,active:l.active,uses:l.uses||0}));
}
function liveAccTable(list,refHead){
  if(!list.length)return '<div class="empty" style="padding:18px">Henüz hesap yok.</div>';
  const own=isOwner();
  return `<div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>Ad soyad</th><th>Giriş</th><th>${refHead}</th><th></th></tr></thead><tbody>
  ${list.map(u=>{const me=u.me,canDel=!me&&u.role!=='baskan'&&(u.role!=='admin'||own),canPerm=own&&u.role==='admin',canReset=!me&&u.username&&(own||perm('club'));
    return `<tr><td><b>${esc(u.name)}</b>${me?' <span class="pill neu">Siz</span>':''}${u.role==='baskan'?' <span class="pill good">Başkan</span>':''}</td><td>${u.username?'Kullanıcı adı: <b>'+esc(u.username)+'</b>':esc(u.email)}</td><td>${accRef(u)}</td>
    <td class="r"><span class="row" style="gap:6px;justify-content:flex-end;flex-wrap:wrap">${canPerm?`<button class="btn sm" data-act="permEdit" data-id="${u.id}">Yetkiler</button>`:''}${canReset?`<button class="btn sm" data-act="accReset" data-id="${u.id}">${UI.pendDel==='rs'+u.id?'Sıfırlamayı onaylayın':'Şifreyi sıfırlayın'}</button>`:''}${canDel?`<button class="btn sm danger" data-act="accDel" data-id="${u.id}">${UI.pendDel==='ad'+u.id?'Kaldırmayı onaylayın':'Kaldırın'}</button>`:''}</span></td></tr>`}).join('')}
  </tbody></table></div>`;
}
function livePendingCard(){
  const pend=(S.users||[]).filter(u=>u.pending&&(u.role!=='admin'||isOwner()));
  if(!pend.length)return '';
  return `<div class="card focus"><h3>Onay bekleyen başvurular · ${pend.length}</h3>
    <div class="muted" style="font-size:13px">Bu kişiler davet bağlantısıyla kaydoldu. Onaylamadıkça uygulamaya giremezler; sporcular onaylanınca oyuncu listesine eklenir.</div>
    <div class="list" style="margin-top:6px">${pend.map(u=>`<div class="li"><i class="av" style="width:36px;height:36px;background:var(--navy);font-size:13px;font-style:normal">${esc(initials(u.name))}</i>
      <span class="grow"><b>${esc(u.name)}</b> <span class="pill neu">${ROLE_L[u.role]}</span><div class="muted" style="font-size:12.5px">${u.username?'Kullanıcı adı: '+esc(u.username):esc(u.email)}${u.phone?' · '+esc(u.phone):''}${u.team&&TEAM[u.team]?' · '+esc(TEAM[u.team].name):''} · ${u.created?fmtD(u.created):''}</div>${u.role==='player'&&u.reg?regInfo(u):''}</span>
      <span class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn sm pri" data-act="reqOk" data-id="${u.id}">Onaylayın</button><button class="btn sm" data-act="reqNo" data-id="${u.id}">${UI.pendDel==='rq'+u.id?'Reddi onaylayın':'Reddedin'}</button></span></div>`).join('')}</div></div>`;
}
function liveInvRow(i){
  const exp=i.expires?daysTo(i.expires):null,url=APP_URL+i.code;
  return `<div class="invcard"><div class="row between" style="gap:8px"><span class="pill ${i.role==='player'?'good':i.role==='veli'?'lock':'warn'}">${INV_ROLE[i.role]} bağlantısı</span><span class="muted num" style="font-size:12.5px">${i.uses||0} kişi katıldı</span></div>
    <div class="invcode">${esc(i.code)}</div>
    <div class="muted" style="font-size:12.5px;word-break:break-all">${esc(url)}</div>
    <div class="muted" style="font-size:12.5px">${i.team&&TEAM[i.team]?'Katılanlar <b>'+esc(TEAM[i.team].name)+'</b> takımına eklenir · ':''}${i.role!=='veli'?'Onayınızla katılır · ':''}${exp===null?'Süresiz':exp<0?'<span style="color:var(--bad)">Süresi doldu</span>':'Son gün '+fmtD(i.expires)}</div>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:4px">
      <a class="btn sm pri" href="https://wa.me/?text=${encodeURIComponent(invMsg(i))}" target="_blank" rel="noopener">WhatsApp'ta paylaşın</a>
      <button class="btn sm" data-act="invCopy" data-t="${esc(invMsg(i))}">Kopyalayın</button>
      <button class="btn sm danger" data-act="invOff" data-id="${i.id}">${UI.pendDel==='inv'+i.id?'Kapatmayı onaylayın':'Kapatın'}</button></div></div>`;
}
function liveInvitesCard(){
  const L=(S.invites||[]).filter(i=>i.active&&(i.role!=='admin'||isOwner()));
  return `<div class="card"><div class="row between" style="flex-wrap:wrap;gap:8px"><h3 style="margin:0">Davet bağlantıları</h3><button class="btn sm pri" data-act="invNew">+ Bağlantı oluşturun</button></div>
    <div class="muted" style="font-size:13px;margin-top:4px">Bağlantıyı WhatsApp grubunuza gönderin. Tıklayan kişi bilgilerini ve şifresini girerek kaydolur. Veliler çocuklarını doğum tarihiyle doğrulayınca hemen girer; sporcular, antrenörler ve yöneticiler sizin onayınızdan sonra girer.</div>
    ${L.length?`<div class="invgrid">${L.map(liveInvRow).join('')}</div>`:'<div class="empty" style="padding:22px">Henüz davet bağlantısı yok. Sporcular, veliler, antrenörler ve yöneticiler için ayrı bağlantı oluşturabilirsiniz.</div>'}</div>`;
}
const _vClub=vClub;
vClub=function(){
  if(!LIVE.on)return _vClub();
  if(!LIVE.members){loadMembers();return '<div class="lg-load" role="status"><span class="spin" aria-hidden="true"></span><p>Yükleniyor…</p></div>'}
  mapMembers();
  const own=isOwner(),us=S.users||[],c=S.club||{},lc=LIVE.club||{};
  const admins=us.filter(u=>(u.role==='baskan'||u.role==='admin')&&!u.pending).sort((a,b)=>(a.role==='baskan'?0:1)-(b.role==='baskan'?0:1));
  const coachUs=us.filter(u=>u.role==='coach'&&!u.pending),fam=us.filter(u=>(u.role==='veli'||u.role==='player')&&!u.pending);
  return `${livePendingCard()}<div class="card"><h3>Kulüp bilgileri</h3>
    <div class="clubrow">
      <div class="logobox">${c.logo?`<img src="${esc(c.logo)}" alt="Kulüp logosu">`:`<span>${CLUB_PH}<small class="muted">Logo yüklenmedi</small></span>`}</div>
      <div class="grow">
        <form id="clubform" class="form"><label>Kulüp adı<input type="text" name="name" required maxlength="80" value="${esc(c.name||'')}"></label><label>Şehir<input type="text" name="city" maxlength="40" value="${esc(lc.city||'')}"></label><label>Kulüp telefonu<input type="tel" name="phone" maxlength="20" value="${esc(lc.phone||'')}"></label><div class="row" style="align-items:end"><button class="btn pri" type="submit">Kaydedin</button></div></form>
        <div class="row" style="gap:8px;margin-top:14px;flex-wrap:wrap">
          <label class="btn" for="logoIn" tabindex="0">${c.logo?'Logoyu değiştirin':'Logo yükleyin'}</label><input type="file" id="logoIn" class="sr" accept="image/png,image/jpeg,image/webp">
          ${c.logo?`<button class="btn danger" data-act="logoDel">${UI.pendDel==='logo'?'Kaldırmayı onaylayın':'Logoyu kaldırın'}</button>`:''}
        </div>
        <div class="muted" style="font-size:12.5px;margin-top:8px">Kare ve şeffaf arka planlı PNG en iyi sonucu verir. Logo sol üstte, telefonda üst çubukta ve davet ekranında görünür.</div>
      </div></div></div>
  ${liveInvitesCard()}
  <div class="card"><h3 style="margin:0">Yöneticiler</h3>
    <div class="muted" style="font-size:13px;margin-top:4px">Başkan kulübün bütün bölümlerini görür. Yöneticiler yalnızca başkanın açtığı bölümleri görür. ${own?'Her yöneticinin hangi bölümleri göreceğini <b>Yetkiler</b> düğmesiyle siz belirlersiniz. Yönetici eklemek için “Yöneticiler” bağlantısı oluşturun.':'Yöneticilerin yetkilerini yalnızca başkan belirler.'}</div>
    ${liveAccTable(admins,'Görebildikleri')}</div>
  <div class="card"><h3 style="margin:0">Antrenör hesapları</h3>
    <div class="muted" style="font-size:13px;margin-top:4px">Antrenör yalnızca kendisine atanan takımları görür. Takım atamasını Takımlar sayfasından yaparsınız.</div>
    ${liveAccTable(coachUs,'Takımları')}</div>
  <div class="card"><h3 style="margin:0">Veli ve sporcu hesapları</h3>
    <div class="muted" style="font-size:13px;margin-top:4px">Veli yalnızca kendi çocuğunun kartını, sporcu yalnızca kendi kartını ve takımının programını görür. İdman puanlarını ve antrenör notlarını göremezler. Kullanıcı adıyla giren küçük sporcuların şifresini buradan sıfırlayabilirsiniz.</div>
    ${liveAccTable(fam,'Oyuncu')}</div>`;
};
