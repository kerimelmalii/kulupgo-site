/* Sayfalar 1: ana sayfa, özellikler, üye deneyimi, fiyatlar, güvenlik, kulüp sitesi */
(function(){
var D=DATA,I=SK.icon,P={};
window.PAGES=P;
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function arrow(){return I('arrow',2.4);}
function pageHero(o){
  return '<section class="page-hero"><div class="wrap"><div><div class="crumbs"><a href="#">Ana sayfa</a> / '+o.crumb+'</div><span class="eyebrow">'+o.eyebrow+'</span><h1>'+o.title+'</h1><p class="lead" style="margin-top:20px">'+o.lead+'</p>'+(o.cta||'')+'</div><div class="art">'+SK.art(o.art)+'</div></div></section>';
}
function secHead(eyebrow,title,lead,center){
  return '<div class="sec-head'+(center?' center':'')+'"><span class="eyebrow">'+eyebrow+'</span><h2>'+title+'</h2>'+(lead?'<p class="lead">'+lead+'</p>':'')+'</div>';
}
function ctaBand(title,text){
  return '<section class="cta-band"><div class="wrap"><div><h2>'+(title||'Yeni sezona düzenli başlayın.')+'</h2><p>'+(text||'Demo talep edin; kulübünüzü doğruladıktan sonra hesabınızı açalım. Ardından 30 gün boyunca ücretsiz kullanın.')+'</p><div class="hero-cta" style="margin-top:28px"><a class="btn primary lg" href="#demo">Demo talep edin '+arrow()+'</a><a class="btn lg" href="#iletisim">Bize yazın</a></div></div><div class="cta-art">'+SK.art('ball')+'</div></div></section>';
}
function plansHTML(){
  var p=D.PLANS[0];
  return '<article class="one"><div class="one-l"><span class="tag y" style="align-self:flex-start">Tek paket</span><h3>'+p.name+'</h3><p class="muted">'+p.tag+'</p>'+
  '<div class="price"><b>'+fmt(p.m)+'</b><span>TL / ay + KDV</span></div><p class="muted" style="font-size:.92rem">Doğrulamadan sonra 30 gün ücretsiz · Aylık ödeme · Otomatik ücretlendirme yok</p>'+
  '<a class="btn primary lg" href="#demo">Demo talep edin</a></div>'+
  '<ul class="ticks">'+p.feats.map(function(f){return '<li>'+f+'</li>';}).join('')+'</ul></article>';
}
var OPSART=['bib','cone','whistle','trophy','boot','glove'];
var OPS=[
 ['users','Oyuncular',['Oyuncu ekleme, toplu ekleme','4 haneli kulüp numarası','Lisans bitişi takibi','Sakatlık ve ceza görünümü','Takım geçmişi','İsim ya da numarayla arama']],
 ['check','İdman',['Haftalık idman oluşturma','Yoklama','1–10 performans puanı','İdman planı','Şablon kaydetme ve uygulama']],
 ['ball','Maçlar',['Fikstüre maç ekleme','Maç kadrosu hazırlama','Gol, asist ve kart girişi','Otomatik istatistikler','Rakip notu ve maç raporu']],
 ['coin','Mali işler',['Kasa bakiyesi','Oyuncu bazında ya da toplu aidat ödemesi','Maaş takibi','Gelir ve gider kaydı','Ay filtresiyle hareket listesi']],
 ['chart','Gelişim',['Fiziksel test kaydı','Önceki ölçümle karşılaştırma','Dönemlik karne','Karneyi veliyle paylaşma']],
 ['box','Malzeme',['Kategorili stok','Kritik stok uyarısı','Beden bilgisiyle zimmet','İade kaydı']]
];
var OPSUM=['Kayıt, lisans, sakatlık, ceza ve geçmiş, hepsi oyuncu kartında.','Yoklamadan idman planına, antrenörün günlük işi.','Fikstürden maç kadrosuna, olaylardan puana.','Kasa, aidat, maaş ve aylık gelir-gider.','Fiziksel testten dönem karnesine, veliyle paylaşılır.','Stok, kritik seviye ve oyuncu bazlı zimmet.'];
/* ---------------- ANA SAYFA ---------------- */
P['']={title:'KulüpGO | Futbol kulüpleri için yönetim paneli',
html:function(){
  var h='';
  h+='<section class="hero"><div class="hero-bg" aria-hidden="true"><svg viewBox="0 0 680 458" preserveAspectRatio="xMidYMin meet"><g fill="none" stroke="#101D34" stroke-width="1.6"><rect x="25" y="25" width="630" height="408" rx="6"/><path d="M340 25v408"/><circle cx="340" cy="229" r="55"/><rect x="25" y="108" width="99" height="242"/><rect x="25" y="174" width="33" height="110"/><rect x="556" y="108" width="99" height="242"/><rect x="622" y="174" width="33" height="110"/><path d="M124 185A55 55 0 0 1 124 273M556 185A55 55 0 0 0 556 273"/></g><circle cx="340" cy="229" r="3.5" fill="#101D34"/></svg></div><div class="wrap"><span class="kicker rise">Futbol kulüpleri için yönetim paneli</span>'+
   '<h1 class="rise d1">Sahayı siz yönetin, gerisini <span class="brand">Kulüp<mark>GO</mark>.</span></h1>'+
   '<p class="lead rise d2">Kulübünüzün tüm işlemleri tek platformda: oyuncu, idman, maç, aidat ve malzeme. Her rol kendi ekranından bakar.</p>'+
   '<div class="hero-cta rise d3"><a class="btn primary lg" href="#demo">Demo talep edin</a><a class="btn lg" href="#ozellikler">Özellikleri inceleyin</a></div>'+
   '<p class="hero-note rise d3">Kulüp doğrulamasından sonra 30 gün ücretsiz · Tek paket · Aylık 1.500 TL + KDV</p></div></section>';

  h+='<section class="sec paper"><div class="wrap">'+secHead('Neler sunuyoruz','Her işlem, tek yerde.','Kulübünüzde yaptığınız her iş bir modülde yazılı. Bir işlemi bir kez girersiniz, gerisi kendiliğinden güncellenir.',true)+
   '<div class="ops">'+OPS.map(function(o,i){return '<div class="op" tabindex="0"><div class="op-top"><span class="ico">'+I(o[0],1.6)+'</span><span class="op-n">'+o[2].length+' özellik</span></div><ul>'+o[2].map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul><div class="op-bot"><h3>'+o[1]+'</h3><p>'+OPSUM[i]+'</p></div></div>';}).join('')+'</div>'+
   '<p style="margin-top:40px;text-align:center"><a class="link" href="#ozellikler">Tüm özellikleri görün</a></p></div></section>';



  var RI={yonetici:'building',antrenor:'whistle',sporcu:'ball',veli:'eye'};
  h+='<section class="sec dark"><div class="wrap">'+secHead('Dört rol, tek veri','Herkes yalnızca kendi işini görür.','Yönetici kulübü, antrenör takımlarını, sporcu kendi gelişimini, veli çocuğunu görür. Yetki uygulamada değil, veritabanında uygulanır.')+
   '<div class="row c4">'+D.ROLES.map(function(r){return '<a class="role" href="#panel"><span class="ico">'+I(RI[r.id],1.6)+'</span><h3>'+r.name+'</h3><span class="tag">'+r.short+'</span><ul>'+r.pts.slice(0,3).map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul><span class="link">Ekranları görün</span></a>';}).join('')+'</div></div></section>';

  h+='<section class="sec paper"><div class="wrap split"><div>'+secHead('Maç günü','Maç kadronuz tek ekranda, kurallar arka planda.','En fazla 11 asıl oyuncu ve 10 yedek, maça özel forma numaraları, tek kaleci ve tek kaptan. Cezalı oyuncu kadroya yazılamaz. Maç bitince dakika, gol, asist ve kartlar olaylardan hesaplanır.')+
   '<ul class="ticks"><li>Maç kadrosunu yalnızca o takımın antrenörü yazar</li><li>Sporcu ve veli, maç gününde kadro durumunu takvimde görür</li><li>Kırmızı kart ve sarı kart limitinde ceza otomatik işlenir</li></ul><p style="margin-top:28px"><a class="btn" href="#ozellikler">Maç modülünü inceleyin</a></p></div>'+
   '<div class="hero-art"><div class="board">'+SK.pitch()+'</div><div class="float"><h5>Kadro denetimi · Cumartesi</h5><div class="chk"><span class="dot y"></span>İlk 11 tamam</div><div class="chk"><span class="dot y"></span>Tek kaleci seçili</div><div class="chk"><span class="dot y"></span>Tek kaptan seçili</div><div class="chk"><span class="dot y"></span>Cezalı oyuncu yok</div></div></div></div></section>';


  h+='<section class="sec"><div class="wrap split"><div>'+secHead('Ana sayfa','Her sabah yapılacaklar hazır.','Bekleyen aidatlar, ödenmemiş maaşlar, bitecek lisanslar, takımsız oyuncular ve idmanı planlanmamış takımlar tek listede. Her maddeye tıklayıp doğrudan ilgili ekrana gidersiniz.')+
   '<ul class="ticks"><li>Kasa bakiyesi, sakat sayısı ve kritik stok kısayol kutularında</li><li>Bugünün maç ve idman kartları ana sayfada</li><li>Takvimde maç, idman, ödeme ve lisans bitişleri</li><li>Yeni idman ve maç bildirimleri zil ikonunda</li></ul></div>'+
   '<div class="card" style="box-shadow:var(--sh);gap:14px"><span class="tag y" style="align-self:flex-start">Bekleyen işler · Örnek</span>'+
   [['coin','Bekleyen aidatlar','11'],['coin','Ödenmemiş maaşlar','3'],['file','30 gün içinde bitecek lisanslar','4'],['users','Takımsız oyuncular','2'],['check','7 günde idmanı planlanmamış takımlar','1']].map(function(x){return '<div style="display:flex;align-items:center;gap:14px;padding:14px 16px;background:var(--box);border-radius:var(--r-in)"><span class="ico" style="width:38px;height:38px;border-radius:12px;background:var(--g);color:var(--lime);display:grid;place-items:center;flex:none">'+I(x[0],1.8)+'</span><span style="flex:1;font-weight:600;color:var(--ink)">'+x[1]+'</span><b style="font-size:1.2rem;color:var(--ink)">'+x[2]+'</b></div>';}).join('')+'</div></div></div></section>';

  h+='<section class="sec paper"><div class="wrap split rev"><div>'+secHead('Ek hizmet','Kulübünüzün herkese açık vitrini.','Panele girdiğiniz fikstür ve sonuçlar kulübünüzün sitesine kendiliğinden yansır. Kulüp adı, rengi ve logosu sizde; yeni sayfa açmanıza gerek yok.')+
   '<ul class="ticks"><li>Fikstür, sonuçlar ve kadro otomatik güncellenir</li><li>Oyuncu adı yalnızca veli izin verdiyse görünür</li><li>Adres: <b>kulubun-adi.kulupgo.com</b></li></ul>'+
   '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:28px"><span class="tag y">Pakete +500 TL / ay + KDV</span><a class="btn" href="#web-sitesi">Web sitesini inceleyin</a><a class="btn primary" href="ornek/" target="_blank" rel="noopener">Örnek siteyi görün</a></div></div><div>'+MK.clubSite()+'</div></div></section>';

  h+='<section class="sec dark"><div class="wrap">'+secHead('Güvenlik','Çocukların verisi, üst düzey güvenlikle korunur.','Kulüp izolasyonu, satır düzeyinde güvenlik, rol ve takım bazlı erişim. Kurallar ekranda değil, veritabanı seviyesinde uygulanır.')+
   '<div class="row c3" style="margin-bottom:44px"><div class="stat"><b>4</b><span>rol: yönetici, antrenör, sporcu ve veli</span></div><div class="stat"><b>7 sn</b><span>boyunca silme gibi işlemleri geri alma seçeneği</span></div><div class="stat"><b>4 hane</b><span>kulübe özel oyuncu numarası, örneğin 0012</span></div></div>'+
   '<div class="row c4">'+D.SECURITY.slice(0,4).map(function(s){return '<div class="card"><div class="ico">'+I(s.icon,2)+'</div><h4>'+s.t+'</h4><p>'+s.d+'</p></div>';}).join('')+'</div><p style="margin-top:36px"><a class="link" href="#guvenlik">Güvenlik sayfasının tamamı</a></p></div></section>';

  h+='<section class="sec"><div class="wrap">'+secHead('Fiyatlar','Tek paket, her şey dahil.','Takım, oyuncu ve personel sınırı yok. Kulübünüz doğrulandıktan sonra 30 gün ücretsiz kullanın, sonra aylık ödeyin.')+
   '<div class="one" style="margin-top:8px"><div class="one-l"><span class="tag y" style="align-self:flex-start">Tek paket</span><h3>KulüpGO</h3><div class="price"><b>1.500</b><span>TL / ay + KDV</span></div><p class="muted" style="font-size:.92rem">Doğrulamadan sonra 30 gün ücretsiz · Aylık ödeme</p><a class="btn primary lg" href="#demo">Demo talep edin</a></div><ul class="ticks">'+D.PLANS[0].feats.map(function(f){return '<li>'+f+'</li>';}).join('')+'</ul></div>'+
   '<p style="margin-top:28px"><a class="link" href="#fiyatlar">Fiyat ayrıntıları</a></p></div></section>';

  h+='<section class="sec paper"><div class="wrap">'+secHead('Blog','Kulüp yönetimine dair kısa yazılar.','Aidattan karneye, yoklamadan çocuk verisine.')+
   '<div class="row c3">'+D.POSTS.slice(0,3).map(function(p){return postCard(p);}).join('')+'</div><p style="margin-top:32px"><a class="link" href="#blog">Tüm yazılar</a></p></div></section>';

  h+=ctaBand();
  return h;
},
init:function(){}};

function postCard(p){
  return '<a class="post-card" href="#blog-'+p.slug+'"><div class="post-art">'+SK.postArt(p.art)+'</div><div class="post-body"><div class="meta"><span class="tag y">'+p.cat+'</span><span>'+p.min+' dk okuma</span></div><h3>'+p.title+'</h3><p>'+p.sum+'</p></div></a>';
}
P._postCard=postCard;P._pageHero=pageHero;P._secHead=secHead;P._ctaBand=ctaBand;P._fmt=fmt;P._arrow=arrow;

/* ---------------- ÖZELLİKLER ---------------- */
function visual(id){
  if(id==='oyuncu')return MK.admin();
  if(id==='idman')return MK.coach();
  if(id==='mac')return '<div class="board">'+SK.pitch()+'</div>';
  if(id==='para')return '<div class="card" style="box-shadow:var(--sh)"><span class="tag y" style="align-self:flex-start">Aylık özet · Örnek</span>'+MK.moneyBars()+'</div>';
  if(id==='gelisim')return MK.reportCard();
  return '<div class="card" style="box-shadow:var(--sh)"><span class="tag y" style="align-self:flex-start">Stok · Örnek</span>'+MK.stockTable()+'</div>';
}
P['ozellikler']={title:'Özellikler | KulüpGO',
html:function(){
  var h=pageHero({crumb:'Özellikler',eyebrow:'Özellikler',title:'Kulübünüzün bütün işi, altı modülde.',lead:'Oyuncu kaydından maç raporuna, aidattan malzeme zimmetine. Her modül diğerleriyle aynı veriyi kullanır, bu yüzden aynı bilgiyi iki kez girmezsiniz.',art:'clip',
    cta:'<div class="hero-cta" style="margin-top:28px"><a class="btn primary" href="#demo">Demo talep edin</a><a class="btn" href="#fiyatlar">Fiyatları inceleyin</a></div>'});
  h+='<div class="strip"><div class="wrap"><div class="strip-in">'+D.MODULES.map(function(m){return '<div>'+I(m.icon,2)+({oyuncu:'Oyuncular',idman:'İdman',mac:'Maçlar',para:'Mali işler',gelisim:'Gelişim',malzeme:'Malzeme'})[m.id]+'</div>';}).join('')+'</div></div></div>';
  D.MODULES.forEach(function(m,i){
    var plan='Pakete dahil';
    h+='<section class="sec'+(i%2?' paper':'')+'" id="m-'+m.id+'"><div class="wrap split'+(i%2?' rev':'')+'"><div><span class="eyebrow">'+m.title+'</span><h2>'+m.lead+'</h2><p class="lead" style="margin:18px 0 24px">'+m.body+'</p><ul class="ticks">'+m.pts.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul><p style="margin-top:22px"><span class="tag g">'+plan+'</span></p></div><div>'+visual(m.id)+'</div></div></section>';
  });
  h+='<section class="sec dark"><div class="wrap">'+secHead('Ayrıca','Kulüp büyüdükçe yanında büyür.')+
   '<div class="row c3">'+
   [['check','Takvim','Maç, idman, ödeme ve lisans bitişleri tek takvimde. Etkinlik türüne göre filtrelenir.'],
    ['users','Oyuncu arama','İsimle ya da numarayla ara. Sakat, cezalı, lisansı bitiyor filtreleri; yönetici için aidat bekleyen ve takımsız.'],
    ['mail','Bildirim merkezi','Yeni idman ve maç bildirimleri zil simgesine düşer; tıklayınca ilgili ekran açılır.'],
    ['arrow','Onay ve geri al','Silme gibi işlemler onay ister, ardından 7 saniye “Geri al” çıkar.'],
    ['phone','Web ve mobil, tek uygulama','Aynı hesapla tarayıcıdan ve telefondan girersiniz. Geniş tablolar telefonda kart görünümüne döner.'],
    ['building','Kulüp büyüdükçe','Pakete dahil: çoklu tesis, dışa aktarma ve toplu içe aktarma.']].map(function(x){return '<div class="card"><div class="ico">'+I(x[0],2)+'</div><h4>'+x[1]+'</h4><p>'+x[2]+'</p></div>';}).join('')+'</div></div></section>';
  return h+ctaBand();
}};

/* ---------------- ÜYE DENEYİMİ ---------------- */
P['panel']={title:'Üye deneyimi | KulüpGO',
html:function(){
  var h=pageHero({crumb:'Üye deneyimi',eyebrow:'Roller ve ekranlar',title:'Kim girince ne görür?',lead:'Aynı kulüp, dört farklı ekran. Yönetici kulübü, antrenör takımlarını, sporcu kendini, veli çocuğunu görür. Aşağıda her rolün ekranını inceleyebilirsiniz.',art:'shield'});
  h+='<section class="sec"><div class="wrap"><div class="tabs" role="tablist" aria-label="Rol seç" id="role-tabs">'+D.ROLES.map(function(r,i){return '<button role="tab" type="button" data-role="'+r.id+'" aria-selected="'+(i===0)+'">'+r.name+'</button>';}).join('')+'</div>'+
   '<div id="role-view" style="margin-top:40px"></div></div></section>';
  h+='<section class="sec paper"><div class="wrap">'+secHead('Yetki tablosu','Kim neyi görür, kim neyi düzenler?','Bu kurallar arayüzde değil, veritabanında uygulanır. Yani bir ekranı gizlemek değil, veriye erişimi kapatmak.')+
   '<div class="scroll"><table class="cmp perm"><thead><tr><th>Konu</th><th>Yönetici</th><th>Antrenör</th><th>Sporcu</th><th>Veli</th></tr></thead><tbody>'+
   D.PERM.map(function(r){return '<tr><td><b>'+r[0]+'</b></td>'+r.slice(1).map(function(c){return c==='x'?'<td><span class="lock">'+I('lock',2)+'Kapalı</span></td>':'<td>'+c+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div></div></section>';
  h+='<section class="sec"><div class="wrap split"><div>'+secHead('Davetle katılım','Kulübünüze kişi eklemek dört adım.','Kulüp başkanı her rol için ayrı bir davet bağlantısı oluşturur. Antrenör, yönetici, sporcu ve veliler yalnızca bu bağlantıyla kaydolur; antrenör atandığı takımlar dışında hiçbir takımı görmez.')+'</div>'+
   '<div class="timeline">'+[['Başkan bağlantıyı oluşturur','Kulüp sayfasında rol ve gerekirse takım seçerek davet bağlantısı oluşturur, WhatsApp’ta paylaşır.'],['Kişi bağlantıyla kaydolur','Bağlantıya tıklayan kişi bilgilerini ve şifresini girer. Veli, çocuğunu doğum tarihiyle doğrular.'],['Başkan onaylar','Antrenör, yönetici ve sporcu kayıtları başkanın onayından sonra açılır.'],['Rolüne uygun ekran açılır','Herkes yalnızca kendi rolünün menüsünü ve bilgisini görür.']].map(function(s){return '<div><h4>'+s[0]+'</h4><p class="muted">'+s[1]+'</p></div>';}).join('')+'</div></div></section>';
  return h+ctaBand();
},
init:function(root){
  var view=root.querySelector('#role-view'),tabs=root.querySelectorAll('#role-tabs button');
  function show(id){
    var r=D.ROLES.filter(function(x){return x.id===id;})[0],vis;
    vis=id==='yonetici'?MK.admin():id==='antrenor'?MK.coach():MK.parent(id);
    view.innerHTML='<div class="split'+(id==='veli'?'':'')+'"><div><span class="eyebrow">'+r.short+'</span><h2>'+r.name+' ekranı</h2><p class="lead" style="margin:16px 0 22px">'+r.desc+'</p><ul class="ticks">'+r.pts.map(function(x,i){var no=(id!=='yonetici'&&i===4);return '<li'+(no?' class="no"':'')+'>'+x+'</li>';}).join('')+'</ul></div><div>'+vis+'</div></div>';
  }
  tabs.forEach(function(b){b.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false');});show(b.getAttribute('data-role'));});});
  show('yonetici');
}};

/* ---------------- FİYATLAR ---------------- */
P['fiyatlar']={title:'Fiyatlar | KulüpGO',
html:function(){
  var h=pageHero({crumb:'Fiyatlar',eyebrow:'Fiyatlar',title:'Tek paket, her şey dahil.',lead:'Gizli ücret yok, takım ve oyuncu sınırı yok. Kulübünüz doğrulandıktan sonra 30 gün ücretsiz kullanın, sonra aylık ödeyin.',art:'cards'});
  h+='<section class="sec"><div class="wrap"><div id="plans">'+plansHTML('m')+'</div><p class="muted" style="margin-top:22px;font-size:.92rem">Fiyatlara KDV dahil değildir; KDV dahil aylık tutar 1.800 TL’dir (web sitesi ek hizmeti KDV dahil 600 TL). Deneme sonunda otomatik ücret alınmaz.</p></div></section>';
  h+='<section class="sec paper"><div class="wrap">'+secHead('Pakete dahil','Altı modül, hepsi tek fiyatta.')+
   '<div class="row c3">'+D.MODULES.map(function(m){return '<div class="card"><div class="ico">'+I(m.icon,2)+'</div><h4>'+m.title+'</h4><p>'+m.lead+'</p></div>';}).join('')+'</div></div></section>';
  h+='<section class="sec"><div class="wrap split"><div class="card" style="box-shadow:var(--sh);gap:18px"><span class="tag y" style="align-self:flex-start">Ek hizmet</span><h2 style="font-size:2rem">Kulüp web sitesi</h2><div class="price" id="site-price"><b>500</b><span>TL / ay</span></div><p class="muted">Paketin üstüne eklenir, aylık ödenir.</p><a class="btn primary" href="#web-sitesi">Ayrıntıları görün</a></div>'+
   '<div>'+secHead('Sık sorulanlar','Fiyatlarla ilgili kısa cevaplar.')+D.FAQ.filter(function(f){return f.g==='Fiyat';}).slice(0,4).map(P._faqItem||function(f){return '<details class="faq"><summary>'+f.q+'</summary><div class="ans">'+f.a+'</div></details>';}).join('')+'<p style="margin-top:20px"><a class="link" href="#sss">Tüm sorular</a></p></div></div></section>';
  return h+ctaBand('Önce görün, sonra karar verin.');
},
init:function(){}};

/* ---------------- GÜVENLİK ---------------- */
P['guvenlik']={title:'Güvenlik | KulüpGO',
html:function(){
  var h=pageHero({crumb:'Güvenlik',eyebrow:'Güvenlik',title:'Üst düzey güvenlik, her katmanda.',lead:'Yetki kontrolü uygulamaya bırakılmaz. Her kural veritabanında uygulanır: kim hangi veriyi görür, orada belirlenir.',art:'shield'});
  h+='<section class="sec"><div class="wrap"><div class="row c3">'+D.SECURITY.map(function(s){return '<div class="card"><div class="ico">'+I(s.icon,2)+'</div><h4>'+s.t+'</h4><p>'+s.d+'</p></div>';}).join('')+'</div></div></section>';
  h+='<section class="sec dark"><div class="wrap split"><div>'+secHead('Hata payı','Yanlış tuşa mı bastınız? Geri alın.','Silme gibi kritik işlemler önce onay ister. İşlemden sonra 7 saniye boyunca “Geri al” seçeneği çıkar. Kayıtlar yanlışlıkla kaybolmaz.')+'</div>'+
   '<div class="card" style="box-shadow:var(--sh);gap:14px"><span class="tag y" style="align-self:flex-start">Örnek</span><div style="padding:16px 18px;background:var(--box);border-radius:var(--r-in);font-weight:600;color:var(--ink)">Oyuncu silinsin mi?<div style="display:flex;gap:10px;margin-top:12px"><span class="btn sm">Vazgeç</span><span class="btn primary sm">Sil</span></div></div><div style="display:flex;align-items:center;justify-content:space-between;padding:14px 18px;background:var(--g);color:#fff;border-radius:var(--r-in);font-weight:600">Oyuncu silindi<span style="color:var(--lime)">Geri al · 7</span></div></div></div></section>';
  h+='<section class="sec"><div class="wrap">'+secHead('Veli güveni','Ailelere söyleyebileceğiniz üç cümle.')+
   '<div class="row c3">'+[['Çocuğumun bilgisini yalnızca ben görürüm.','Veli yalnızca kendi çocuğunun oyuncu kartını, takvimini, ölçümlerini ve paylaşılan karnelerini görür.'],['Antrenör puanları bana gösterilmiyor.','İdman ve maç puanları ile karne iç notu sporcuya ve veliye hiçbir ekranda gösterilmez.'],['Karne ben izin verince değil, antrenör paylaşınca görünür.','Karne, antrenör “veliyle paylaş” demeden velinin ekranında görünmez.']].map(function(x){return '<div class="card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p></div>';}).join('')+'</div>'+
   '<p class="muted" style="margin-top:28px;font-size:.92rem">Kişisel verilerin korunmasına ilişkin metinler için <a class="link" href="#kvkk">KVKK Aydınlatma Metni</a> ve <a class="link" href="#gizlilik">Gizlilik Politikası</a> sayfalarına bakın.</p></div></section>';
  return h+ctaBand('Güvenle başlayın.');
}};

/* ---------------- KULÜP WEB SİTESİ ---------------- */
P['web-sitesi']={title:'Kulüp web sitesi | KulüpGO',
html:function(){
  var h=pageHero({crumb:'Kulüp web sitesi',eyebrow:'Ek hizmet',title:'Kulübünüzün herkese açık vitrini.',lead:'Panele girdiğiniz fikstür ve sonuçlar kulübünüzün sitesine kendiliğinden yansır. Yeni sayfa açmak, güncellemek, kopyalamak gerekmez.',art:'goal',
   cta:'<div class="hero-cta" style="margin-top:28px"><a class="btn primary" href="#demo">Demo talep edin</a><a class="btn" href="ornek/" target="_blank" rel="noopener">Örnek siteyi görün</a><span class="tag y" style="align-self:center">Pakete +500 TL / ay + KDV</span></div>'});
  h+='<section class="sec"><div class="wrap split"><div>'+secHead('Sitede ne var','Kulübün adı, rengi, logosu ve maçları.')+
   '<ul class="ticks"><li>Kulüp adı, rengi ve logosu</li><li>Fikstür ve sonuçlar</li><li>Kadro</li><li>Oyuncu adı yalnızca veli izin verdiyse görünür</li><li>Adres: <b>kulubun-adi.kulupgo.com</b></li><li class="no">İleride kulübün kendi alan adı da bağlanabilecek</li></ul></div><div>'+MK.clubSite()+'</div></div></section>';
  h+='<section class="sec paper"><div class="wrap">'+secHead('Kurulum','Üç adımda yayında.')+
   '<div class="row c3">'+[['Adresinizi seçin','Kulüp adınızın kısa hâlini yazın. Örneğin kulubun-adi.kulupgo.com.'],['Ad, renk ve logo ekleyin','Siteyi kulübünüzün kimliğine göre ayarlayın.'],['Maç girin, site güncellensin','Panele girdiğiniz fikstür ve skorlar sitede görünür.']].map(function(x,i){return '<div class="card"><span class="bigscore">'+(i+1)+'</span><h3>'+x[0]+'</h3><p>'+x[1]+'</p></div>';}).join('')+'</div></div></section>';
  return h+ctaBand('Kulübünüzün sitesini bir akşamda kurun.');
}};
})();
