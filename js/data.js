/* KulüpGO — içerik verisi. Fiyat ve limitler proje şemasından (v2) alınmıştır. */
window.DATA={
PLANS:[
 {id:'kulupgo',name:'KulüpGO',m:1500,y:15000,team:'Sınırsız',player:'Sınırsız',staff:'Sınırsız',pop:true,tag:'Futbol kulüpleri ve okulları için tek paket',
  feats:['Takım, oyuncu ve personel sayısında sınır yok','Dört rol: yönetici, antrenör, sporcu, veli','Takvim, idman, yoklama ve maç kadrosu','Mali işler: kasa, aidat, maaş, gelir ve gider','Gelişim testleri ve dönemlik karne','Malzeme, stok ve zimmet','Çoklu tesis, dışa aktarma, toplu içe aktarma']}
],
SITE:{m:500,y:5000},
MODULES:[
 {id:'oyuncu',icon:'users',art:'bib',title:'Takımlar ve oyuncular',lead:'Her oyuncunun kartı tek yerde.',
  body:'Takımları aç, oyuncuları tek tek ya da toplu ekle, antrenörleri takımlara ata. Her oyuncuya kulübe özel 4 haneli bir numara verilir (örneğin 0012). Takım takım oyuncu kartlarında sakatlık, ceza ve lisans uyarıları görünür.',
  pts:['Kulübe özel 4 haneli oyuncu numarası','Bilgiler, takım geçmişi, istatistikler, sakatlık takibi ve zimmet sekmeleri','İsimle ya da numarayla arama; sakat, cezalı, lisansı bitiyor filtreleri','Antrenör eklenince davet e-postası gider','Antrenör yalnızca kendi takımlarındaki oyuncuları görür']},
 {id:'idman',icon:'check',art:'cone',title:'İdman, yoklama ve plan',lead:'İdmanı antrenör kurar, yönetici izler.',
  body:'Antrenör haftalık idmanı birden fazla günü seçerek oluşturur, takımın sporcularına bildirim gider. Yoklamada geldi, gelmedi, izinli işaretlenir. İdman sonunda 1–10 performans puanı girilir. Bu puanı yalnızca antrenör ve yönetici görür.',
  pts:['Aynı takıma aynı gün ikinci idman açılamaz','İleri tarihli idmana yoklama girilemez','Dakika, açıklama, ekipman ve odakla bölüm bölüm idman planı','Planı şablon olarak kaydet, sonra uygula','Aylık katılım ve çalışılan konular, dakika dakika']},
 {id:'mac',icon:'ball',art:'flag',title:'Maçlar ve maç kadrosu',lead:'Fikstürden maç sonrası puana, tek akış.',
  body:'Antrenör maçı fikstüre ekler, sporculara bildirim gider. Maç kadrosunu hazırlar: en fazla 11 as ve 10 yedek, maça özel forma numaraları, tek kaleci, tek kaptan. Cezalı oyuncu kadroya yazılamaz. Maç bilgileri yalnızca maç günü girilir.',
  pts:['Gol, asist, rakip golü, oyuncu değişikliği, sarı ve kırmızı kart','Dakika kontrolü; asist yapan, golü atanla aynı olamaz','Kırmızı kart ya da sarı kart limitinde otomatik ceza','Maç bitince dakika, gol, asist ve kart istatistikleri hesaplanır','Rakip notları, maç raporu, fikstür ve puan durumu']},
 {id:'para',icon:'coin',art:'cards',title:'Mali işler',lead:'Kasada ne var, aidat kimde bekliyor?',
  body:'Kasa bakiyesini, aylık gelir ve gideri bir bakışta gör. Aidatı oyuncu bazında ya da toplu öde, oyuncu ve teknik ekip maaşlarını takip et. Bu alan yalnızca yöneticiye açıktır.',
  pts:['Kasa bakiyesi, aylık gelir ve gider','Aidat takibi: oyuncu bazında öde, toplu öde','Maaş takibi: oyuncular ve teknik ekip','Kategorili gelir ve gider, ay filtresi','Silmeden önce onay, sonra 7 saniye “Geri al”']},
 {id:'gelisim',icon:'chart',art:'clip',title:'Gelişim ve karne',lead:'Çocuğun gelişimi sayılarla ve cümlelerle.',
  body:'Yo-Yo IR1, 30 m sürat, dikey sıçrama, T-test, boy ve kilo ölçümlerini kaydet. Sonuçlar grafikte, önceki ölçümle karşılaştırmalı ve değişim oklarıyla görünür. Dönem sonunda teknik, taktik, fiziksel, mental ve takım oyunu için 1–10 puanlı karne hazırla.',
  pts:['Fiziksel testler, önceki ölçümle karşılaştırma','Beş başlıkta karne puanı','Güçlü yönler, gelişim alanları, veliye mesaj','Karne “veliyle paylaş” denmeden veliye görünmez','Kulüp içi not veliye gösterilmez','Sezonlar birbiriyle karşılaştırılabilir']},
 {id:'malzeme',icon:'box',art:'whistle',title:'Malzeme ve stok',lead:'Forma kimde, top kaç tane, kritik seviye ne?',
  body:'Kategorili stoku ve kritik stok uyarılarını takip et. Formayı, eşofmanı, ekipmanı beden bilgisiyle oyuncuya zimmetle, iade alındığında kapat. Her giriş ve çıkış hareketi listelenir.',
  pts:['Kategorili stok ve kritik stok uyarısı','Beden bilgisiyle zimmet ve iade','Giriş ve çıkış hareketleri','Depodaki miktardan fazla çıkış yapılamaz']}
],
ROLES:[
 {id:'yonetici',name:'Yönetici',short:'Kulübün tamamı',desc:'Kulübü yöneten kişi. Takımları, oyuncuları, antrenörleri, mali işleri ve malzemeyi yönetir. İdmanları ve maçları görür ama bunların verisini yalnızca antrenör girer.',
  pts:['Takım, oyuncu ve antrenör yönetimi','Aidat, maaş, gelir ve gider','Malzeme, stok ve zimmet','İdman ve maçları görür, değiştirmez','Ana sayfada bekleyen işler listesi']},
 {id:'antrenor',name:'Antrenör',short:'Atandığı takımlar',desc:'Yalnızca atandığı takımların oyuncularını görür. İdman, yoklama, maç kadrosu, maç olayları, puanlar ve karneler onun elindedir.',
  pts:['İdman oluşturma, yoklama ve 1–10 puan','İdman planı ve hazır şablonlar','Maç kadrosu, maç olayları ve maç sonrası puan','Karne yazma ve veliyle paylaşma','Para ve maaş alanları kapalı']},
 {id:'sporcu',name:'Sporcu',short:'Kendi maç ve gelişimi',desc:'Kendi takvimini, maç gününde kadro durumunu, idman katılımını, ölçümlerini ve paylaşılan karnelerini görür. Antrenörün verdiği puanlar ona gösterilmez.',
  pts:['Takvimde kadro durumu: ilk 11, yedek, cezalı','Son maçlar, fikstür ve puan durumu','İdman katılım özeti ve odak konuları','Ölçümler, paylaşılan karneler, sakatlık takibi','Antrenör puanları ve iç notlar kapalı']},
 {id:'veli',name:'Veli',short:'Yalnızca kendi çocuğu',desc:'Yalnızca kendi çocuğunun oyuncu kartını, takvimini, ölçümlerini ve antrenörün paylaştığı karneleri görür.',
  pts:['Çocuğun oyuncu kartı ve takvimi','Maç gününde kadro durumu','Fiziksel ölçümler ve gelişim grafikleri','Paylaşılan karne ve antrenör mesajı','İdman ve maç puanları ile iç not kapalı']}
],
PERM:[
 ['Oyuncu ve takım bilgisi','Tümü','Atandığı takımlar','Kendisi','Yalnızca kendi çocuğu'],
 ['İdman programı','Görür, değiştirmez','Oluşturur, yoklama girer','Kendi idmanlarını görür','Çocuğunun takvimini görür'],
 ['Antrenör puanları (idman ve maç)','İdman puanını görür','Girer ve görür','x','x'],
 ['Maç kadrosu ve olaylar','Görür, değiştirmez','Kendi takımı için girer','Kadro durumunu görür','Çocuğunun kadro durumunu görür'],
 ['Rakip notları, maç raporu','Görür','Girer','x','x'],
 ['Ölçümler ve karne','Görür','Girer, veliyle paylaşır','Paylaşılanları görür','Paylaşılanları görür'],
 ['Karne iç notu','Görür','Yazar','x','x'],
 ['Aidat, maaş, gelir ve gider','Düzenler','x','x','x'],
 ['Malzeme, stok ve zimmet','Düzenler','x','x','x']
],
SECURITY:[
 {icon:'building',t:'Kulüp izolasyonu',d:'Her kaydın bir kulüp kimliği var. Bir kulübün verisi başka bir kulübün kullanıcısına veritabanı seviyesinde açılmaz.'},
 {icon:'shield',t:'Satır düzeyinde güvenlik',d:'Yetki kontrolü uygulamaya bırakılmaz, doğrudan veritabanında yapılır. Ekranı gizlemek değil, veriye erişimi kapatmak.'},
 {icon:'users',t:'Rol ve takım bazlı erişim',d:'Antrenör yalnızca atandığı takımları, sporcu yalnızca kendini, veli yalnızca kendi çocuğunu görür.'},
 {icon:'lock',t:'Puanlar ve iç notlar gizli',d:'İdman ve maç puanları ile karne iç notu sporcuya ve veliye hiçbir ekranda gösterilmez. Maaş ve aidat yalnızca yöneticiye açıktır.'},
 {icon:'check',t:'Onay ve geri al',d:'Silme gibi kritik işlemler onay ister. İşlemden sonra 7 saniye boyunca “Geri al” seçeneği çıkar.'},
 {icon:'mail',t:'Davetle antrenör',d:'Antrenör eklendiğinde ona davet e-postası gider ve yalnızca atandığı takımları görür.'}
],
FAQ:[
 {g:'Genel',q:'KulüpGO kimler için?',a:'Futbol kulüpleri, futbol okulları ve alt yapı çalıştıran dernekler için. Oyuncu kaydından idmana, maçtan aidata kadar günlük işleri tek yerde toplar.'},
 {g:'Genel',q:'Kimler giriş yapabilir?',a:'Dört rol var: yönetici, antrenör, sporcu ve veli. Giriş e-posta ve şifreyle yapılır, her rolün ekranı kendi işine göre değişir.'},
 {g:'Genel',q:'Kulübe kişileri nasıl eklerim?',a:'Yönetici takımları açar, oyuncuları tek tek ya da toplu ekler. Antrenör eklendiğinde ona davet e-postası gider ve atandığı takımları görür.'},
 {g:'Genel',q:'Oyuncu numarası nedir?',a:'Her oyuncuya kulübe özel 4 haneli bir numara verilir (örneğin 0012). Oyuncuyu isimle ya da bu numarayla arayabilirsin.'},
 {g:'Genel',q:'Telefonda çalışır mı?',a:'Evet. Tek uygulama hem web hem mobilde çalışır. Geniş tablolar telefonda kart görünümüne döner, telefonun geri tuşu önce açık pencereyi, sonra formu, sonra ekranı kapatır.'},
 {g:'Genel',q:'Yanlışlıkla bir şeyi silersem?',a:'Silme gibi kritik işlemler önce onay ister. İşlemden sonra 7 saniye boyunca “Geri al” seçeneği çıkar.'},
 {g:'Fiyat',q:'Deneme süresi var mı?',a:'Evet. Yeni kulüpler 30 gün ücretsiz deneme ile başlar.'},
 {g:'Fiyat',q:'Yıllık ödemede indirim var mı?',a:'Yıllık ödemede 2 ay bedava: aylık 1.500 TL yerine yıllık 15.000 TL.'},
 {g:'Fiyat',q:'Takım ve oyuncu sınırı var mı?',a:'Hayır. Tek pakette takım, oyuncu ve personel sayısı sınırsızdır. Tüm özellikler pakete dahildir.'},
 {g:'Fiyat',q:'Bir hesapla kaç kulüp açabilirim?',a:'Bir hesap en fazla 3 kulüp açabilir.'},
 {g:'Fiyat',q:'Aboneliğimi iptal edersem verilerim ne olur?',a:'Kulüp salt okunur hale gelir. Verin silinmez, ama yeni kayıt girilemez.'},
 {g:'Güvenlik',q:'Veli başka çocukların bilgisini görebilir mi?',a:'Hayır. Veli yalnızca kendi çocuğunun oyuncu kartını, takvimini, ölçümlerini ve paylaşılan karnelerini görür. Bu kural uygulamada değil, veritabanında uygulanır.'},
 {g:'Güvenlik',q:'Sporcu ve veli antrenör puanlarını görür mü?',a:'Hayır. İdman ve maç sonrası puanlar ile karne iç notu sporcuya ve veliye hiçbir yerde gösterilmez. İdman puanını yalnızca antrenör ve yönetici görür.'},
 {g:'Güvenlik',q:'Karneyi veli ne zaman görür?',a:'Antrenör “veliyle paylaş” dediğinde. O zamana kadar karne velinin ekranında görünmez.'},
 {g:'Güvenlik',q:'Kulüp web sitesinde oyuncu adı görünüyor mu?',a:'Yalnızca velisi izin verdiyse görünür.'},
 {g:'Web sitesi',q:'Kulüp web sitesi ücretli mi?',a:'Evet, ek hizmettir: aylık 500 TL, yıllık 5.000 TL. Paketin üstüne eklenir. Site, kulübün adresinde (örneğin altinsehirsk.kulupgo.com) yayınlanır. İleride kulübün kendi alan adı da bağlanabilecek.'},
 {g:'Web sitesi',q:'Sitede neler gösterilir?',a:'Kulüp adı, rengi ve logosu, fikstür ve sonuçlar, kadro. Panele girdiğin fikstür ve skorlar siteye otomatik yansır.'}
],
POSTS:[
 {slug:'aidat-takibi',cat:'Yönetim',art:'cards',date:'12 Kasım 2026',min:4,title:'Aidat takibi: ayın 5’inde elinde defter olmasın',
  sum:'Kim ödedi, kim unuttu, kim iki ay biriktirdi? Aidatı düzene sokmak için beş basit kural.',
  body:[
   {p:['Aidat, küçük kulüplerin en çok zaman yediği iş. Çoğu kulüpte hâlâ bir defter, bir WhatsApp grubu ve bir de hafızası iyi biri var. Sorun şu: o kişi tatile çıktığında bütün düzen duruyor.']},
   {h:'1. Tek bir liste, tek bir sahip',p:['Aidat bilgisi yalnızca bir yerde tutulmalı. İki liste olduğu anda biri eskir. Listeyi kimin güncellediği de belli olmalı.']},
   {h:'2. Ay ay görün',p:['“Kim borçlu?” sorusu ancak ay bazlı bir tabloyla cevaplanır. Oyuncuyu satıra, ayı sütuna koy. Boş hücreler zaten konuşur.']},
   {h:'3. Toplu işle',p:['Her ay tek tek tıklamak yerine aidatı oyuncu bazında ya da toplu öde. KulüpGO’da ikisi de var, silme gibi işlemlerde ise önce onay istenir.']},
   {h:'4. Bekleyenleri her sabah gör',p:['Ana sayfadaki “Bekleyen işler” listesinde ödenmemiş aidatlar ve maaşlar hazır durur. Hatırlatmayı sahada değil, masada yaparsın.']},
   {h:'5. Ay sonunda net rakamı bil',p:['Gelir, gider ve net. Üç sayı. Elektrik, saha bakımı, hakem ve lisans giderlerini aynı yerde tutarsan ay sonunda ne kadar yeri olduğunu hesaplamak için tablo çizmen gerekmez.']},
   {call:'Aidat ve gider kayıtları yalnızca yöneticiye açıktır. Antrenörler, sporcular ve veliler bu alanı görmez.'}
  ]},
 {slug:'yoklama',cat:'Antrenörler',art:'cone',date:'5 Kasım 2026',min:3,title:'İdman yoklaması iki dakikada nasıl alınır',
  sum:'Kâğıt liste, çağırma, sayma… Yoklamayı idmanın içinden çıkarmanın yolları.',
  body:[
   {p:['İdmanın ilk beş dakikası yoklamayla geçiyorsa, haftada saatler kaybediliyor demektir. Üstelik kâğıt liste idman sonunda kaybolur, ay sonunda kimse neyi nereye yazdığını hatırlamaz.']},
   {h:'Üç seçenek yeter',p:['Her oyuncu için yalnızca üç durum işaretle: geldi, gelmedi, izinli. “İzinli” seçeneği, devamsızlık istatistiğini haksız yere bozmamak için önemli.']},
   {h:'Isınma sırasında işaretle',p:['Oyuncular ısınırken listeye bak. Çağırmak yerine işaretle. Listede zaten takımın oyuncuları olduğu için kimseyi aramak gerekmez.']},
   {h:'Puanı sonra gir',p:['İdman sonunda 1–10 arası performans puanı ve kısa not yeterli. Bu puanları yalnızca antrenör ve yönetici görür; sporcu ve veli görmez.']},
   {h:'Devamsızlık konuşulabilir olsun',p:['Ay sonunda “kim kaç idmana geldi” sorusunun cevabı hazır olunca veli görüşmeleri çok daha somut geçer.']}
  ]},
 {slug:'gelisim-karnesi',cat:'Gelişim',art:'clip',date:'28 Ekim 2026',min:5,title:'Veliye karne verirken yazılacak beş cümle',
  sum:'Puan tek başına yetmez. İyi bir karne, çocuğa ve aileye ne yapacaklarını söyler.',
  body:[
   {p:['Karne, velinin kulübü değerlendirdiği an. Çocuğa 7 yazmak kolay. Asıl iş, o 7’nin ne anlama geldiğini ve bir sonraki dönemde ne değişeceğini yazmak.']},
   {h:'Beş başlık, beş puan',p:['Teknik, taktik, fiziksel, mental ve takım oyunu. Her biri için 1–10 arası puan ver. Başlık sayısını artırmak karneyi iyi yapmaz, okunmaz hale getirir.']},
   {h:'Cümleler',ul:['Bu dönem en çok geliştiği alan.','Şu an en güçlü olduğu yön.','Önümüzdeki dönem birlikte çalışılacak tek konu.','Evde veya takımla yapılabilecek küçük bir öneri.','Çocuğa doğrudan, cesaretlendirici bir kapanış.']},
   {h:'İç notu ayır',p:['Antrenörün kulüp içi gözlemi, veliyle paylaşılan metinden farklı olmalı. KulüpGO’da karnenin iç notu ayrı tutulur ve veli göremez.']},
   {h:'Paylaşmak antrenörün elinde',p:['Karne, antrenör “veliyle paylaş” demeden velinin ekranında görünmez. Böylece yazım bitmeden yarım bir karne ailelere ulaşmaz.']}
  ]},
 {slug:'cocuk-verisi',cat:'Güvenlik',art:'shield',date:'20 Ekim 2026',min:5,title:'Çocuk verisi tutan kulüp neleri düşünmeli?',
  sum:'Fotoğraf, kimlik, sağlık, iletişim… Kulüplerin veri sorumluluğuna dair genel bir çerçeve.',
  body:[
   {call:'Bu yazı genel bilgi içindir, hukuki danışmanlık değildir. Kulübün özel durumu için bir avukata danışılmalıdır.'},
   {p:['Futbol kulüpleri, farkında olmadan çok miktarda çocuk verisi tutar: ad soyad, doğum tarihi, fotoğraf, veli telefonu, sakatlık notu, boy ve kilo. Bu verilerin sorumluluğu kulüptedir.']},
   {h:'Ne topladığını bil',p:['İlk adım, hangi veriyi neden tuttuğunu listelemek. Gerekmeyen veriyi toplamamak en güvenli yöntemdir.']},
   {h:'Kim ne görüyor?',p:['Her antrenörün her takımın bilgisine erişmesi gerekmez. Yetkiyi rolle sınırla: antrenör kendi takımını, veli kendi çocuğunu görsün.']},
   {h:'Fotoğraf ve paylaşım',p:['Çocuk fotoğraflarının kulüp sitesinde veya sosyal medyada paylaşılması için velinin izni gerekir. KulüpGO’da oyuncu adı kulüp sitesinde yalnızca veli izin verdiyse görünür.']},
   {h:'Kayıt tut',p:['Önemli verilerin kim tarafından, ne zaman değiştirildiğini görebilmek, bir sorun çıktığında en büyük avantajdır.']},
   {h:'Aydınlatma ve onay',p:['Kişisel verilerin işlenmesi konusunda velileri bilgilendirmen ve gerekli durumlarda onay alman gerekir. Metinleri hazırlarken bir hukukçudan destek almak doğru olur.']}
  ]},
 {slug:'mac-kadrosu-kontrol',cat:'Maç günü',art:'flag',date:'14 Ekim 2026',min:4,title:'Maç günü kadro listesi için kontrol listesi',
  sum:'Son dakikada fark edilen eksik lisans, tekrar eden forma numarası ve kaptan karışıklığı için beş kontrol.',
  body:[
   {p:['Maç kadrosu, maçın kâğıt tarafı. Hata olduğunda sahaya hakem ve rakip önünde çıkıyor, düzeltmesi ise dakikalar alıyor. Kontrolü maç gününe bırakma.']},
   {h:'Maçtan önce',ul:['Kadrodaki her oyuncunun lisans bitiş tarihine bak.','İlk 11 ve yedek sayısını doğrula.','Forma numaralarının tekrar etmediğinden emin ol.','Kaleciyi ve kaptanı işaretle. Kadroda bir kaptan ve bir kaleci olmalı.','Forma rengini ve iç saha veya deplasman bilgisini gir.']},
   {h:'Sistem sana ne kazandırır',p:['KulüpGO’da maç kadrosu 11 as ve en fazla 10 yedekten oluşur. Her oyuncuya o maça özel forma numarası verilir ve tek kaleci, tek kaptan kuralı otomatik denetlenir ve cezalı oyuncu kadroya yazılamaz. Maç kadrosunu yalnızca o takımın antrenörü yazabilir.']},
   {h:'Maçtan sonra',p:['Olayları gir: gol, asist, oyuncu değişikliği, sarı ve kırmızı kart. Maçı bitirdiğinde her oyuncunun dakikası, golü, asisti ve kartları bu olaylardan hesaplanır.']}
  ]},
 {slug:'malzeme-zimmet',cat:'Malzeme',art:'bib',date:'7 Ekim 2026',min:3,title:'Forma ve malzeme zimmeti: kayıp nasıl azalır?',
  sum:'Beden bilgisi, teslim tarihi ve iade kaydı ile malzeme kaybını azaltmanın basit yolu.',
  body:[
   {p:['Her sezon sonunda aynı konuşma yapılır: “Kırk forma verdik, otuz iki döndü.” Kayıp malzeme, kulübün sessiz giderlerinden biridir.']},
   {h:'Zimmet bir kayıttır',p:['Kime, ne zaman, hangi beden, hangi ürün. Dört bilgi yeter. Teslim anında kaydedilen zimmet, iade günü tartışmayı bitirir.']},
   {h:'Kritik seviyeyi belirle',p:['Her ürün için bir alt sınır koy. Stok o seviyenin altına düşünce bir uyarı çıksın ki sezonun ortasında topsuz kalma.']},
   {h:'Hareketleri sakla',p:['Giriş ve çıkış kayıtları, stok sayımı sırasında “eksik nereye gitti?” sorusunun cevabıdır.']},
   {h:'Fazla çıkış yapma',p:['KulüpGO’da depodaki miktardan fazla çıkış yapılamaz. Böylece stok eksiye düşmez, sayım sırasında şaşırmazsın.']}
  ]}
],
LEGAL:{
 gizlilik:{t:'Gizlilik Politikası',intro:'Bu metin taslaktır. Yayına almadan önce şirket bilgileri doldurulmalı ve bir hukukçu tarafından gözden geçirilmelidir.',
  s:[['Biz kimiz','[ŞİRKET UNVANI], [ADRES], [VERGİ DAİRESİ / NO] bilgileriyle faaliyet gösteren KulüpGO hizmetinin sahibidir.'],
   ['Hangi verileri topluyoruz','Hesap oluştururken ad, e-posta ve kulüp bilgilerini; kulüp kullanımı sırasında kulübün girdiği oyuncu, antrenör, veli, idman, maç ve ödeme kayıtlarını işleriz.'],
   ['Kulüp verisi kimin','Kulübün girdiği oyuncu ve veli verileri bakımından kulüp veri sorumlusudur. KulüpGO bu verileri kulübün talimatıyla işleyen taraftır.'],
   ['Güvenlik','Verilere rol ve takım bazlı erişim ile kulüp izolasyonu uygulanır. Ayrıntılar için Güvenlik sayfasına bakın.'],
   ['Saklama ve silme','[SAKLAMA SÜRELERİ BURAYA YAZILACAK]. Abonelik iptalinde kulüp salt okunur hale gelir ve veri silinmez.'],
   ['İletişim','[E-POSTA ADRESİ]']]},
 kvkk:{t:'KVKK Aydınlatma Metni',intro:'Bu metin taslaktır. 6698 sayılı Kanun kapsamındaki yükümlülükler için bir hukukçudan destek alınmalıdır.',
  s:[['Veri sorumlusu','[ŞİRKET UNVANI / ADRES / İLETİŞİM]'],
   ['İşlenen veriler','Kimlik, iletişim, ödeme, görsel ve kulüp faaliyetine ilişkin veriler. Çocuklara ait veriler veli veya kulüp yetkilisi aracılığıyla işlenir.'],
   ['İşleme amaçları','Hizmetin sunulması, abonelik ve ödeme süreçlerinin yürütülmesi, güvenliğin sağlanması, yasal yükümlülüklerin yerine getirilmesi.'],
   ['Hukuki sebepler','[HUKUKİ SEBEPLER HUKUKÇU TARAFINDAN BELİRLENECEK]'],
   ['Aktarım','[VERİ AKTARIMI VE ALTYAPI SAĞLAYICILARI YAZILACAK]'],
   ['Haklarınız','Kanunun 11. maddesi kapsamındaki haklarınızı [E-POSTA ADRESİ] üzerinden kullanabilirsiniz.']]},
 'mesafeli-satis':{t:'Mesafeli Satış Sözleşmesi',intro:'Bu metin taslaktır. Ödeme altyapısının onayı için gerekli olan sözleşme metni hukukçu tarafından hazırlanmalıdır.',
  s:[['Taraflar','Satıcı: [ŞİRKET UNVANI / ADRES / VERGİ NO]. Alıcı: abonelik kaydını oluşturan kulüp yetkilisi.'],
   ['Hizmet','KulüpGO kulüp yönetim yazılımı aboneliği. Tek paket ve kulüp web sitesi ek hizmeti.'],
   ['Bedel ve ödeme','Paket ve ek hizmet bedelleri Fiyatlar sayfasında gösterilir. Abonelik aylık veya yıllık olarak ödenir. Yıllık ödemede 2 ay bedava uygulanır.'],
   ['Deneme','Yeni kulüpler 30 günlük deneme ile başlar.'],
   ['Cayma ve iptal','[CAYMA HAKKI VE İPTAL KOŞULLARI HUKUKÇU TARAFINDAN YAZILACAK]'],
   ['Uyuşmazlık','[YETKİLİ MAHKEME / TÜKETİCİ HAKEM HEYETİ BİLGİSİ]']]},
 iade:{t:'İptal ve İade Koşulları',intro:'Bu metin taslaktır. Koşullar yayından önce netleştirilmelidir.',
  s:[['İptal','Aboneliğini istediğin zaman iptal edebilirsin. İptal edilen abonelikte kulüp salt okunur hale gelir. Veri silinmez, yeni kayıt girilemez.'],
   ['İade','[İADE KOŞULLARI BURAYA YAZILACAK]'],
   ['Abonelik durumu','Abonelik durumu ödeme sonrasında sunucu tarafında güncellenir. Web sitesi ek hizmetinin eklenmesi ve kaldırılması [KOŞULLAR BURAYA YAZILACAK].'],
   ['İletişim','[E-POSTA ADRESİ]']]}
}
};
