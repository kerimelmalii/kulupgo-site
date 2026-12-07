/* KulüpGO — içerik verisi. Fiyat ve limitler proje şemasından (v2) alınmıştır. */
window.DATA={
PLANS:[
 {id:'kulupgo',name:'KulüpGO',m:1500,team:'Sınırsız',player:'Sınırsız',staff:'Sınırsız',pop:true,tag:'Futbol kulüpleri ve okulları için tek paket',
  feats:['Takım, oyuncu ve personel sayısında sınır yok','Dört rol: yönetici, antrenör, sporcu, veli','Takvim, idman, yoklama ve maç kadrosu','Mali işler: kasa, aidat, maaş, gelir ve gider','Gelişim testleri ve dönemlik karne','Malzeme, stok ve zimmet','Çoklu tesis, dışa aktarma, toplu içe aktarma']}
],
SITE:{m:500},
MODULES:[
 {id:'oyuncu',icon:'users',art:'bib',title:'Takımlar ve oyuncular',lead:'Her oyuncunun kartı tek yerde.',
  body:'Takımları açın, oyuncuları tek tek ya da toplu ekleyin, antrenörleri takımlara atayın. Her oyuncuya kulübe özel 4 haneli bir numara verilir (örneğin 0012). Takım takım oyuncu kartlarında sakatlık, ceza ve lisans uyarıları görünür.',
  pts:['Kulübe özel 4 haneli oyuncu numarası','Bilgiler, takım geçmişi, istatistikler, sakatlık takibi ve zimmet sekmeleri','İsimle ya da numarayla arama; sakat, cezalı, lisansı bitiyor filtreleri','Antrenör, sporcu ve veli kulübün davet bağlantısıyla katılır','Antrenör yalnızca kendi takımlarındaki oyuncuları görür']},
 {id:'idman',icon:'check',art:'cone',title:'İdman, yoklama ve plan',lead:'İdmanı antrenör kurar, yönetici izler.',
  body:'Antrenör haftalık idmanı birden fazla günü seçerek oluşturur, takımın sporcularına bildirim gider. Yoklamada geldi, gelmedi, izinli işaretlenir. İdman sonunda 1–10 performans puanı girilir. Bu puanı yalnızca antrenör ve yönetici görür.',
  pts:['Aynı takıma aynı gün ikinci idman açılamaz','İleri tarihli idmana yoklama girilemez','Dakika, açıklama, ekipman ve odakla bölüm bölüm idman planı','Planı şablon olarak kaydedip sonra uygulama','Aylık katılım ve çalışılan konular, dakika dakika']},
 {id:'mac',icon:'ball',art:'flag',title:'Maçlar ve maç kadrosu',lead:'Fikstürden maç sonrası puana, tek akış.',
  body:'Antrenör maçı fikstüre ekler, sporculara bildirim gider. Maç kadrosunu hazırlar: en fazla 11 as ve 10 yedek, maça özel forma numaraları, tek kaleci, tek kaptan. Cezalı oyuncu kadroya yazılamaz. Maç bilgileri yalnızca maç günü girilir.',
  pts:['Gol, asist, rakip golü, oyuncu değişikliği, sarı ve kırmızı kart','Dakika kontrolü; asist yapan, golü atanla aynı olamaz','Kırmızı kart ya da sarı kart limitinde otomatik ceza','Maç bitince dakika, gol, asist ve kart istatistikleri hesaplanır','Rakip notları, maç raporu, fikstür ve puan durumu']},
 {id:'para',icon:'coin',art:'cards',title:'Mali işler',lead:'Kasada ne var, aidat kimde bekliyor?',
  body:'Kasa bakiyesini, aylık gelir ve gideri bir bakışta görün. Aidatı oyuncu bazında ya da toplu ödeyin, oyuncu ve teknik ekip maaşlarını takip edin. Bu alan yalnızca yetkili yöneticilere açıktır.',
  pts:['Kasa bakiyesi, aylık gelir ve gider','Aidat takibi: oyuncu bazında öde, toplu öde','Maaş takibi: oyuncular ve teknik ekip','Kategorili gelir ve gider, ay filtresi','Silmeden önce onay, sonra 7 saniye “Geri al”']},
 {id:'gelisim',icon:'chart',art:'clip',title:'Gelişim ve karne',lead:'Çocuğun gelişimi sayılarla ve cümlelerle.',
  body:'Yo-Yo IR1, 30 m sürat, dikey sıçrama, T-test, boy ve kilo ölçümlerini kaydedin. Sonuçlar grafikte, önceki ölçümle karşılaştırmalı ve değişim oklarıyla görünür. Dönem sonunda teknik, taktik, fiziksel, mental ve takım oyunu için 1–10 puanlı karne hazırlayın.',
  pts:['Fiziksel testler, önceki ölçümle karşılaştırma','Beş başlıkta karne puanı','Güçlü yönler, gelişim alanları, veliye mesaj','Karne “veliyle paylaş” denmeden veliye görünmez','Kulüp içi not veliye gösterilmez','Sezonlar birbiriyle karşılaştırılabilir']},
 {id:'malzeme',icon:'box',art:'whistle',title:'Malzeme ve stok',lead:'Forma kimde, top kaç tane, kritik seviye ne?',
  body:'Kategorili stoku ve kritik stok uyarılarını takip edin. Formayı, eşofmanı, ekipmanı beden bilgisiyle oyuncuya zimmetleyin, iade alındığında kapatın. Her giriş ve çıkış hareketi listelenir.',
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
 {icon:'mail',t:'Davetle ve onayla katılım',d:'Hesaplar yalnızca doğrulanmış kulüplere açılır. Antrenör, yönetici, sporcu ve veli kulübün davet bağlantısıyla katılır; veli çocuğunu doğum tarihiyle doğrular, diğer kayıtları başkan onaylar.'}
],
FAQ:[
 {g:'Genel',q:'KulüpGO kimler için?',a:'Futbol kulüpleri, futbol okulları ve alt yapı çalıştıran dernekler için. Oyuncu kaydından idmana, maçtan aidata kadar günlük işleri tek yerde toplar.'},
 {g:'Genel',q:'Kimler giriş yapabilir?',a:'Dört rol var: yönetici, antrenör, sporcu ve veli. Giriş e-posta adresi veya kullanıcı adı ve şifreyle yapılır; her rolün ekranı kendi işine göre değişir. E-postası olmayan küçük sporcular kullanıcı adıyla giriş yapar.'},
 {g:'Genel',q:'Kulübe kişileri nasıl eklerim?',a:'Takımları açıp oyuncuları tek tek ya da toplu eklersiniz. Antrenör, yönetici, sporcu ve veliler için Kulüp sayfasından role özel davet bağlantıları oluşturup paylaşırsınız. Bağlantıyla kaydolan veli, çocuğunu doğum tarihiyle doğrulayınca hemen girer; antrenör, yönetici ve sporcu kayıtları sizin onayınızla açılır.'},
 {g:'Genel',q:'Oyuncu numarası nedir?',a:'Her oyuncuya kulübe özel 4 haneli bir numara verilir (örneğin 0012). Oyuncuyu isimle ya da bu numarayla arayabilirsiniz.'},
 {g:'Genel',q:'Telefonda çalışır mı?',a:'Evet. Tek uygulama hem web hem mobilde çalışır. Geniş tablolar telefonda kart görünümüne döner, telefonun geri tuşu önce açık pencereyi, sonra formu, sonra ekranı kapatır.'},
 {g:'Genel',q:'Yanlışlıkla bir şeyi silersem?',a:'Silme gibi kritik işlemler önce onay ister. İşlemden sonra 7 saniye boyunca “Geri al” seçeneği çıkar.'},
 {g:'Fiyat',q:'Deneme süresi var mı?',a:'Evet. Demo talebinizden sonra kulübünüzü telefonla arayarak doğrularız. Doğrulama tamamlanınca başkan hesabınız açılır ve 30 günlük ücretsiz kullanım süreniz başlar.'},
 {g:'Fiyat',q:'Ödeme nasıl yapılır?',a:'Abonelik aylık ve peşin ödenir. KulüpGO tek paket: ayda 1.500 TL + KDV. Web sitesi ek hizmeti ayda 500 TL + KDV. Deneme bitince uygulamadan abonelik talebi gönderirsiniz; fatura ve ödeme bilgisini e-postayla iletiriz. Otomatik tahsilat yapılmaz.'},
 {g:'Fiyat',q:'Takım ve oyuncu sınırı var mı?',a:'Hayır. Tek pakette takım, oyuncu ve personel sayısı sınırsızdır. Tüm özellikler pakete dahildir.'},
 {g:'Fiyat',q:'Deneme bitince ne olur?',a:'Otomatik ücret alınmaz. Kulüp hesabınız salt okunur olur: verilerinizi görür ve indirebilirsiniz. Aboneliği başlattığınızda kaldığınız yerden devam edersiniz.'},
 {g:'Fiyat',q:'Aboneliğimi iptal edersem verilerim ne olur?',a:'Kulüp salt okunur hâle gelir; verilerinizi görebilir ve indirebilirsiniz, yeni kayıt girilemez. 180 gün içinde abonelik yeniden başlatılmazsa, e-postayla haber verdikten 30 gün sonra veriler kalıcı olarak silinebilir.'},
 {g:'Güvenlik',q:'Veli başka çocukların bilgisini görebilir mi?',a:'Hayır. Veli yalnızca kendi çocuğunun oyuncu kartını, takvimini, ölçümlerini ve paylaşılan karnelerini görür. Bu kural uygulamada değil, veritabanında uygulanır.'},
 {g:'Güvenlik',q:'Sporcu ve veli antrenör puanlarını görür mü?',a:'Antrenörün oyunculara yazdığı notlar, rakip analizi, maç raporu ve karnenin iç notu sporcuya ve veliye hiçbir yerde gösterilmez. Sporcu kendi puanlarını görür; veli puanları görmez. Bu bilgiler sporcu ve veli hesaplarına hiç gönderilmez.'},
 {g:'Güvenlik',q:'Karneyi veli ne zaman görür?',a:'Antrenör “veliyle paylaş” dediğinde. O zamana kadar karne velinin ekranında görünmez.'},
 {g:'Güvenlik',q:'Kulüp web sitesinde oyuncu adı görünüyor mu?',a:'Yalnızca velisi izin verdiyse görünür.'},
 {g:'Web sitesi',q:'Kulüp web sitesi ücretli mi?',a:'Evet, ek hizmettir: ayda 500 TL + KDV. Paketin üstüne eklenir. Site, kulübün adresinde (örneğin altinsehirsk.kulupgo.com) yayınlanır. İleride kulübün kendi alan adı da bağlanabilecek.'},
 {g:'Web sitesi',q:'Sitede neler gösterilir?',a:'Kulüp adı, rengi ve logosu, fikstür ve sonuçlar, kadro. Panele girdiğiniz fikstür ve skorlar siteye otomatik yansır.'}
],
POSTS:[
 {slug:'aidat-takibi',cat:'Yönetim',art:'cards',date:'12 Kasım 2026',min:4,title:'Aidat takibi: ayın 5’inde elinde defter olmasın',
  sum:'Kim ödedi, kim unuttu, kim iki ay biriktirdi? Aidatı düzene sokmak için beş basit kural.',
  body:[
   {p:['Aidat, küçük kulüplerin en çok zaman yediği iş. Çoğu kulüpte hâlâ bir defter, bir WhatsApp grubu ve bir de hafızası iyi biri var. Sorun şu: o kişi tatile çıktığında bütün düzen duruyor.']},
   {h:'1. Tek bir liste, tek bir sahip',p:['Aidat bilgisi yalnızca bir yerde tutulmalı. İki liste olduğu anda biri eskir. Listeyi kimin güncellediği de belli olmalı.']},
   {h:'2. Ay ay görün',p:['“Kim borçlu?” sorusu ancak ay bazlı bir tabloyla cevaplanır. Oyuncuyu satıra, ayı sütuna koyun. Boş hücreler zaten konuşur.']},
   {h:'3. Toplu işleyin',p:['Her ay tek tek tıklamak yerine aidatı oyuncu bazında ya da toplu ödeyin. KulüpGO’da ikisi de var; silme gibi işlemlerde ise önce onay istenir.']},
   {h:'4. Bekleyenleri her sabah görün',p:['Ana sayfadaki “Bekleyen işler” listesinde ödenmemiş aidatlar ve maaşlar hazır durur. Hatırlatmayı sahada değil, masada yaparsınız.']},
   {h:'5. Ay sonunda net rakamı bilin',p:['Gelir, gider ve net. Üç sayı. Elektrik, saha bakımı, hakem ve lisans giderlerini aynı yerde tutarsanız ay sonunda durumu görmek için tablo çizmeniz gerekmez.']},
   {call:'Aidat ve gider kayıtları yalnızca yetkili yöneticilere açıktır. Antrenörler, sporcular ve veliler bu alanı görmez.'}
  ]},
 {slug:'yoklama',cat:'Antrenörler',art:'cone',date:'5 Kasım 2026',min:3,title:'İdman yoklaması iki dakikada nasıl alınır',
  sum:'Kâğıt liste, çağırma, sayma… Yoklamayı idmanın içinden çıkarmanın yolları.',
  body:[
   {p:['İdmanın ilk beş dakikası yoklamayla geçiyorsa, haftada saatler kaybediliyor demektir. Üstelik kâğıt liste idman sonunda kaybolur, ay sonunda kimse neyi nereye yazdığını hatırlamaz.']},
   {h:'Üç seçenek yeter',p:['Her oyuncu için yalnızca üç durum işaretleyin: geldi, gelmedi, izinli. “İzinli” seçeneği, devamsızlık istatistiğini haksız yere bozmamak için önemli.']},
   {h:'Isınma sırasında işaretleyin',p:['Oyuncular ısınırken listeye bakın. Çağırmak yerine işaretleyin. Listede zaten takımın oyuncuları olduğu için kimseyi aramak gerekmez.']},
   {h:'Puanı sonra girin',p:['İdman sonunda 1–10 arası performans puanı ve kısa not yeterli. Bu puanları yalnızca antrenör ve yönetici görür; sporcu ve veli görmez.']},
   {h:'Devamsızlık konuşulabilir olsun',p:['Ay sonunda “kim kaç idmana geldi” sorusunun cevabı hazır olunca veli görüşmeleri çok daha somut geçer.']}
  ]},
 {slug:'gelisim-karnesi',cat:'Gelişim',art:'clip',date:'28 Ekim 2026',min:5,title:'Veliye karne verirken yazılacak beş cümle',
  sum:'Puan tek başına yetmez. İyi bir karne, çocuğa ve aileye ne yapacaklarını söyler.',
  body:[
   {p:['Karne, velinin kulübü değerlendirdiği an. Çocuğa 7 yazmak kolay. Asıl iş, o 7’nin ne anlama geldiğini ve bir sonraki dönemde ne değişeceğini yazmak.']},
   {h:'Beş başlık, beş puan',p:['Teknik, taktik, fiziksel, mental ve takım oyunu. Her biri için 1–10 arası puan verin. Başlık sayısını artırmak karneyi iyi yapmaz, okunmaz hale getirir.']},
   {h:'Cümleler',ul:['Bu dönem en çok geliştiği alan.','Şu an en güçlü olduğu yön.','Önümüzdeki dönem birlikte çalışılacak tek konu.','Evde veya takımla yapılabilecek küçük bir öneri.','Çocuğa doğrudan, cesaretlendirici bir kapanış.']},
   {h:'İç notu ayırın',p:['Antrenörün kulüp içi gözlemi, veliyle paylaşılan metinden farklı olmalı. KulüpGO’da karnenin iç notu ayrı tutulur ve veli göremez.']},
   {h:'Paylaşmak antrenörün elinde',p:['Karne, antrenör “veliyle paylaş” demeden velinin ekranında görünmez. Böylece yazım bitmeden yarım bir karne ailelere ulaşmaz.']}
  ]},
 {slug:'cocuk-verisi',cat:'Güvenlik',art:'shield',date:'20 Ekim 2026',min:5,title:'Çocuk verisi tutan kulüp neleri düşünmeli?',
  sum:'Fotoğraf, kimlik, sağlık, iletişim… Kulüplerin veri sorumluluğuna dair genel bir çerçeve.',
  body:[
   {call:'Bu yazı genel bilgi içindir, hukuki danışmanlık değildir. Kulübün özel durumu için bir avukata danışılmalıdır.'},
   {p:['Futbol kulüpleri, farkında olmadan çok miktarda çocuk verisi tutar: ad soyad, doğum tarihi, fotoğraf, veli telefonu, sakatlık notu, boy ve kilo. Bu verilerin sorumluluğu kulüptedir.']},
   {h:'Ne topladığınızı bilin',p:['İlk adım, hangi veriyi neden tuttuğunuzu listelemek. Gerekmeyen veriyi toplamamak en güvenli yöntemdir.']},
   {h:'Kim ne görüyor?',p:['Her antrenörün her takımın bilgisine erişmesi gerekmez. Yetkiyi rolle sınırlayın: antrenör kendi takımını, veli kendi çocuğunu görsün.']},
   {h:'Fotoğraf ve paylaşım',p:['Çocuk fotoğraflarının kulüp sitesinde veya sosyal medyada paylaşılması için velinin izni gerekir. KulüpGO’da oyuncu adı kulüp sitesinde yalnızca veli izin verdiyse görünür.']},
   {h:'Kayıt tutun',p:['Önemli verilerin kim tarafından, ne zaman değiştirildiğini görebilmek, bir sorun çıktığında en büyük avantajdır.']},
   {h:'Aydınlatma ve onay',p:['Kişisel verilerin işlenmesi konusunda velileri bilgilendirmeniz ve gerekli durumlarda onay almanız gerekir. Metinleri hazırlarken bir hukukçudan destek almak doğru olur.']}
  ]},
 {slug:'mac-kadrosu-kontrol',cat:'Maç günü',art:'flag',date:'14 Ekim 2026',min:4,title:'Maç günü kadro listesi için kontrol listesi',
  sum:'Son dakikada fark edilen eksik lisans, tekrar eden forma numarası ve kaptan karışıklığı için beş kontrol.',
  body:[
   {p:['Maç kadrosu, maçın kâğıt tarafı. Hata olduğunda sahaya hakem ve rakip önünde çıkıyor, düzeltmesi ise dakikalar alıyor. Kontrolü maç gününe bırakmayın.']},
   {h:'Maçtan önce',ul:['Kadrodaki her oyuncunun lisans bitiş tarihine bakın.','İlk 11 ve yedek sayısını doğrulayın.','Forma numaralarının tekrar etmediğinden emin olun.','Kaleciyi ve kaptanı işaretleyin. Kadroda bir kaptan ve bir kaleci olmalı.','Forma rengini ve iç saha veya deplasman bilgisini girin.']},
   {h:'Sistem size ne kazandırır',p:['KulüpGO’da maç kadrosu 11 as ve en fazla 10 yedekten oluşur. Her oyuncuya o maça özel forma numarası verilir ve tek kaleci, tek kaptan kuralı otomatik denetlenir ve cezalı oyuncu kadroya yazılamaz. Maç kadrosunu yalnızca o takımın antrenörü yazabilir.']},
   {h:'Maçtan sonra',p:['Olayları girin: gol, asist, oyuncu değişikliği, sarı ve kırmızı kart. Maçı bitirdiğinizde her oyuncunun dakikası, golü, asisti ve kartları bu olaylardan hesaplanır.']}
  ]},
 {slug:'malzeme-zimmet',cat:'Malzeme',art:'bib',date:'7 Ekim 2026',min:3,title:'Forma ve malzeme zimmeti: kayıp nasıl azalır?',
  sum:'Beden bilgisi, teslim tarihi ve iade kaydı ile malzeme kaybını azaltmanın basit yolu.',
  body:[
   {p:['Her sezon sonunda aynı konuşma yapılır: “Kırk forma verdik, otuz iki döndü.” Kayıp malzeme, kulübün sessiz giderlerinden biridir.']},
   {h:'Zimmet bir kayıttır',p:['Kime, ne zaman, hangi beden, hangi ürün. Dört bilgi yeter. Teslim anında kaydedilen zimmet, iade günü tartışmayı bitirir.']},
   {h:'Kritik seviyeyi belirleyin',p:['Her ürün için bir alt sınır koyun. Stok o seviyenin altına düşünce bir uyarı çıksın ki sezonun ortasında topsuz kalmayın.']},
   {h:'Hareketleri saklayın',p:['Giriş ve çıkış kayıtları, stok sayımı sırasında “eksik nereye gitti?” sorusunun cevabıdır.']},
   {h:'Fazla çıkış yapmayın',p:['KulüpGO’da depodaki miktardan fazla çıkış yapılamaz. Böylece stok eksiye düşmez, sayım sırasında şaşırmazsınız.']}
  ]}
]
};
