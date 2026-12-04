/* Sayfalar 2: hakkımızda, blog, SSS, iletişim, demo, kayıt, giriş, hukuki */
(function(){
var D=DATA,I=SK.icon,P=window.PAGES,pageHero=P._pageHero,secHead=P._secHead,ctaBand=P._ctaBand,postCard=P._postCard,fmt=P._fmt,arrow=P._arrow;

/* ---------------- HAKKIMIZDA ---------------- */
P['hakkimizda']={title:'Hakkımızda | KulüpGO',
html:function(){
  var h=pageHero({crumb:'Hakkımızda',eyebrow:'Hakkımızda',title:'Futbol kulüpleri defter ve WhatsApp grubundan çıksın.',lead:'KulüpGO, işletmelere dijital çözümler sunan Vitrinweb’in futbol kulüpleri için geliştirdiği yönetim yazılımıdır. Küçük kulüplerin büyük işlerini sade ve güvenli hale getiriyoruz.',art:'bib'});
  h+='<section class="sec"><div class="wrap split"><div>'+secHead('Neden','Kulüplerin günlük işi dağınık.')+'<p class="lead">Aidat bir defterde, yoklama bir WhatsApp grubunda, maç kadrosu bir kâğıtta, malzeme ise kimsenin aklında değil. Bu dağınıklık yöneticinin, antrenörün ve velinin zamanını yiyor.</p><p class="lead" style="margin-top:16px">KulüpGO bu işleri tek yerde topluyor: her rol yalnızca kendi işini görüyor, bir kez girilen bilgi her yerde güncelleniyor. Yazılımı amatör kulüplerin ve futbol okullarının gerçek iş akışına göre tasarlıyoruz.</p></div><div class="board">'+SK.img('boot','','Krampon')+'</div></div></section>';
  h+='<section class="sec dark"><div class="wrap">'+secHead('İlkeler','Dört şeyden taviz vermiyoruz.')+
   '<div class="row c4">'+[['whistle','Saha önce','Antrenör sahadayken telefonuyla iki dokunuşta yoklama alabilmeli. Her tasarım kararı buradan geçer.'],['shield','Veli güveni','Çocuk verisi tutan hiçbir ekran, veliye “emin misiniz?” dedirtmemeli.'],['check','Sadelik','Bir kulüp, eğitim almadan ilk gün kullanabilmeli.'],['lock','Güvenlik','Yetki kuralları ekranda değil, veritabanında uygulanır.']].map(function(x){return '<div class="card"><div class="ico">'+I(x[0],2)+'</div><h4>'+x[1]+'</h4><p>'+x[2]+'</p></div>';}).join('')+'</div></div></section>';
  h+='<section class="sec"><div class="wrap split"><div>'+secHead('Yol haritası','Neredeyiz, sırada ne var?','Hazır olanı da, yapılacak olanı da açıkça yazıyoruz.')+'</div>'+
   '<div class="timeline">'+[['Hazır: kulüp yönetim uygulaması','Dört rol, takvim, idman, maç, gelişim, mali işler ve malzeme ekranları; app.kulupgo.com’da.'],['Hazır: güvenli hesap sistemi','E-posta doğrulamalı hesaplar, davetle katılım, kulüpler arası veri ayrımı ve veritabanı düzeyinde rol bazlı yetki.'],['Sırada: online ödeme','Aboneliğin uygulama içinden kartla ödenmesi.'],['Sırada: mobil uygulamalar ve kulüp web sitesi','App Store ve Google Play sürümleri ile kulüplerin herkese açık web siteleri.']].map(function(s){return '<div><h4>'+s[0]+'</h4><p class="muted">'+s[1]+'</p></div>';}).join('')+'</div></div></section>';
  h+='<section class="sec paper" id="vitrinweb"><div class="wrap split" style="align-items:start"><div>'+secHead('Vitrinweb','KulüpGO bir Vitrinweb hizmetidir.','Vitrinweb, işletmelere dijital çözümler sunan bir markadır. KulüpGO, Vitrinweb’in futbol kulüpleri için geliştirdiği yazılımdır.')+
   '<p class="lead" style="margin-top:16px">Vitrinweb’in işletmelerle çalışırken edindiği deneyimi, amatör kulüplerin ve futbol okullarının günlük işine taşıyoruz. Yazılımın geliştirilmesi, barındırılması, destek ve faturalama Vitrinweb tarafından yürütülür.</p>'+
   '<p style="margin-top:22px"><a class="btn" href="https://www.vitrinweb.com.tr" target="_blank" rel="noopener">vitrinweb.com.tr</a></p></div>'+
   '<div class="row c2" style="gap:16px">'+[['shield','Tek muhatap','Sözleşme, fatura ve destek için karşında tek bir şirket var.'],['lock','Yazılı kurallar','Kulüp verileri, KVKK aydınlatma metni ve veri işleme sözleşmesinde yazan kurallarla işlenir.'],['check','Yerli destek','Türkçe destek, Türkiye’deki kulüplerin işleyişine göre tasarlanmış ekranlar.'],['whistle','Sahadan geri bildirim','Yeni özellikleri kulüplerden gelen isteklere göre sıralıyoruz.']].map(function(x){return '<div class="card"><div class="ico">'+I(x[0],2)+'</div><h4>'+x[1]+'</h4><p>'+x[2]+'</p></div>';}).join('')+'</div></div></section>';
  h+='<section class="sec" id="sirket"><div class="wrap" style="max-width:900px"><details class="faq co-det" id="sirket-bilgileri"><summary>Şirket bilgileri</summary><div class="ans" style="max-width:none"><dl class="co">'+CO_ROWS.map(function(r){return '<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>';}).join('')+'</dl></div></details></div></section>';
  return h+ctaBand('Birlikte yeni sezonu planlayalım.');
}};

P['sirket-bilgileri']={title:'Şirket bilgileri | KulüpGO',
html:function(){return P['hakkimizda'].html();},
init:function(root){var d=root.querySelector('#sirket-bilgileri');if(!d)return;d.open=true;setTimeout(function(){d.scrollIntoView({block:'start'});var s=d.querySelector('summary');if(s)s.focus({preventScroll:true});},0);}};

/* ---------------- BLOG ---------------- */
P['blog']={title:'Blog | KulüpGO',
html:function(){
  var cats=['Tümü'],i,h;
  D.POSTS.forEach(function(p){if(cats.indexOf(p.cat)<0)cats.push(p.cat);});
  var f=D.POSTS[0];
  h=pageHero({crumb:'Blog',eyebrow:'Blog',title:'Kulüp yönetimi üzerine kısa yazılar.',lead:'Aidat, yoklama, karne, çocuk verisi, maç günü ve malzeme. Her yazı bir kulüp yöneticisinin ya da antrenörün iş listesine bir madde ekler.',art:'clip'});
  h+='<section class="sec tight"><div class="wrap"><a class="card hoverable" href="#blog-'+f.slug+'" style="text-decoration:none;display:grid;grid-template-columns:1fr 1fr;gap:0;padding:0;overflow:hidden"><div class="post-art" style="aspect-ratio:auto;min-height:260px;border:0;border-right:1px solid var(--rule)">'+SK.postArt(f.art)+'</div><div style="padding:36px;display:flex;flex-direction:column;gap:14px;justify-content:center"><div class="meta"><span class="tag g">Öne çıkan</span><span class="tag y">'+f.cat+'</span><span>'+f.date+'</span></div><h2 style="font-size:2rem">'+f.title+'</h2><p>'+f.sum+'</p><span class="link" style="align-self:flex-start">Yazıyı oku</span></div></a></div></section>';
  h+='<section class="sec tight" style="padding-top:0"><div class="wrap"><div class="filter" id="blog-filter" role="group" aria-label="Kategori">'+cats.map(function(c,i){return '<button type="button" data-cat="'+c+'" aria-pressed="'+(i===0)+'">'+c+'</button>';}).join('')+'</div><div class="row c3" id="blog-grid" style="margin-top:32px">'+D.POSTS.map(postCard).join('')+'</div></div></section>';
  h+='<section class="sec paper tight"><div class="wrap split"><div><h2 style="font-size:2rem">Yeni yazılardan haberin olsun.</h2><p class="lead" style="margin-top:12px">Ayda en fazla bir e-posta.</p></div><form class="form" id="news" novalidate style="grid-template-columns:1fr auto;align-items:end"><div class="field"><label for="n-mail">E-posta adresin</label><input id="n-mail" name="email" type="email" placeholder="ornek@kulup.com" maxlength="120" required autocomplete="email"></div><button class="btn primary" type="submit">Abone ol</button><label class="consent" style="grid-column:1/-1"><input type="checkbox" name="ok" required><span>Bülten ve yenilikler için ticari elektronik ileti almayı kabul ediyorum (<a class="link" href="#ticari-ileti">onay metni</a>). İstediğim an vazgeçebilirim.</span></label><div class="form-msg" style="grid-column:1/-1" aria-live="polite"></div></form></div></section>';
  return h+ctaBand();
},
init:function(root){
  var btns=root.querySelectorAll('#blog-filter button'),grid=root.querySelector('#blog-grid');
  btns.forEach(function(b){b.addEventListener('click',function(){
    btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
    var c=b.getAttribute('data-cat');
    grid.innerHTML=D.POSTS.filter(function(p){return c==='Tümü'||p.cat===c;}).map(postCard).join('');
  });});
  bindLead(root,'#news',function(f){if(!f.elements.ok.checked)return 'Abone olmak için onay kutusunu işaretle.';return {kind:'newsletter',name:'Bülten abonesi',email:f.elements.email.value,message:'Bülten aboneliği · ticari ileti onayı verildi (sürüm 2026-12-04)'};},'Teşekkürler, bülten listemize eklendin.');
}};

function articleHTML(p){
  var idx=D.POSTS.indexOf(p),nx=D.POSTS[(idx+1)%D.POSTS.length],h='';
  h+='<section class="page-hero" style="padding-bottom:40px"><div class="wrap" style="grid-template-columns:1fr"><div style="max-width:820px"><div class="crumbs"><a href="#">Ana sayfa</a> / <a href="#blog">Blog</a> / '+p.cat+'</div><div class="meta" style="margin-bottom:18px"><span class="tag y">'+p.cat+'</span><span>'+p.date+'</span><span>'+p.min+' dk okuma</span><span>KulüpGO Ekibi</span></div><h1 style="font-size:clamp(2.1rem,4.6vw,3.6rem)">'+p.title+'</h1><p class="lead" style="margin-top:20px">'+p.sum+'</p></div></div></section>';
  h+='<section class="sec"><div class="wrap"><div class="post-art" style="max-width:720px;margin:0 auto 44px;border:1px solid var(--rule);box-shadow:var(--sh)">'+SK.postArt(p.art)+'</div><article class="article">';
  p.body.forEach(function(b){
    if(b.call){h+='<div class="callout">'+b.call+'</div>';return;}
    if(b.h)h+='<h2>'+b.h+'</h2>';
    (b.p||[]).forEach(function(t){h+='<p>'+t+'</p>';});
    if(b.ul)h+='<ul>'+b.ul.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>';
  });
  h+='</article></div></section>';
  h+='<section class="sec paper tight"><div class="wrap"><div class="row c2"><div class="card" style="box-shadow:var(--sh)"><h3>Bunu tek panelde yönet.</h3><p>30 gün ücretsiz dene, kulübünü kur.</p><a class="btn primary" style="align-self:flex-start" href="#kayit">Denemeye başla</a></div><a class="card hoverable" href="#blog-'+nx.slug+'" style="text-decoration:none"><span class="tag y" style="align-self:flex-start">Sıradaki yazı</span><h3>'+nx.title+'</h3><span class="link" style="align-self:flex-start">Oku</span></a></div></div></section>';
  return h;
}
D.POSTS.forEach(function(p){P['blog-'+p.slug]={title:p.title+' | KulüpGO Blog',html:function(){return articleHTML(p);}};});

/* ---------------- SSS ---------------- */
function faqItem(f){return '<details class="faq" data-g="'+f.g+'"><summary>'+f.q+'</summary><div class="ans">'+f.a+'</div></details>';}
P._faqItem=faqItem;
P['sss']={title:'Sık sorulan sorular | KulüpGO',
html:function(){
  var gs=['Tümü'];D.FAQ.forEach(function(f){if(gs.indexOf(f.g)<0)gs.push(f.g);});
  var h=pageHero({crumb:'SSS',eyebrow:'Sık sorulan sorular',title:'Aklındaki sorular, kısa cevaplar.',lead:'Burada bulamadığın bir şey varsa bize yaz, aynı gün dönmeye çalışalım.',art:'whistle'});
  h+='<section class="sec"><div class="wrap" style="max-width:860px"><div class="filter" id="faq-filter" role="group" aria-label="Konu" style="margin-bottom:32px">'+gs.map(function(g,i){return '<button type="button" data-g="'+g+'" aria-pressed="'+(i===0)+'">'+g+'</button>';}).join('')+'</div><div id="faq-list">'+D.FAQ.map(faqItem).join('')+'</div>'+
   '<div class="card" style="margin-top:48px;box-shadow:var(--sh)"><h3>Cevabı bulamadın mı?</h3><p>Sorunu yaz, ekibimiz dönsün.</p><a class="btn primary" style="align-self:flex-start" href="#iletisim">Bize yaz</a></div></div></section>';
  return h;
},
init:function(root){
  var btns=root.querySelectorAll('#faq-filter button'),list=root.querySelector('#faq-list');
  btns.forEach(function(b){b.addEventListener('click',function(){
    btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
    var g=b.getAttribute('data-g');
    list.querySelectorAll('details').forEach(function(d){d.hidden=!(g==='Tümü'||d.getAttribute('data-g')===g);});
  });});
}};

/* ---------------- FORM YARDIMCILARI ---------------- */
var CFG=window.KG_CFG||{},APP='https://app.kulupgo.com/',MAILTO='<a class="link" href="mailto:info@kulupgo.com">info@kulupgo.com</a>';
function field(id,label,type,ph,extra){return '<div class="field"><label for="'+id+'">'+label+'</label><input id="'+id+'" name="'+id+'" type="'+(type||'text')+'" placeholder="'+(ph||'')+'" maxlength="'+(type==='email'?120:80)+'" '+(extra||'')+'></div>';}
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function msg(f,ok,t){var m=f.querySelector('.form-msg');if(m)m.innerHTML='<div class="'+(ok?'ok-msg':'err-msg')+'" role="'+(ok?'status':'alert')+'">'+t+'</div>';}
var emailOk=function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);};
var bad=function(v){return /[<>"`\\]/.test(v);};
function api(path,body){
  if(!CFG.url||!CFG.key)return Promise.reject({code:'not_configured'});
  var ctl=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ctl)ctl.abort();},20000);
  return fetch(CFG.url.replace(/\/+$/,'')+path,{method:'POST',signal:ctl&&ctl.signal,headers:{apikey:CFG.key,'Content-Type':'application/json'},body:JSON.stringify(body)})
   .then(function(r){clearTimeout(t);return r.text().then(function(x){var j=null;try{j=x?JSON.parse(x):null;}catch(e){}if(!r.ok)throw {code:(j&&(j.error_code||j.code||j.message))||('http_'+r.status),status:r.status,j:j};return j;});},function(){clearTimeout(t);throw {code:'network'};});
}
function apiErr(e){var c=String(e&&e.code||'');
  if(c==='not_configured'||c==='network')return 'Şu anda gönderilemedi. Lütfen birazdan tekrar dene ya da '+MAILTO+' adresine yaz.';
  if(/rate|429/.test(c)||e.status===429)return 'Kısa sürede çok fazla deneme yapıldı. Birkaç dakika sonra tekrar dene.';
  if(/weak_password/.test(c))return 'Şifre çok zayıf. En az 8 karakter, harf ve rakam kullan.';
  if(/bad_input|22023/.test(c))return 'Bilgileri kontrol edip tekrar dene.';
  return 'Bir sorun oluştu. Tekrar dene ya da '+MAILTO+' adresine yaz.';}
function lock(f,on){var b=f.querySelector('button[type=submit]');if(!b)return;if(on){b.dataset.t=b.innerHTML;b.innerHTML='Gönderiliyor…';b.disabled=true;}else{b.innerHTML=b.dataset.t||b.innerHTML;b.disabled=false;}}
function bindLead(root,sel,build,okText){
  var f=root.querySelector(sel);if(!f)return;
  f.addEventListener('submit',function(e){e.preventDefault();if(f.dataset.busy)return;
    if(f.elements.hp&&f.elements.hp.value)return msg(f,true,okText);
    var d=build(f);if(typeof d==='string')return msg(f,false,d);
    d.email=(d.email||'').trim().toLowerCase();
    if(!d.name||d.name.trim().length<2)return msg(f,false,'Adını yaz.');
    if(!emailOk(d.email))return msg(f,false,'Geçerli bir e-posta adresi yaz.');
    if(d.phone&&d.phone.replace(/\D/g,'').length<10)return msg(f,false,'Telefon numarasını eksiksiz yaz.');
    if(bad(d.name+(d.club||'')+(d.city||'')))return msg(f,false,'Ad ve kulüp alanlarında < > " ` \\ kullanılamaz.');
    f.dataset.busy='1';lock(f,true);
    api('/rest/v1/rpc/kg_submit_lead',{p_kind:d.kind,p_name:d.name.trim(),p_email:d.email,p_phone:d.phone||'',p_club:d.club||'',p_city:d.city||'',p_message:d.message||''})
     .then(function(){f.reset();msg(f,true,okText);},function(x){msg(f,false,apiErr(x));})
     .then(function(){delete f.dataset.busy;lock(f,false);});
  });
}
var HP='<div class="hp" aria-hidden="true"><label>Bu alanı boş bırak<input name="hp" tabindex="-1" autocomplete="off"></label></div>';
var CO_ROWS=[['Hizmet','KulüpGO · kulupgo.com'],['Marka','Vitrinweb · <a class="link" href="https://www.vitrinweb.com.tr" target="_blank" rel="noopener">vitrinweb.com.tr</a>'],['Ticaret unvanı','M-E Yapı Dekorasyon Maden İnşaat Sanayi ve Ticaret Anonim Şirketi'],['Merkez adresi','Işıktepe OSB Mahallesi, 75. Yıl Bulvarı No: 5, Nilüfer / Bursa'],['Ticaret sicil no','82360 · Bursa Ticaret ve Sanayi Odası (BTSO)'],['MERSİS no','0609048864400021'],['E-posta','<a class="link" href="mailto:info@kulupgo.com">info@kulupgo.com</a>']];
P._CO_ROWS=CO_ROWS;

/* ---------------- İLETİŞİM ---------------- */
P['iletisim']={title:'İletişim | KulüpGO',
html:function(){
  var h=pageHero({crumb:'İletişim',eyebrow:'İletişim',title:'Bize yaz, sahaya dönelim.',lead:'Ürün, fiyat, kurulum ya da iş birliği. Hangi konuda olursa olsun mesajını bırak, iş günlerinde dönüş yapıyoruz.',art:'ball'});
  h+='<section class="sec"><div class="wrap split" style="align-items:start"><form class="form" id="contact-form" novalidate>'+HP+
   '<div class="f2">'+field('c-ad','Ad soyad','text','Adın','required autocomplete="name"')+field('c-mail','E-posta','email','ornek@kulup.com','required autocomplete="email"')+'</div>'+
   '<div class="f2">'+field('c-tel','Telefon (isteğe bağlı)','tel','05xx xxx xx xx','autocomplete="tel"')+field('c-kulup','Kulüp adı','text','Varsa kulübünün adı','autocomplete="organization"')+'</div>'+
   '<div class="field"><label for="c-konu">Konu</label><select id="c-konu" name="c-konu"><option>Ürün hakkında soru</option><option>Fiyat ve abonelik</option><option>Kurulum ve veri aktarımı</option><option>Teknik destek</option><option>Kişisel veriler (KVKK)</option><option>İş birliği</option></select></div>'+
   '<div class="field"><label for="c-msg">Mesajın</label><textarea id="c-msg" name="c-msg" maxlength="2000" required></textarea></div>'+
   '<p class="muted" style="font-size:.86rem;margin:0">Gönderdiğin bilgiler yalnızca talebini yanıtlamak için işlenir. Ayrıntılar: <a class="link" href="#kvkk">KVKK Aydınlatma Metni</a>.</p>'+
   '<button class="btn primary lg" type="submit" style="justify-self:start">Mesajı gönder '+arrow()+'</button><div class="form-msg" aria-live="polite"></div></form>'+
   '<div style="display:grid;gap:18px"><div class="card"><div class="ico">'+I('mail',2)+'</div><h4>E-posta</h4><p>'+MAILTO+'</p></div><div class="card"><div class="ico">'+I('pin',2)+'</div><h4>Adres</h4><p>Işıktepe OSB Mahallesi, 75. Yıl Bulvarı No: 5<br>Nilüfer / Bursa</p></div><div class="card"><div class="ico">'+I('check',2)+'</div><h4>Şirket</h4><p>KulüpGO, M-E Yapı Dekorasyon Maden İnşaat Sanayi ve Ticaret A.Ş.’nin Vitrinweb markası altında sunduğu bir hizmettir.</p></div></div></div></section>';
  return h;
},
init:function(r){bindLead(r,'#contact-form',function(f){var v=function(n){return f.elements[n].value.trim();};if(v('c-msg').length<5)return 'Mesajını yaz.';
  return {kind:'contact',name:v('c-ad'),email:v('c-mail'),phone:v('c-tel'),club:v('c-kulup'),message:'['+v('c-konu')+'] '+v('c-msg')};},'Teşekkürler, mesajın bize ulaştı. En kısa sürede e-postayla dönüş yapacağız.');}};

/* ---------------- DEMO ---------------- */
P['demo']={title:'Demo talep et | KulüpGO',
html:function(){
  var h=pageHero({crumb:'Demo',eyebrow:'Demo talebi',title:'Kulübüne özel kısa bir gösterim.',lead:'Kulübünün büyüklüğünü ve ihtiyacını anlat. KulüpGO’yu kulübünün iş akışı üzerinden göstereceğimiz kısa bir görüşme ayarlayalım.',art:'flag'});
  h+='<section class="sec"><div class="wrap split" style="align-items:start"><div>'+secHead('Görüşmede','Ne konuşacağız?')+'<div class="timeline">'+[['Kulübünü dinleriz','Kaç takım, kaç oyuncu, bugün neyi nasıl yapıyorsunuz?'],['Rolleri gösteririz','Yönetici, antrenör, sporcu ve veli ekranlarını canlı geziriz.'],['Verini nasıl taşıyacağını konuşuruz','Oyuncu listen, takımların ve antrenörlerin sisteme nasıl gireceğini planlarız.'],['30 günlük denemeyi başlatırız','İstersen kulübünü o görüşmede birlikte kurarız.']].map(function(s){return '<div><h4>'+s[0]+'</h4><p class="muted">'+s[1]+'</p></div>';}).join('')+'</div></div>'+
   '<form class="form card" id="demo-form" novalidate style="box-shadow:var(--sh);padding:32px">'+HP+'<div class="f2">'+field('d-ad','Ad soyad','text','Adın','required autocomplete="name"')+field('d-mail','E-posta','email','ornek@kulup.com','required autocomplete="email"')+'</div><div class="f2">'+field('d-tel','Telefon','tel','05xx xxx xx xx','required autocomplete="tel"')+field('d-kulup','Kulüp adı','text','Kulübünün adı','required autocomplete="organization"')+'</div>'+
   '<div class="f2">'+field('d-sehir','Şehir','text','Örn. Bursa','required')+'<div class="field"><label for="d-oyuncu">Yaklaşık oyuncu sayısı</label><select id="d-oyuncu" name="d-oyuncu"><option>60 ve altı</option><option>61–250</option><option>250 üstü</option></select></div></div>'+
   '<div class="field"><label for="d-rol">Kulüpteki rolün</label><select id="d-rol" name="d-rol"><option>Kulüp başkanı / sahibi</option><option>Yönetici</option><option>Antrenör</option><option>Diğer</option></select></div>'+
   '<div class="field"><label for="d-not">Eklemek istediğin bir şey var mı?</label><textarea id="d-not" name="d-not" maxlength="1500"></textarea></div>'+
   '<p class="muted" style="font-size:.86rem;margin:0">Bilgilerin yalnızca demo görüşmesini planlamak için işlenir. <a class="link" href="#kvkk">KVKK Aydınlatma Metni</a></p>'+
   '<button class="btn primary lg" type="submit">Demo talep et '+arrow()+'</button><div class="form-msg" aria-live="polite"></div></form></div></section>';
  return h;
},
init:function(r){bindLead(r,'#demo-form',function(f){var v=function(n){return f.elements[n].value.trim();};
  if(v('d-kulup').length<2)return 'Kulüp adını yaz.';if(v('d-sehir').length<2)return 'Şehri yaz.';if(!v('d-tel'))return 'Telefon numaranı yaz.';
  return {kind:'demo',name:v('d-ad'),email:v('d-mail'),phone:v('d-tel'),club:v('d-kulup'),city:v('d-sehir'),message:'Rol: '+v('d-rol')+' · Oyuncu: '+v('d-oyuncu')+(v('d-not')?' · Not: '+v('d-not'):'')};},'Talebin alındı. Görüşme için en kısa sürede seninle iletişime geçeceğiz.');}};

/* ---------------- KAYIT ---------------- */
P['kayit']={title:'30 gün ücretsiz dene | KulüpGO',
html:function(){
  return '<section class="auth"><div class="auth-art">'+SK.logo()+'<div><span class="eyebrow">30 gün ücretsiz</span><h2 style="font-size:clamp(2rem,4vw,3.2rem)">Kulübünü bu akşam kur.</h2><ul class="ticks" style="margin-top:28px"><li>Kredi kartı gerekmez, deneme sonunda otomatik ücret alınmaz</li><li>Takımlarını ve oyuncularını ekle</li><li>Antrenör, sporcu ve velileri davet et</li><li>İlk idmanın yoklamasını telefondan al</li></ul></div><p class="muted" style="font-size:.9rem">Davetle mi geldin? Kulübün seni hangi e-postayla davet ettiyse <a class="link" href="'+APP+'">app.kulupgo.com</a> adresinde “Bir kulüp beni davet etti” seçeneğiyle o adresle hesap aç.</p></div>'+
  '<div class="auth-form"><h1 style="font-size:2.2rem;margin-bottom:8px">Kulübünü kaydet</h1><p class="muted" style="margin-bottom:28px">Zaten hesabın var mı? <a class="link" href="'+APP+'">Giriş yap</a></p>'+
  '<form class="form" id="signup" novalidate>'+HP+'<div class="f2">'+field('k-kulup','Kulüp adı','text','Örn. Yıldız Gençlik SK','required autocomplete="organization"')+field('k-sehir','Şehir','text','Örn. Bursa','required autocomplete="address-level1"')+'</div>'+
  '<div class="f2">'+field('k-ad','Ad soyad','text','Adın ve soyadın','required autocomplete="name"')+field('k-tel','Telefon','tel','05xx xxx xx xx','required autocomplete="tel"')+'</div>'+
  field('k-mail','E-posta','email','ornek@kulup.com','required autocomplete="email"')+
  '<div class="field"><label for="k-sifre">Şifre</label><input id="k-sifre" name="k-sifre" type="password" maxlength="72" required minlength="8" autocomplete="new-password" aria-describedby="pw-h"><small id="pw-h">En az 8 karakter; harf ve rakam içersin.</small></div>'+
  '<div class="notice"><b>Tek paket · 1.500 TL / ay + KDV.</b> İlk 30 gün ücretsiz, takım ve oyuncu sınırı yok. Deneme sonunda otomatik ücret alınmaz.</div>'+
  '<label class="consent"><input type="checkbox" name="site"><span>Kulüp web sitesi ek hizmetiyle de ilgileniyorum <b>(+500 TL / ay + KDV)</b></span></label>'+
  '<label class="consent"><input type="checkbox" name="terms" required><span><a class="link" href="#uyelik" target="_blank">Üyelik ve Hizmet Sözleşmesi</a>’ni, <a class="link" href="#veri-isleme" target="_blank">Veri İşleme Sözleşmesi</a>’ni ve <a class="link" href="#gizlilik" target="_blank">Gizlilik Politikası</a>’nı okudum, kabul ediyorum. <a class="link" href="#kvkk" target="_blank">KVKK Aydınlatma Metni</a>’ni okudum.</span></label>'+
  '<label class="consent"><input type="checkbox" name="mkt"><span>Kampanya ve yenilikler hakkında e-posta ve SMS almak istiyorum (<a class="link" href="#ticari-ileti" target="_blank">onay metni</a>). İsteğe bağlıdır.</span></label>'+
  '<button class="btn primary lg block" type="submit">30 günlük denemeyi başlat '+arrow()+'</button><div class="form-msg" aria-live="polite"></div></form></div></section>';
},
init:function(r){
  var f=r.querySelector('#signup');
  f.addEventListener('submit',function(e){e.preventDefault();if(f.dataset.busy)return;
    var v=function(n){return f.elements[n].value.trim();},em=v('k-mail').toLowerCase(),pw=f.elements['k-sifre'].value;
    if(f.elements.hp.value)return;
    if(v('k-kulup').length<2)return msg(f,false,'Kulüp adını yaz.');
    if(v('k-sehir').length<2)return msg(f,false,'Şehri yaz.');
    if(v('k-ad').length<3||v('k-ad').indexOf(' ')<0)return msg(f,false,'Adını ve soyadını yaz.');
    if(bad(v('k-kulup')+v('k-sehir')+v('k-ad')))return msg(f,false,'Şu karakterler kullanılamaz: < > " ` \\');
    if(v('k-tel').replace(/\D/g,'').length<10)return msg(f,false,'Telefon numaranı eksiksiz yaz.');
    if(!emailOk(em))return msg(f,false,'Geçerli bir e-posta adresi yaz.');
    if(pw.length<8||!/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(pw)||!/\d/.test(pw))return msg(f,false,'Şifre en az 8 karakter olmalı ve harf ile rakam içermeli.');
    if(!f.elements.terms.checked)return msg(f,false,'Devam etmek için sözleşmeyi onaylaman gerekiyor.');
    f.dataset.busy='1';lock(f,true);
    api('/auth/v1/signup?redirect_to='+encodeURIComponent(APP),{email:em,password:pw,data:{full_name:v('k-ad'),phone:v('k-tel'),club_name:v('k-kulup'),city:v('k-sehir'),website:!!f.elements.site.checked,terms_ok:true,marketing_ok:!!f.elements.mkt.checked,consent_version:'2026-12-04'}})
     .then(function(){f.innerHTML='<div class="ok-msg" role="status" style="font-size:1rem;line-height:1.6"><b>Neredeyse hazır!</b><br><b>'+esc(em)+'</b> adresine doğrulama bağlantısı gönderdik. Bağlantıya tıkladığında kulübün kurulur ve 30 günlük denemen başlar.<br><span class="muted" style="font-size:.9rem">E-posta birkaç dakika içinde gelmezse gereksiz (spam) klasörüne bak. Daha önce kayıt olduysan <a class="link" href="'+APP+'">giriş yap</a> ya da şifreni yenile.</span></div>';},
           function(x){msg(f,false,apiErr(x));})
     .then(function(){delete f.dataset.busy;lock(f,false);});
  });
}};

/* ---------------- GİRİŞ ---------------- */
P['giris']={title:'Giriş | KulüpGO',
html:function(){
  return '<section class="auth"><div class="auth-art">'+SK.logo()+'<div><span class="eyebrow">Tekrar hoş geldin</span><h2 style="font-size:clamp(2rem,4vw,3.2rem)">Takımın seni bekliyor.</h2><p class="lead" style="margin-top:18px">Yönetici, antrenör, sporcu ve veli aynı girişi kullanır. Seni rolüne uygun ekrana yönlendiririz.</p></div><div style="max-width:140px">'+SK.art('whistle')+'</div></div>'+
  '<div class="auth-form"><h1 style="font-size:2.2rem;margin-bottom:8px">Giriş yap</h1><p class="muted" style="margin-bottom:28px">KulüpGO uygulaması <b>app.kulupgo.com</b> adresinde çalışır. Giriş, şifre yenileme ve davetle hesap açma işlemleri orada yapılır.</p>'+
  '<a class="btn primary lg block" href="'+APP+'">Uygulamaya git '+arrow()+'</a>'+
  '<p class="muted" style="margin-top:22px">Hesabın yok mu? <a class="link" href="#kayit">30 gün ücretsiz dene</a></p></div></section>';
}};

/* ---------------- HUKUKİ ---------------- */
Object.keys(D.LEGAL).forEach(function(k){
  var L=D.LEGAL[k];
  P[k]={title:L.t+' | KulüpGO',html:function(){
    var body=L.s.map(function(s){var ps=Array.isArray(s[1])?s[1]:[s[1]];return '<h2>'+s[0]+'</h2>'+ps.map(function(t){return /^<(ul|ol|dl)/.test(t)?t:'<p>'+t+'</p>';}).join('');}).join('');
    var links=Object.keys(D.LEGAL).filter(function(x){return x!==k;}).map(function(x){return '<a class="link" href="#'+x+'">'+D.LEGAL[x].t+'</a>';}).join(' · ');
    return '<section class="page-hero"><div class="wrap" style="grid-template-columns:1fr"><div><div class="crumbs"><a href="#">Ana sayfa</a> / Hukuki / '+L.t+'</div><h1 style="font-size:clamp(2rem,4.5vw,3.4rem)">'+L.t+'</h1><p class="muted" style="margin-top:12px">'+(D.LEGAL_VER||'')+'</p></div></div></section>'+
    '<section class="sec"><div class="wrap legal"><p class="lead">'+L.intro+'</p>'+body+'<div class="legal-foot"><p class="muted" style="font-size:.9rem">'+(D.LEGAL_VER||'')+' · Sorular için <a class="link" href="mailto:info@kulupgo.com">info@kulupgo.com</a></p><p class="muted" style="font-size:.9rem">Diğer metinler: '+links+'</p></div></div></section>';
  }};
});

/* ---------------- 404 ---------------- */
P['404']={title:'Sayfa bulunamadı | KulüpGO',
html:function(){return '<section class="sec"><div class="wrap" style="text-align:center;display:grid;gap:22px;justify-items:center"><div style="width:180px">'+SK.art('cards')+'</div><span class="eyebrow">Hakem düdük çaldı</span><h1>Bu sayfa ofsaytta kaldı.</h1><p class="lead">Aradığın sayfayı bulamadık. Ana sayfaya dönüp oradan devam edebilirsin.</p><a class="btn primary lg" href="#">Ana sayfaya dön</a></div></section>';}};
})();
