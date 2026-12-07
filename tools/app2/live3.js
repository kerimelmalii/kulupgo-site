
/* ---------- giriş ekranları (canlı) ---------- */
const LG_ART='<svg viewBox="0 0 320 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 20h292M14 20v164" opacity=".3"/><path d="M14 52a32 32 0 0 0 32-32"/><path d="M40 40Q150 -6 214 92" stroke-dasharray="8 9"/><path d="M196 140l12 12M208 140l-12 12M256 128l12 12M268 128l-12 12" opacity=".5"/></g><circle cx="32" cy="34" r="9" fill="#c5f438" stroke="#101d34" stroke-width="2.4"/><circle cx="218" cy="100" r="13" fill="#c5f438" stroke="#101d34" stroke-width="2.4"/><text x="218" y="105" text-anchor="middle" font-family="Manrope,Arial" font-weight="800" font-size="13" fill="#101d34">9</text></svg>';
function lgShell(inner,o={}){
  const club=o.club;
  const side=`<aside class="lg-side" aria-label="KulüpGO">${kgoLogo(34)}<div class="lg-copy">${club?`<div class="lg-club">${club.logo?`<img src="${esc(club.logo)}" alt="" width="56" height="56">`:''}<div><b>${esc(club.name)}</b><span>KulüpGO ile kulüp takibi</span></div></div>`:''}<p class="kicker">Futbol kulübü yönetimi</p><h2>${club?'Kulübünüze hoş geldiniz.':'Takımınız sizi bekliyor.'}</h2><p>Yönetici, antrenör, sporcu ve veli aynı girişi kullanır. Sizi rolünüze uygun ekrana yönlendiririz.</p></div><div class="lg-art">${LG_ART}</div></aside>`;
  return `<div class="lg2">${side}<div class="lg-main"><div class="authbox"><div class="lg-mlogo">${kgoLogo(28)}</div>${inner}
    <p class="authfoot muted">© ${new Date().getFullYear()} KulüpGO · Vitrinweb · <a href="${SITE}/#gizlilik" target="_blank" rel="noopener">Gizlilik</a> · <a href="${SITE}/#kvkk" target="_blank" rel="noopener">KVKK</a> · <a href="${SITE}/#uyelik" target="_blank" rel="noopener">Üyelik sözleşmesi</a></p></div></div></div>`;
}
const pwField=(name,label,ac,hint)=>`<label>${label}<span class="pwrap"><input type="password" name="${name}" autocomplete="${ac}" maxlength="72" required><button type="button" class="pwshow" data-act="pwShow" aria-label="Şifreyi göster">Göster</button></span>${hint?`<small class="muted" style="font-weight:500">${hint}</small>`:''}</label>`;
const PW_HINT='En az 8 karakter; harf ve rakam içersin.';
const errBox=o=>`<div class="autherr" role="alert" id="lgErr" ${o.err?'':'hidden'}>${esc(o.err||'')}</div>`;
const lgErr=m=>{const e=$('lgErr');if(!e)return;e.textContent=m||'';e.hidden=!m;if(m)e.scrollIntoView({block:'nearest'})};
function busy(f,on,label){const b=f&&f.querySelector('button[type=submit]');if(!b)return;if(on){b.dataset.t=b.textContent;b.textContent=label||'Lütfen bekleyin…';b.disabled=true}else{b.textContent=b.dataset.t||b.textContent;b.disabled=false}}
function authScreen(mode,o={}){
  LIVE.screen=mode;LIVE.so=o;UI.uid=mode==='loading'?UI.uid:null;
  const a=$('auth');a.hidden=false;a.classList.add('kg');document.body.classList.add('locked');closeModal();
  const ok=o.msg?`<div class="lg-ok" role="status">${esc(o.msg)}</div>`:'';
  const card=x=>`<div class="authcard">${x}</div>`;
  const back=`<button type="button" class="linkbtn" data-act="kgMode" data-m="login">Girişe dönün</button>`;
  const out=`<button type="button" class="linkbtn" data-act="kgOut">Çıkış yapın</button>`;
  let h='';
  if(mode==='loading')h=`<div class="lg-load" role="status" aria-live="polite"><span class="spin" aria-hidden="true"></span><p>Yükleniyor…</p></div>`;
  else if(mode==='login')h=card(`<h1>Giriş yapın</h1><p class="muted">E-posta adresiniz veya kullanıcı adınız ve şifrenizle giriş yapın.</p>${ok}
    <form id="kgLogin" novalidate>
      <label>E-posta veya kullanıcı adı<input type="text" name="ident" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="120" required value="${esc(o.id||'')}" placeholder="ornek@mail.com veya kullaniciadi"></label>
      ${pwField('pw','Şifre','current-password')}
      ${errBox(o)}<button class="btn pri" type="submit">Giriş yapın</button>
      <button type="button" class="linkbtn" data-act="kgMode" data-m="forgot">Şifremi unuttum</button></form>
    <div class="lg-alt"><p class="muted">Kulübünüzün gönderdiği davet bağlantısıyla hesap açabilirsiniz.</p><p>Hesabınız yok mu? <a class="lnk" href="${SITE}/#demo" target="_blank" rel="noopener">Demo talep edin</a></p></div>`);
  else if(mode==='forgot')h=card(`<h1>Şifrenizi yenileyin</h1><p class="muted">E-posta adresinizi veya kullanıcı adınızı yazın. Şifrenizi yenilemeniz için 6 haneli bir kod göndereceğiz.</p>
    <form id="kgForgot" novalidate><label>E-posta veya kullanıcı adı<input type="text" name="ident" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="120" required value="${esc(o.id||'')}"></label>
    <p class="muted" style="font-size:13px;margin:0">Kullanıcı adıyla giriş yapan sporcuların kodu, hesaba bağlı velinin e-posta adresine gönderilir.</p>
    ${errBox(o)}<button class="btn pri" type="submit">Kod gönderin</button>${back}</form>`);
  else if(mode==='code')h=card(`<h1>Kodu girin</h1><p class="muted">${o.child?'Kayıtlıysa, hesaba bağlı velinin e-posta adresine':'Bu adrese kayıtlı bir hesap varsa <b>'+esc(o.email)+'</b> adresine'} 6 haneli bir kod gönderdik. Kod 10 dakika geçerlidir.</p>
    <form id="kgCode" novalidate data-child="${o.child?1:''}" data-id="${esc(o.child?o.username:o.email)}">
      <label>6 haneli kod<input type="text" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required class="codein"></label>
      ${pwField('pw','Yeni şifre','new-password',PW_HINT)}${pwField('pw2','Yeni şifre (tekrar)','new-password')}
      ${errBox(o)}<button class="btn pri" type="submit">Şifremi kaydet</button>
      <button type="button" class="linkbtn" data-act="kgResendCode">Kodu tekrar gönderin</button>${back}</form>`);
  else if(mode==='setpw'){
    const first=o.first,cons=o.consent||o.consentOnly;
    h=card(`<h1>${o.consentOnly?'Sözleşmeyi onaylayın':first?'Hesabınızı kurun':'Yeni şifrenizi belirleyin'}</h1>
    <p class="muted">${o.consentOnly?'Devam etmek için kulübünüz adına sözleşmeleri onaylayın.':first?'Merhaba'+(LIVE.user&&LIVE.user.full_name?' '+esc(LIVE.user.full_name):'')+'. Hesabınızı kullanmaya başlamak için kendi şifrenizi belirleyin.':'Hesabınız için yeni bir şifre yazın.'}</p>
    <form id="kgSetPw" novalidate data-first="${first?1:''}" data-consent="${cons?1:''}" data-only="${o.consentOnly?1:''}">
      ${o.consentOnly?'':pwField('pw','Yeni şifre','new-password',PW_HINT)+pwField('pw2','Yeni şifre (tekrar)','new-password')}
      ${cons?`<label class="chk lgchk"><input type="checkbox" name="terms"><span><a href="${SITE}/#uyelik" target="_blank" rel="noopener">Üyelik ve Hizmet Sözleşmesi</a>’ni, <a href="${SITE}/#veri-isleme" target="_blank" rel="noopener">Veri İşleme Sözleşmesi</a>’ni ve <a href="${SITE}/#gizlilik" target="_blank" rel="noopener">Gizlilik Politikası</a>’nı kulübüm adına okudum, kabul ediyorum. <a href="${SITE}/#kvkk" target="_blank" rel="noopener">KVKK Aydınlatma Metni</a>’ni okudum.</span></label>
      <label class="chk lgchk"><input type="checkbox" name="mkt"><span>Kampanya ve yenilikler hakkında e-posta almak istiyorum (<a href="${SITE}/#ticari-ileti" target="_blank" rel="noopener">onay metni</a>). İsteğe bağlıdır.</span></label>`:''}
      ${errBox(o)}<button class="btn pri" type="submit">${o.consentOnly?'Onaylayın ve devam edin':first?'Kaydedin ve başlayın':'Şifremi kaydet'}</button>${out}</form>`);
  }
  else if(mode==='verify')h=card(`<h1>E-postanızı doğrulayın</h1><p class="muted">${o.email?'<b>'+esc(o.email)+'</b> adresine':'E-posta adresinize'} bir doğrulama bağlantısı gönderdik. Bağlantıya tıkladığınızda hesabınız açılır${o.pending?' ve başvurunuz kulübünüze iletilir':''}.</p>
    <p class="muted" style="font-size:13.5px">E-posta birkaç dakika içinde gelmezse gereksiz (spam) klasörünüze bakın.</p>
    ${o.email?`<button type="button" class="btn" data-act="kgResend" data-e="${esc(o.email)}">Doğrulama e-postasını tekrar gönderin</button>`:''}${errBox(o)}${o.email?back:out}`);
  else if(mode==='pending'){const m=o.mem||{};
    h=card(`<h1>Başvurunuz alındı</h1><p>${esc(m.club_name||'Kulübünüz')} başvurunuzu aldı. Kulüp başkanı onayladığında aynı bilgilerle giriş yapabileceksiniz.</p>
    <div class="lockbox">Onay genellikle aynı gün içinde verilir. Acil durumda kulüp başkanınıza veya antrenörünüze haber verin.</div>
    <div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><button class="btn pri" data-act="kgRetry">Durumu kontrol edin</button>${out}</div>`)}
  else if(mode==='noclub')h=card(`<h1>Hesabınız bir kulübe bağlı değil</h1><p class="muted">Kulübünüze katılmak için kulüp başkanınızdan davet bağlantısı isteyin. Bağlantıya tıklayıp bu hesapla giriş yaptığınızda kulübünüze bağlanırsınız.</p>
    <p class="muted">Kulübünüz için KulüpGO kullanmak istiyorsanız <a class="lnk" href="${SITE}/#demo" target="_blank" rel="noopener">demo talep edin</a>; kulübünüzü doğruladıktan sonra başkan hesabınızı açalım.</p>
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn pri" data-act="kgRetry">Tekrar kontrol edin</button>${out}</div>`);
  else if(mode==='choose'){const act=LIVE.mems.filter(m=>m.status==='active');
    h=card(`<h1>Hangi kulüple devam edeceksiniz?</h1><div class="list" style="margin-top:12px">${act.map(m=>`<button type="button" class="li demoacc" data-act="kgPick" data-id="${esc(m.id)}"><span class="grow"><b>${esc(m.club_name)}</b><span class="muted" style="display:block;font-size:12.5px">${ROLE_L[ROLE_OF(m)]||''}</span></span><span class="chev">›</span></button>`).join('')}</div>${out}`)}
  else if(mode==='error')h=card(`<h1>Bağlanılamadı</h1>${errBox(o)}<div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn pri" data-act="kgRetry">Tekrar deneyin</button>${out}</div>`);
  else if(mode==='join')h=joinHtml(o);
  a.innerHTML=lgShell(h,{club:mode==='join'&&JOIN.info&&JOIN.info.ok?{name:JOIN.info.club_name,logo:JOIN.info.club_logo}:null});
  const f=a.querySelector('input:not([type=checkbox]):not([type=hidden])');if(f&&mode!=='loading')setTimeout(()=>{try{f.focus({preventScroll:true})}catch(e){}},30);
}

document.addEventListener('submit',async e=>{
  const f=e.target;if(!LIVE.on||!f||!['kgLogin','kgForgot','kgCode','kgSetPw'].includes(f.id))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(LIVE.busy)return;LIVE.busy=true;lgErr('');
  const v=k=>((f.elements[k]&&f.elements[k].value)||'').trim();
  try{
    if(f.id==='kgLogin'){
      const id=v('ident'),pw=f.elements.pw.value;
      if(!id)return lgErr('E-posta adresinizi veya kullanıcı adınızı yazın.');if(!pw)return lgErr('Şifrenizi yazın.');
      if(id.includes('@')&&!emailOk(id))return lgErr('Geçerli bir e-posta adresi yazın.');
      busy(f,true,'Giriş yapılıyor…');
      const {error}=await LIVE.kg.auth.signInWithPassword({email:loginId(id),password:pw});
      if(error){busy(f,false);const c=error.code||error.message||'';
        if(c.includes('email_not_confirmed'))return authScreen('verify',{email:loginId(id)});
        return lgErr(kgErr(error))}
      LIVE.busy=false;await afterLogin('');if(LIVE.relogin){LIVE.relogin=false;if(LIVE.dirty)push()}
    }
    if(f.id==='kgForgot'){
      const id=v('ident');if(!id)return lgErr('E-posta adresinizi veya kullanıcı adınızı yazın.');
      busy(f,true,'Gönderiliyor…');
      if(id.includes('@')){
        if(!emailOk(id)){busy(f,false);return lgErr('Geçerli bir e-posta adresi yazın.')}
        const em=normEmail(id);const {error}=await LIVE.kg.auth.resetPasswordForEmail(em,{redirectTo:location.origin+'/'});
        busy(f,false);if(error&&!/not.found/i.test(error.message||''))return lgErr(kgErr(error));
        LIVE.lastCode={email:em};authScreen('code',{email:em});
      }else{
        const un=id.toLocaleLowerCase('tr').replace(/ı/g,'i');if(!unameOk(un)){busy(f,false);return lgErr(kgErr({code:'bad_username'}))}
        try{await fn('child-forgot',{username:un})}catch(x){busy(f,false);if(x.code!=='no_guardian'&&x.code!=='not_found')return lgErr(kgErr(x));if(x.code==='no_guardian')return lgErr(kgErr(x))}
        busy(f,false);LIVE.lastCode={username:un};authScreen('code',{child:true,username:un});
      }
    }
    if(f.id==='kgCode'){
      const code=v('code').replace(/\D/g,''),pw=f.elements.pw.value;
      if(code.length!==6)return lgErr('E-postadaki 6 haneli kodu yazın.');
      if(!pwOk(pw))return lgErr('Şifre en az 8 karakter olmalı; harf ve rakam içermeli.');if(pw!==f.elements.pw2.value)return lgErr('İki şifre aynı değil.');
      busy(f,true,'Kaydediliyor…');
      if(f.dataset.child){
        try{await fn('child-reset',{username:f.dataset.id,code,password:pw})}catch(x){busy(f,false);return lgErr(kgErr(x))}
        const {error}=await LIVE.kg.auth.signInWithPassword({email:loginId(f.dataset.id),password:pw});
        if(error){busy(f,false);return authScreen('login',{msg:'Şifreniz değiştirildi. Yeni şifrenizle giriş yapın.',id:f.dataset.id})}
      }else{
        const {error}=await LIVE.kg.auth.verifyOtp({email:f.dataset.id,token:code,type:'recovery'});
        if(error){busy(f,false);return lgErr(kgErr({code:'otp_expired'}))}
        const r=await LIVE.kg.auth.updateUser({password:pw});
        if(r.error){busy(f,false);return lgErr(kgErr(r.error))}
      }
      try{rpc('kg_track',{p_kind:'password_changed'})}catch(x){}
      LIVE.busy=false;await afterLogin('Şifreniz değiştirildi.');
    }
    if(f.id==='kgSetPw'){
      const only=!!f.dataset.only,cons=!!f.dataset.consent;
      if(!only){const pw=f.elements.pw.value;if(!pwOk(pw))return lgErr('Şifre en az 8 karakter olmalı; harf ve rakam içermeli.');if(pw!==f.elements.pw2.value)return lgErr('İki şifre aynı değil.')}
      if(cons&&!f.elements.terms.checked)return lgErr('Devam etmek için sözleşmeleri onaylamanız gerekiyor.');
      busy(f,true,'Kaydediliyor…');
      if(!only){const r=await LIVE.kg.auth.updateUser({password:f.elements.pw.value});if(r.error&&!/same_password/.test(r.error.code||'')){busy(f,false);return lgErr(kgErr(r.error))}}
      try{await rpc('kg_password_set',{p_consent:cons?CONSENT_V:'',p_marketing:cons?!!f.elements.mkt.checked:null})}catch(x){busy(f,false);return lgErr(kgErr(x))}
      LIVE.mode='';LIVE.busy=false;await afterLogin(only?'':'Şifreniz kaydedildi.');
    }
  }catch(x){busy(f,false);lgErr(kgErr(x))}
  finally{LIVE.busy=false}
},true);

/* ---------- davet bağlantısıyla katılım (canlı) ---------- */
const JOIN={code:'',info:null,step:1,data:{},kids:[],noEmail:false,phoneKids:[],pick:null,q:'',res:[],err:''};
async function startLiveJoin(code){
  Object.assign(JOIN,{code,info:null,step:1,data:{},kids:[],noEmail:false,phoneKids:[],pick:null,q:'',res:[],err:''});
  authScreen('loading');
  try{JOIN.info=await rpcAnon('kg_join_info',{p_code:code})}catch(e){JOIN.info={ok:false,err:kgErr(e)}}
  authScreen('join');
}
function joinHtml(o){
  const I=JOIN.info||{},err=errBox(o);
  if(!I.ok)return `<div class="authcard"><h1>Bağlantı geçersiz</h1><p>${esc(I.err||'Bu davet bağlantısı kapatılmış ya da süresi dolmuş. Kulübünüzden yeni bir bağlantı isteyin.')}</p><button class="btn pri" data-act="kgMode" data-m="login" style="width:100%">Giriş ekranına gidin</button></div>`;
  const role=I.role,total=role==='veli'?3:2,D=JOIN.data,tm=I.team_name?' · '+esc(I.team_name):'';
  const steps=`<div class="jsteps" aria-label="Adım ${JOIN.step} / ${total}">${Array.from({length:total},(_,k)=>`<span class="${k<JOIN.step?'on':''}"></span>`).join('')}<small>Adım ${JOIN.step} / ${total}</small></div>`;
  const intro=`<span class="pill ${role==='player'?'good':role==='veli'?'lock':'warn'}">${INV_ROLE[role]} kaydı${tm}</span>`;
  if(JOIN.step===1){
    const ne=role==='player'&&JOIN.noEmail;
    return `<div class="authcard">${steps}<h1>${esc(I.club_name)} kulübüne katılın</h1>${intro}
      <form id="kgJoin1" novalidate>
        ${ne?`<label>Kullanıcı adı<input type="text" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20" required value="${esc(D.username||'')}" placeholder="ornek: ali.yilmaz10"><small class="muted" style="font-weight:500">3–20 karakter; küçük harf (Türkçe karakter olmadan), rakam, nokta ve alt çizgi. Girişte bunu kullanacaksınız.</small></label>`
          :`<label>E-posta<input type="email" name="email" autocomplete="email" inputmode="email" maxlength="120" required value="${esc(D.email||'')}" placeholder="ornek@mail.com"></label>`}
        ${role==='player'?`<label class="chk lgchk"><input type="checkbox" data-ch="joinNoEmail" ${ne?'checked':''}><span><b>E-postam yok</b> · e-postası olmayan küçük sporcular kullanıcı adıyla kaydolur. Şifre yenileme kodu velinin e-posta adresine gönderilir.</span></label>`:''}
        ${pwField('p1','Şifre','new-password',PW_HINT)}${pwField('p2','Şifre (tekrar)','new-password')}
        <label class="chk lgchk"><input type="checkbox" name="kvkk" ${D.kvkk?'checked':''}><span>${role==='veli'?'Kendi bilgilerimin ve çocuğumun':role==='player'?'Kendi':'Kişisel ve görevimle ilgili'} bilgilerimin kulüp takibi amacıyla işlenmesine ilişkin <a href="${SITE}/#kvkk" target="_blank" rel="noopener">aydınlatma metnini</a> okudum; <a href="${SITE}/#uyelik" target="_blank" rel="noopener">Üyelik Sözleşmesi</a>’ni kabul ediyorum.</span></label>
        ${err}<button class="btn pri" type="submit">Devam edin</button>
        <button type="button" class="linkbtn" data-act="kgJoinLogin">Zaten hesabım var · Giriş yapın</button></form></div>`;
  }
  if(JOIN.step===2){
    const common=`<label>Ad<input type="text" name="first" required maxlength="40" autocomplete="given-name" value="${esc(D.first||'')}"></label><label>Soyad<input type="text" name="last" required maxlength="40" autocomplete="family-name" value="${esc(D.last||'')}"></label>`;
    const tel=(n,l,req)=>`<label>${l}<input type="tel" name="${n}" ${req?'required':''} inputmode="tel" maxlength="20" value="${esc(D[n]||'')}" placeholder="05xx xxx xx xx"></label>`;
    let f='';
    if(role==='player')f=`${common}<label>Doğum tarihi<input type="date" name="birth" required value="${esc(D.birth||'')}" max="${TODAY}"></label>
      <label>Mevki<select name="pos">${POS.map(x=>`<option ${D.pos===x?'selected':''}>${x}</option>`).join('')}</select></label>
      <label>Güçlü ayak<select name="foot">${['Sağ','Sol','İki ayak'].map(x=>`<option ${D.foot===x?'selected':''}>${x}</option>`).join('')}</select></label>${tel('phone','Telefon (varsa)',false)}
      <div class="jsub">Veli bilgileri <span class="muted">· 18 yaşından küçükseniz zorunlu</span></div>
      <label>Velinin adı soyadı<input type="text" name="g_name" maxlength="60" value="${esc(D.g_name||'')}"></label>
      <label>Yakınlık<select name="g_rel">${['Anne','Baba','Diğer'].map(x=>`<option ${D.g_rel===x?'selected':''}>${x}</option>`).join('')}</select></label>${tel('g_phone','Velinin telefonu',false)}`;
    else if(role==='veli')f=`${common}${tel('phone','Telefon',true)}<label>Yakınlık<select name="rel">${['Anne','Baba','Diğer'].map(x=>`<option ${D.rel===x?'selected':''}>${x}</option>`).join('')}</select></label>`;
    else f=`${common}${tel('phone','Telefon',true)}`;
    return `<div class="authcard">${steps}<h1>Bilgileriniz</h1>${intro}<form id="kgJoin2" novalidate>${err}<div class="jgrid">${f}</div>
      <button class="btn pri" type="submit">${role==='veli'?'Devam edin':'Kaydı tamamlayın'}</button>${JOIN.authed?'':'<button type="button" class="linkbtn" data-act="kgJoinBack">Geri</button>'}</form></div>`;
  }
  /* veli: çocuk ekleme (isimle bul, doğum tarihiyle doğrula) */
  const kidsList=JOIN.kids.length?`<div class="list" style="margin-top:14px">${JOIN.kids.map(k=>`<div class="li"><i class="av" style="width:34px;height:34px;background:var(--good);font-size:12px;font-style:normal">${esc(initials(k.name))}</i><span class="grow"><b>${esc(k.name)}</b><span class="muted" style="display:block;font-size:12.5px">${esc(k.team||'')} · doğrulandı</span></span><button type="button" class="x" data-act="kgKidUnpick" data-id="${esc(k.id)}" aria-label="Çıkarın">×</button></div>`).join('')}</div>`:'';
  const phoneBox=JOIN.phoneKids.filter(k=>!JOIN.kids.some(x=>x.id===k.id)).length?`<div class="kfbox" style="margin-top:14px"><b>Telefon numaranızla eşleşen kayıtlar</b><div class="muted" style="font-size:13px;margin-bottom:6px">Bu çocukların kulüp kaydında veli telefonu olarak sizin numaranız var. Eklemek için doğum tarihiyle doğrulayın.</div>
    <div class="list">${JOIN.phoneKids.filter(k=>!JOIN.kids.some(x=>x.id===k.id)).map(k=>`<div class="li"><span class="grow"><b>${esc(k.name)}</b><span class="muted" style="display:block;font-size:12.5px">${esc(k.team||'')}</span></span><button type="button" class="btn sm pri" data-act="kgKidPick" data-id="${esc(k.id)}">Seçin</button></div>`).join('')}</div></div>`:'';
  return `<div class="authcard">${steps}<h1>Çocuklarınızı ekleyin</h1><div class="muted">Birden fazla çocuğunuz kulüpteyse hepsini ekleyin; panelinizde aralarında geçiş yapabilirsiniz.</div>
    ${kidsList}${phoneBox}<div style="margin-top:16px">${liveKidFinder('join')}</div>${err}
    <div class="row" style="gap:8px;margin-top:18px;flex-wrap:wrap"><button class="btn pri" data-act="kgJoinFinish" style="flex:1;min-height:50px;justify-content:center">${JOIN.kids.length?'Kaydı tamamlayın':'Şimdilik çocuk eklemeden tamamlayın'}</button><button class="btn" data-act="kgJoinBack">Geri</button></div></div>`;
}
/* çocuk bulucu: kayıtta (join) ve uygulama içinde (app) aynı bileşen; arama ve doğrulama sunucuda yapılır */
const KFL={q:'',res:[],pick:null,err:'',t:null,ctx:''};
function liveKidFinder(ctx){
  KFL.ctx=ctx;
  return `<div class="kf" data-ctx="${ctx}"><label class="kfl">Çocuğunuzun adı ve soyadı<input type="text" data-ch="kgKidQ" placeholder="En az 3 harf yazın" autocomplete="off" maxlength="60" value="${esc(KFL.q)}"></label><div id="kidres">${liveKidResults()}</div></div>`;
}
function liveKidResults(){
  if(KFL.pick)return `<div class="kfbox"><b>${esc(KFL.pick.name)}</b> <span class="muted">· ${esc(KFL.pick.team||'')}</span>
    <div class="muted" style="font-size:13px;margin:4px 0 8px">Çocuğunuzun bilgilerini görebilmeniz için doğum tarihini girin; kulüp kaydıyla karşılaştıracağız.</div>
    <div class="row" style="gap:8px;flex-wrap:wrap"><input type="date" id="kidBirth" aria-label="Doğum tarihi" max="${TODAY}" style="flex:1;min-width:160px"><button type="button" class="btn sm pri" data-act="kgKidVerify">Doğrulayın ve ekleyin</button><button type="button" class="btn sm" data-act="kgKidCancel">Vazgeçin</button></div>
    ${KFL.err?`<div class="autherr" style="margin-top:8px">${esc(KFL.err)}</div>`:''}</div>`;
  if(normName(KFL.q).length<3)return '<div class="muted" style="font-size:13px">Adını yazmaya başlayın; kulüpteki eşleşen oyuncular burada görünür.</div>';
  if(KFL.loading)return '<div class="muted" style="font-size:13px">Aranıyor…</div>';
  const have=KFL.ctx==='join'?JOIN.kids.map(k=>k.id):(LIVE.mem&&LIVE.mem.refs)||[];
  const res=KFL.res.filter(k=>!have.includes(k.id));
  return res.length?`<div class="list">${res.map(k=>`<button type="button" class="li kfres" data-act="kgKidPick" data-id="${esc(k.id)}"><i class="av" style="width:34px;height:34px;background:var(--navy);font-size:12px;font-style:normal">${esc(initials(k.name))}</i><span class="grow"><b>${esc(k.name)}</b><span class="muted" style="display:block;font-size:12.5px">${esc(k.team||'')}</span></span><span class="chev">›</span></button>`).join('')}</div>`
    :`<div class="muted" style="font-size:13px">${KFL.err?esc(KFL.err):'Bu isimde oyuncu bulunamadı. Adı kulüp kaydındaki gibi yazın veya kulübünüze sorun.'}</div>`;
}
function kfLiveRefresh(){const r=$('kidres');if(r)r.innerHTML=liveKidResults()}
async function kidSearch(){
  const q=KFL.q.trim();if(normName(q).length<3){KFL.res=[];KFL.loading=false;kfLiveRefresh();return}
  KFL.loading=true;kfLiveRefresh();
  try{KFL.res=KFL.ctx==='join'?await rpcAnon('kg_join_kids',{p_code:JOIN.code,p_q:q}):await rpc('kg_kid_search',{p_membership:LIVE.mem.id,p_q:q});KFL.err=''}
  catch(e){KFL.res=[];KFL.err=kgErr(e)}
  KFL.loading=false;kfLiveRefresh();
}
document.addEventListener('submit',async e=>{
  const f=e.target;if(!LIVE.on||!f||!['kgJoin1','kgJoin2'].includes(f.id))return;
  e.preventDefault();e.stopImmediatePropagation();
  const d=Object.fromEntries(new FormData(f)),D=JOIN.data,I=JOIN.info,bad=m=>lgErr(m);
  if(f.id==='kgJoin1'){
    D.kvkk=!!d.kvkk;
    if(JOIN.noEmail){const un=String(d.username||'').trim().toLocaleLowerCase('tr').replace(/ı/g,'i');D.username=un;if(!unameOk(un))return bad(kgErr({code:'bad_username'}))}
    else{D.email=normEmail(d.email);if(!emailOk(D.email))return bad('Geçerli bir e-posta adresi yazın.')}
    if(!pwOk(d.p1||''))return bad('Şifre en az 8 karakter olmalı; harf ve rakam içermeli.');
    if(d.p1!==d.p2)return bad('İki şifre aynı değil.');
    if(!d.kvkk)return bad('Devam etmek için aydınlatma metnini ve sözleşmeyi onaylamanız gerekiyor.');
    JOIN.pw=d.p1;JOIN.step=2;authScreen('join');return;
  }
  Object.assign(D,d);
  const nm=s=>String(s||'').trim();
  if(!nm(d.first)||!nm(d.last))return bad('Adınızı ve soyadınızı yazın.');
  if(/[<>"`\\]/.test(d.first+d.last+(d.g_name||'')))return bad('Ad alanlarında < > " ` \\ kullanılamaz.');
  if(I.role==='player'){if(!d.birth)return bad('Doğum tarihinizi girin.');if(d.birth>TODAY)return bad('Doğum tarihi ileri bir tarih olamaz.');
    const age=(ymd(TODAY)-ymd(d.birth))/(365.25*864e5);if(age<18&&(!nm(d.g_name)||phoneKey(d.g_phone).length<10))return bad('18 yaşından küçük sporcular için velinin adını ve telefonunu yazın.')}
  else if(phoneKey(d.phone).length<10)return bad('Telefon numaranızı 10 haneli olarak yazın.');
  if(I.role==='veli'){JOIN.step=3;KFL.q='';KFL.res=[];KFL.pick=null;KFL.err='';
    try{JOIN.phoneKids=await rpcAnon('kg_join_phone',{p_code:JOIN.code,p_phone:d.phone})}catch(x){JOIN.phoneKids=[]}
    authScreen('join');return}
  joinSubmit();
},true);
function joinPayload(){
  const D=JOIN.data,I=JOIN.info,t=s=>String(s||'').trim();
  const p={first:t(D.first),last:t(D.last),phone:t(D.phone)};
  if(I.role==='player')Object.assign(p,{birth:D.birth,pos:D.pos||'',foot:D.foot||'Sağ',g_name:t(D.g_name),g_rel:D.g_rel||'',g_phone:t(D.g_phone)});
  if(I.role==='veli')Object.assign(p,{rel:D.rel||'',kids:JOIN.kids.map(k=>({pid:k.id,birth:k.birth}))});
  return p;
}
async function joinSubmit(){
  const D=JOIN.data,p=joinPayload(),btn=document.querySelector('#auth .btn.pri');if(btn){btn.disabled=true;btn.textContent='Kaydediliyor…'}
  const fail=x=>{if(btn){btn.disabled=false;btn.textContent='Tekrar deneyin'}lgErr(kgErr(x))};
  try{
    if(JOIN.authed){await rpc('kg_join',{p_code:JOIN.code,p_payload:p});JOIN.authed=false;return afterLogin('')}
    if(JOIN.noEmail){
      await fn('join-child',{code:JOIN.code,username:D.username,password:JOIN.pw,payload:p,consent:CONSENT_V});
      const {error}=await LIVE.kg.auth.signInWithPassword({email:loginId(D.username),password:JOIN.pw});JOIN.pw='';
      if(error)return authScreen('login',{msg:'Kaydınız alındı. Kullanıcı adınız ve şifrenizle giriş yapın.',id:D.username});
      return afterLogin('');
    }
    const {data,error}=await LIVE.kg.auth.signUp({email:D.email,password:JOIN.pw,options:{emailRedirectTo:location.origin+'/',
      data:{full_name:p.first+' '+p.last,phone:p.phone,join:{code:JOIN.code,payload:p},terms_ok:true,consent_version:CONSENT_V}}});
    if(error)return fail(error);
    JOIN.pw='';
    if(data&&data.session)return afterLogin('');
    /* aynı e-postayla hesap zaten varsa Supabase sessizce başarılı döner: girişten sonra katılımı tamamla */
    if(data&&data.user&&Array.isArray(data.user.identities)&&!data.user.identities.length){LS.set('kg-join',JSON.stringify({code:JOIN.code,payload:p}));return authScreen('login',{msg:'Bu e-posta adresiyle zaten bir hesabınız var. Giriş yaptığınızda kulübe katılımınız tamamlanır.',id:D.email})}
    authScreen('verify',{email:D.email,pending:JOIN.info.role!=='veli'});
  }catch(x){fail(x)}
}
