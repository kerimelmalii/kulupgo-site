
/* ---------- işlemler (canlı) ---------- */
const liveOnly=(f,orig)=>function(el,e){if(!LIVE.on)return orig?orig(el,e):undefined;return f(el,e)};
const ACT0=Object.assign({},ACT);
async function guard(p,okMsg){try{const r=await p;if(okMsg)toast(okMsg);return r}catch(e){toast(kgErr(e));throw e}}
function memberById(id){return (S.users||[]).find(u=>u.id===id)}
Object.assign(ACT,{
  kgMode:el=>authScreen(el.dataset.m,{id:(document.querySelector('#auth [name=id]')||{}).value||''}),
  kgOut:async()=>{try{await LIVE.kg.auth.signOut()}catch(e){}LS.set('kg-mem',null);location.href='/'},
  kgRetry:()=>{if(LIVE.kg)afterLogin('');else location.reload()},
  kgPick:el=>{const m=LIVE.mems.find(x=>x.id===el.dataset.id);if(m)openMembership(m,'')},
  kgSwitch:()=>{LS.set('kg-mem',null);authScreen('choose')},
  kgReload:()=>reloadState(false),
  kgResend:async el=>{const em=el.dataset.e;if(!em)return;el.disabled=true;
    const {error}=await LIVE.kg.auth.resend({type:'signup',email:em,options:{emailRedirectTo:location.origin+'/'}});
    el.textContent=error?kgErr(error):'Tekrar gönderildi';setTimeout(()=>{el.disabled=false;el.textContent='Doğrulama e-postasını tekrar gönderin'},30000)},
  kgResendCode:async el=>{const c=LIVE.lastCode||{};el.disabled=true;
    try{if(c.email){const {error}=await LIVE.kg.auth.resetPasswordForEmail(c.email,{redirectTo:location.origin+'/'});if(error&&!/not.found/i.test(error.message||''))throw error}
      else if(c.username)await fn('child-forgot',{username:c.username});el.textContent='Yeni kod gönderildi'}
    catch(e){el.textContent=kgErr(e)}setTimeout(()=>{el.disabled=false;el.textContent='Kodu tekrar gönderin'},30000)},
  kgJoinLogin:()=>{LS.set('kg-join',JSON.stringify({code:JOIN.code}));authScreen('login',{msg:'Giriş yaptıktan sonra kulübe katılım bilgilerinizi tamamlayacaksınız.'})},
  kgJoinBack:()=>{if(JOIN.step>1&&!(JOIN.authed&&JOIN.step===2)){JOIN.step--;KFL.pick=null;KFL.err='';authScreen('join')}},
  kgJoinFinish:()=>joinSubmit(),
  kgKidPick:el=>{const id=el.dataset.id;const k=[...KFL.res,...JOIN.phoneKids].find(x=>x.id===id);if(!k)return;KFL.pick=k;KFL.err='';kfLiveRefresh();if(!$('kidres')){/* telefon önerisinden seçildi */const box=document.querySelector('#auth .kf');if(box)box.querySelector('#kidres').innerHTML=liveKidResults()}const i=$('kidBirth');if(i)i.focus()},
  kgKidCancel:()=>{KFL.pick=null;KFL.err='';kfLiveRefresh()},
  kgKidVerify:async el=>{
    const k=KFL.pick,b=($('kidBirth')||{}).value;if(!k)return;if(!b){KFL.err='Doğum tarihini seçin.';kfLiveRefresh();return}
    el.disabled=true;
    try{
      if(KFL.ctx==='join'){const r=await rpcAnon('kg_join_verify',{p_code:JOIN.code,p_pid:k.id,p_birth:b});if(!r||!r.ok)throw {code:'birth_mismatch'};
        JOIN.kids.push({id:k.id,name:k.name,team:k.team,birth:b});KFL.pick=null;KFL.q='';KFL.res=[];KFL.err='';authScreen('join');return}
      const r=await rpc('kg_veli_add_kid',{p_membership:LIVE.mem.id,p_pid:k.id,p_birth:b});
      LIVE.mem.refs=r.refs||[...(LIVE.mem.refs||[]),k.id];KFL.pick=null;KFL.q='';KFL.res=[];closeModal();
      await reloadState(true);if(LIVE.kidViews[k.id])switchKid(k.id);else render();toast(k.name+' hesabınıza eklendi');
    }catch(e){KFL.err=kgErr(e);el.disabled=false;kfLiveRefresh()}
  },
  kgKidUnpick:el=>{JOIN.kids=JOIN.kids.filter(x=>x.id!==el.dataset.id);authScreen('join')},
  kgUi:el=>{setUiPref(el.dataset.k,el.dataset.v);render()},
  kgExitDemo:()=>{try{sessionStorage.removeItem('kg-demo')}catch(e){}location.href='/'},
  kgExport:()=>{
    const blob=new Blob([JSON.stringify({kulup:clubName(),tarih:new Date().toISOString(),veri:stripLocal(S)},null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='kulupgo-'+slugify(clubName())+'-'+TODAY+'.json';document.body.appendChild(a);a.click();
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);try{rpc('kg_track',{p_kind:'export',p_club:LIVE.club.id})}catch(e){}toast('Kulüp verisi indirildi')},
  kgDelete:el=>{if(UI.pendDel!=='kgdel'){UI.pendDel='kgdel';el.textContent='Kalıcı olarak silmeyi onaylayın';toast('Hesabınızı silmek için düğmeye tekrar basın');return}
    UI.pendDel=null;(async()=>{try{await rpc('kg_delete_account',{})}catch(e){return toast(kgErr(e))}
      try{await LIVE.kg.auth.signOut({scope:'local'})}catch(e){}LS.set('kg-mem',null);location.href='/'})()},
  kgSubscribe:async el=>{if(UI.pendDel!=='kgsub'){UI.pendDel='kgsub';el.textContent='Talebi göndermeyi onaylayın';return}UI.pendDel=null;const u=LIVE.user||{};el.disabled=true;
    try{await rpc('kg_submit_lead',{p_kind:'subscribe',p_name:u.full_name||'Kulüp başkanı',p_email:u.email,p_phone:u.phone||'',p_club:clubName(),p_city:(LIVE.club||{}).city||'',p_message:'Abonelik talebi · kulüp '+LIVE.club.id},{auth:false});toast('Talebiniz alındı. En kısa sürede e-postayla dönüş yapacağız.');el.textContent='Talebiniz alındı'}
    catch(e){el.disabled=false;toast(kgErr(e))}},
  kgCancel:async el=>{if(UI.pendDel!=='kgcan'){UI.pendDel='kgcan';el.textContent='Sona erdirme talebini onaylayın';return}UI.pendDel=null;const u=LIVE.user||{};el.disabled=true;
    try{await rpc('kg_submit_lead',{p_kind:'cancel',p_name:u.full_name||'Kulüp başkanı',p_email:u.email,p_phone:u.phone||'',p_club:clubName(),p_city:(LIVE.club||{}).city||'',p_message:'Abonelik sona erdirme talebi · kulüp '+LIVE.club.id},{auth:false});toast('Talebiniz alındı. Onay e-postası göndereceğiz.');el.textContent='Talebiniz alındı'}
    catch(e){el.disabled=false;toast(kgErr(e))}},

  /* kulüp sayfası */
  reqOk:liveOnly(async el=>{
    const u=memberById(el.dataset.id);if(!u||!u.pending)return;if(u.role==='admin'&&!isOwner())return toast('Yönetici başvurularını yalnızca başkan onaylar');
    if(!LIVE.flags.writable)return roNotice();
    let ref=null,how='';
    if(u.role==='coach'){const nm=normName(u.name);let c=S.coaches.find(x=>normName(x.name)===nm||(u.email&&normEmail(x.email||'')===u.email));
      const tm=u.team&&TEAM[u.team]?[u.team]:[];
      if(!c){c={id:uid('c'),name:u.name,phone:u.phone||'',email:u.email||'',teams:tm};S.coaches.push(c);how='antrenör kaydı açıldı'}else{c.teams=[...new Set([...(c.teams||[]),...tm])];how='antrenör kaydına bağlandı'}
      ref=c.id;tm.forEach(t=>pushNotif({aud:'coach',coach:c.id,team:t,kind:'team',title:'Kulübe hoş geldiniz',text:`${TEAM[t].name} takımına antrenör olarak atandınız`,by:'Yönetici'}))}
    if(u.role==='player'){how=approvePlayer(u);ref=u.ref}
    try{if(ref){save();clearTimeout(LIVE.timer);await push()}
      await rpc('kg_approve',{p_membership:u.id,p_ref:ref});
      if(u.role==='player'&&ref&&!LIVE.views.includes(ref)){LIVE.views.push(ref);publishViews()}
      UI.pendDel=null;LIVE.pendingCount=Math.max(0,LIVE.pendingCount-1);await loadMembers(true);
      toast(`${u.name} onaylandı${how?' · '+how:''}${u.role==='admin'?' · mali işler kapalı başladı; Yetkiler bölümünden açabilirsiniz':''}`)}
    catch(e){toast(kgErr(e))}},ACT0.reqOk),
  reqNo:liveOnly(async el=>{const u=memberById(el.dataset.id);if(!u||!u.pending)return;const k='rq'+u.id;if(UI.pendDel!==k){UI.pendDel=k;render();return}
    UI.pendDel=null;try{await rpc('kg_reject',{p_membership:u.id});LIVE.pendingCount=Math.max(0,LIVE.pendingCount-1);await loadMembers(true);toast('Başvuru reddedildi')}catch(e){toast(kgErr(e))}},ACT0.reqNo),
  invOff:liveOnly(async el=>{const i=(S.invites||[]).find(x=>x.id===el.dataset.id);if(!i)return;const k='inv'+i.id;if(UI.pendDel!==k){UI.pendDel=k;render();return}
    UI.pendDel=null;try{await rpc('kg_link_off',{p_link:i.id});await loadMembers(true);toast('Bağlantı kapatıldı; artık kimse bununla kaydolamaz')}catch(e){toast(kgErr(e))}},ACT0.invOff),
  accReset:liveOnly(async el=>{const u=memberById(el.dataset.id);if(!u||!u.username)return;const k='rs'+u.id;if(UI.pendDel!==k){UI.pendDel=k;render();return}
    UI.pendDel=null;render();
    try{const r=await fn('owner-reset-child',{membership:u.id},true);
      const txt=`KulüpGO giriş bilgileriniz\nKulüp: ${clubName()}\nKullanıcı adı: ${u.username}\nGeçici şifre: ${r.password}\nİlk girişte kendi şifrenizi belirleyeceksiniz.`;
      openModal('Yeni geçici şifre',`<div class="list"><div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">Sporcu</span><div><b>${esc(u.name)}</b></div></span></div>
        <div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">Kullanıcı adı</span><div><b>${esc(u.username)}</b></div></span></div>
        <div class="li"><span class="grow"><span class="muted" style="font-size:12.5px">Geçici şifre</span><div class="tmppw">${esc(r.password)}</div></span></div></div>
        <div class="lockbox">Bu bilgileri sporcuyla veya velisiyle paylaşın; ilk girişte kendi şifresini belirleyecek. Geçici şifre bir daha gösterilmez.</div>
        <div class="row"><button class="btn pri" data-act="credCopy" data-t="${esc(txt)}">Bilgileri kopyalayın</button></div>`)}
    catch(e){toast(kgErr(e))}},ACT0.accReset),
  accDel:liveOnly(async el=>{const u=memberById(el.dataset.id);if(!u||u.me||u.role==='baskan')return;const k='ad'+u.id;if(UI.pendDel!==k){UI.pendDel=k;render();return}
    UI.pendDel=null;try{await rpc('kg_remove_member',{p_membership:u.id});await loadMembers(true);toast(ROLE_L[u.role]+' hesabı kulüpten kaldırıldı')}catch(e){toast(kgErr(e))}},ACT0.accDel),
  permPreset:liveOnly(async el=>{const u=memberById(el.dataset.id);if(!u||u.role!=='admin'||!isOwner())return;
    const p=Object.fromEntries(PERM_KEYS.map(k=>[k,el.dataset.v==='all'||k!=='finance']));
    try{await rpc('kg_set_perms',{p_membership:u.id,p_perms:p});u.perms=p;const m=(LIVE.members.members||[]).find(x=>x.id===u.id);if(m)m.perms=p;
      document.getElementById('modalBody').innerHTML=permForm(u);render();toast('Yetkiler güncellendi')}catch(e){toast(kgErr(e))}},ACT0.permPreset),
  logoDel:liveOnly(async()=>{if(UI.pendDel!=='logo'){UI.pendDel='logo';render();return}UI.pendDel=null;
    try{await rpc('kg_set_logo',{p_club:LIVE.club.id,p_logo:null});S.club.logo=null;LIVE.club.logo=null;renderBrand();render();toast('Logo kaldırıldı')}catch(e){toast(kgErr(e))}},ACT0.logoDel),
  invTry:liveOnly(()=>{},ACT0.invTry),
  adminNew:liveOnly(()=>toast('Yönetici eklemek için Kulüp sayfasında “Yöneticiler” davet bağlantısı oluşturun'),ACT0.adminNew),
  famNew:liveOnly(()=>toast('Veli ve sporcular Kulüp sayfasındaki davet bağlantılarıyla kaydolur'),ACT0.famNew),
  pendCheck:liveOnly(()=>afterLogin(''),ACT0.pendCheck),
  pwChange:liveOnly(()=>openModal('Şifrenizi değiştirin',`<form id="kgPwForm" class="form" novalidate>
      <label class="full">Mevcut şifre<input type="password" name="old" autocomplete="current-password" maxlength="72" required></label>
      <label>Yeni şifre<input type="password" name="pw" autocomplete="new-password" maxlength="72" required></label>
      <label>Yeni şifre (tekrar)<input type="password" name="pw2" autocomplete="new-password" maxlength="72" required></label>
      <p class="muted full" style="margin:0;font-size:13px">${PW_HINT}</p><div class="full row between"><span></span><button class="btn pri" type="submit">Şifreyi değiştirin</button></div></form>`),ACT0.pwChange),
  kidSel:liveOnly(el=>{const id=el.dataset.id;if(!((LIVE.mem&&LIVE.mem.refs)||[]).includes(id))return;switchKid(id)},ACT0.kidSel),
  kidNew:liveOnly(()=>{KFL.q='';KFL.res=[];KFL.pick=null;KFL.err='';openModal('Çocuğunuzu ekleyin',`<div class="muted" style="font-size:13.5px;margin-bottom:12px">Çocuğunuzu adıyla bulun, doğum tarihiyle doğrulayın. Eklediğiniz her çocuğun idman, maç ve gelişim bilgilerini panelinizin üstündeki seçiciden takip edebilirsiniz.</div>${liveKidFinder('app')}`)},ACT0.kidNew),
  kidRemove:liveOnly(async el=>{const id=el.dataset.id,k='kr'+id;if(UI.pendDel!==k){UI.pendDel=k;render();return}UI.pendDel=null;
    try{const r=await rpc('kg_veli_remove_kid',{p_membership:LIVE.mem.id,p_pid:id});LIVE.mem.refs=r.refs||LIVE.mem.refs.filter(x=>x!==id);delete LIVE.kidViews[id];
      if(S.veliPid===id){const n=LIVE.mem.refs[0];if(n)switchKid(n);else{S=emptyState();S.club={name:LIVE.club.name,logo:LIVE.club.logo||null};fixState();render()}}else render();toast('Çocuk hesabınızdan kaldırıldı')}
    catch(e){toast(kgErr(e))}},ACT0.kidRemove)
});
Object.assign(CH,{
  kgKidQ:el=>{KFL.q=el.value;KFL.pick=null;KFL.err='';clearTimeout(KFL.t);KFL.t=setTimeout(kidSearch,350);if(normName(KFL.q).length<3){KFL.res=[];kfLiveRefresh()}},
  joinNoEmail:el=>{const f=el.form;if(f){JOIN.data.email=(f.elements.email||{}).value||JOIN.data.email;JOIN.data.username=(f.elements.username||{}).value||JOIN.data.username}JOIN.noEmail=el.checked;authScreen('join')},
  kgCalm:el=>{setUiPref('calm',el.checked);render()}
});
const CH0perm=CH.perm;
CH.perm=async el=>{
  if(!LIVE.on)return CH0perm(el);
  const u=memberById(el.dataset.u);if(!u||u.role!=='admin'||!isOwner())return;
  const p={...(u.perms||{}),[el.dataset.k]:el.checked};
  try{await rpc('kg_set_perms',{p_membership:u.id,p_perms:p});u.perms=p;const m=(LIVE.members.members||[]).find(x=>x.id===u.id);if(m)m.perms=p;render();
    const l=(PERMS.find(x=>x[0]===el.dataset.k)||[])[1]||'';toast(`${u.name.split(' ')[0]} · ${l} ${el.checked?'açıldı':'kapatıldı'}`)}
  catch(e){el.checked=!el.checked;toast(kgErr(e))}
};

/* kulüp logosu: 256 px kareye küçültülür, ayrı alanda saklanır (kulüp verisini şişirmez) */
const _readLogo=readLogo;
readLogo=function(file){
  if(!LIVE.on)return _readLogo(file);
  if(!file)return;if(file.size>8e6){toast('Dosya çok büyük (en fazla 8 MB)');return}
  if(!/^image\/(png|jpeg|webp)$/.test(file.type)){toast('PNG, JPG veya WEBP dosyası seçin');return}
  const rd=new FileReader();rd.onerror=()=>toast('Dosya okunamadı');
  rd.onload=()=>{const img=new Image();img.onerror=()=>toast('Bu dosya resim olarak açılamadı');
    img.onload=async()=>{
      const enc=s=>{const w=img.naturalWidth||s,h=img.naturalHeight||s,k=Math.min(s/w,s/h),c=document.createElement('canvas');c.width=c.height=s;
        c.getContext('2d').drawImage(img,(s-w*k)/2,(s-h*k)/2,w*k,h*k);let d=c.toDataURL('image/webp',.9);if(!d.startsWith('data:image/webp'))d=c.toDataURL('image/png');return d};
      let data=enc(256);if(data.length>180000)data=enc(160);if(data.length>180000){toast(kgErr({code:'logo_too_large'}));return}
      try{await rpc('kg_set_logo',{p_club:LIVE.club.id,p_logo:data});S.club.logo=data;LIVE.club.logo=data;renderBrand();render();toast('Logo yüklendi')}catch(e){toast(kgErr(e))}};
    img.src=rd.result};
  rd.readAsDataURL(file);
};

/* formlar (canlı) */
document.addEventListener('submit',async e=>{
  const f=e.target;if(!LIVE.on||!f||!['clubform','invform','kgPwForm','kgProfile','adminform','famform','coachform','pwchange'].includes(f.id))return;
  e.preventDefault();e.stopImmediatePropagation();
  const d=Object.fromEntries(new FormData(f)),v=k=>String(d[k]||'').trim();
  try{
    if(f.id==='clubform'){const n=v('name'),c=v('city'),p=v('phone');if(n.length<2)return toast('Kulüp adını yazın');if(/[<>"`\\]/.test(n+c))return toast('< > " ` \\ işaretleri kullanılamaz');
      if(p&&p.replace(/\D/g,'').length<10)return toast('Geçerli bir telefon numarası yazın');
      busy(f,true);await rpc('kg_update_club',{p_club:LIVE.club.id,p_name:n,p_city:c,p_phone:p});busy(f,false);
      Object.assign(LIVE.club,{name:n,city:c,phone:p});S.club.name=n;document.title='KulüpGO · '+n;renderBrand();render();toast('Kulüp bilgileri kaydedildi')}
    if(f.id==='invform'){if(d.role==='admin'&&!isOwner())return toast('Yönetici bağlantısını yalnızca başkan oluşturabilir');
      busy(f,true);await rpc('kg_link_create',{p_club:LIVE.club.id,p_role:d.role,p_team:d.team||'',p_days:+d.days||0});busy(f,false);closeModal();await loadMembers(true);toast('Davet bağlantısı oluşturuldu')}
    if(f.id==='kgPwForm'){const pw=f.elements.pw.value;if(!pwOk(pw))return toast('Şifre en az 8 karakter olmalı; harf ve rakam içermeli');if(pw!==f.elements.pw2.value)return toast('İki şifre aynı değil');
      busy(f,true);const id=LIVE.user.username?LIVE.user.username+'@'+CHILD_DOMAIN:LIVE.user.email;
      const chk=await LIVE.kg.auth.signInWithPassword({email:id,password:f.elements.old.value});if(chk.error){busy(f,false);return toast('Mevcut şifreniz hatalı')}
      const {error}=await LIVE.kg.auth.updateUser({password:pw});busy(f,false);if(error)return toast(kgErr(error));
      try{rpc('kg_track',{p_kind:'password_changed'})}catch(x){}closeModal();toast('Şifreniz değiştirildi')}
    if(f.id==='kgProfile'){const n=v('name'),p=v('phone');if(n.length<3||!n.includes(' '))return toast('Adınızı ve soyadınızı yazın');if(/[<>"`\\]/.test(n))return toast('Adda < > " ` \\ kullanılamaz');
      if(p&&p.replace(/\D/g,'').length<10)return toast('Geçerli bir telefon numarası yazın');
      busy(f,true);await rpc('kg_update_profile',{p_name:n,p_phone:p,p_marketing:!!d.mkt});busy(f,false);
      Object.assign(LIVE.user,{full_name:n,phone:p,marketing_ok:!!d.mkt});renderWho();render();toast('Bilgileriniz kaydedildi')}
    if(f.id==='coachform'){const n=v('name');if(n.length<3)return toast('Antrenörün adını ve soyadını yazın');
      S.coaches.push({id:uid('c'),name:n,phone:v('phone'),email:normEmail(v('email')),teams:TEAMS.filter(t=>d['t_'+t.id]).map(t=>t.id)});save();closeModal();render();
      toast('Antrenör kaydedildi. Hesabı için Kulüp sayfasından antrenör davet bağlantısı paylaşın')}
    if(f.id==='adminform'||f.id==='famform'){closeModal();toast('Hesaplar yalnızca davet bağlantısıyla açılır')}
    if(f.id==='pwchange'){closeModal()}
  }catch(x){busy(f,false);toast(kgErr(x))}
},true);

/* ---------- başlangıç ---------- */
if(LIVE.on)kgBoot();
