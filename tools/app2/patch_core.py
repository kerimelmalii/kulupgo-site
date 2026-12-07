"""Yüklenen 7 Aralık sürümünün çekirdeğini (core.js) canlı KulüpGO'ya uyarlar. Tekrar çalıştırılabilir: core.js (özgün) -> core.out.js"""
import re,sys,os
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D)
s=open(os.path.join(D,'core.js'),encoding='utf-8').read()
miss=[]
def R(a,b,cnt=1):
    global s
    n=s.count(a)
    if n==0: miss.append(a[:100]); return
    if cnt and n!=cnt: print('WARN count',n,'for',a[:80])
    s=s.replace(a,b)
# 1) Kip: canlı (sunucu) veya örnek kulüp (yalnızca bu tarayıcıda)
R("const MODE='satis', DEMO=MODE!=='satis';",
  "const MODE=(()=>{try{if(location.hash==='#ornek')sessionStorage.setItem('kg-demo','1');if(sessionStorage.getItem('kg-demo')==='1')return 'demo'}catch(e){}return (window.KG_CFG&&window.KG_CFG.url&&window.KGClient)?'live':'demo'})(), DEMO=MODE==='demo';")
# 2) Durum: canlı kipte tarayıcıdan veri okunmaz; boş başlangıçta gömülü hesap yok
R("let S; try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}","let S; if(DEMO)try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}")
R("users:[mkUser({email:'baskan@kulupgo.com',name:'Kulüp Başkanı',role:'baskan'},'KulupGo-2026')],","users:[],")
R("function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('Kaydedilemedi: tarayıcı depolama alanı dolu olabilir')}}",
  "function save(){if(!DEMO)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('Kaydedilemedi: tarayıcı depolama alanı dolu olabilir')}}")
# 3) Açılış: canlı kipte oturumu canlı katman açar
R("if(!checkJoinHash()){const su=(S.users||[]).find(u=>u.id===getSession()&&u.active);",
  "if(DEMO&&!checkJoinHash()){const su=(S.users||[]).find(u=>u.id===getSession()&&u.active);")
R("window.addEventListener('hashchange',()=>{if(checkJoinHash())return;",
  "window.addEventListener('hashchange',()=>{if(location.hash==='#ornek'){location.reload();return}if(checkJoinHash())return;")
# 4) Canlı katmanın değiştireceği sabitler
R("const curUser=()=>(S.users||[]).find(u=>u.id===UI.uid)||null;","let curUser=()=>(S.users||[]).find(u=>u.id===UI.uid)||null;")
R("const clubName=()=>(S.club&&S.club.name)||'KulüpGo';","let clubName=()=>(S.club&&S.club.name)||'KulüpGO';")
R("calendar:vCalendar,settings:vSettings,","calendar:vCalendar,settings:vSettings,fees:vFees,")
# 9) Veli ana sayfası: hesabın sahibinin adı
R('<div class="muted">Hoş geldiniz</div><h3 style="margin:0">${esc(p.guardian.name)}</h3><div class="muted" style="font-size:13px">${esc(pName(p))}','<div class="muted">Hoş geldiniz</div><h3 style="margin:0">${esc((curUser()||{}).name||p.guardian.name)}</h3><div class="muted" style="font-size:13px">${esc(pName(p))}')
# 5) Metinler: KulüpGO adı, "Maç kadrosu", test sürümü notları, kurumsal "siz" dili
for a,b in [("'KulüpGo ile kulüp takip':'Kulüp takip uygulaması'","'KulüpGO ile kulüp yönetimi':'Kulüp yönetim uygulaması'"),
            ("KulüpGo ile kulüp takip","KulüpGO ile kulüp yönetimi"),
            ("Bu bilgileri ${esc(u.name.split(' ')[0])} ile paylaş; ilk girişte kendi şifresini belirleyecek. Geçici şifre bir daha gösterilmez, unutulursa <b>Şifre sıfırla</b> ile yenisini verirsin. Sunucuya geçince bu bilgiler davet e-postasıyla kendiliğinden gidecek.",
             "Bu bilgileri ${esc(u.name.split(' ')[0])} ile paylaşın; ilk girişte kendi şifresini belirleyecek. Geçici şifre bir daha gösterilmez; unutulursa <b>Şifre sıfırla</b> ile yenisini verirsiniz."),
            ("Test sürümünde hesaplar bu tarayıcıda tutulduğu için bağlantı başka telefonda çalışmaz; “Burada dene” ile kayıt ekranlarını görebilirsin. Sunucuya geçince bağlantı herkeste çalışacak.",
             "Örnek kulüpte hesaplar yalnızca bu tarayıcıda tutulur; “Burada dene” ile kayıt ekranlarını görebilirsiniz. Gerçek kulübünüzde bağlantı herkesin telefonunda çalışır."),
            ("${tog('push','Telefon bildirimleri','Uygulama kapalıyken de bildirim al (Google Play uygulamasında)')}",""),
            ("<b>Sunucuya geçişte açılacak</b> <span class=\"muted\">· yönetici hesapları için zorunlu olacak</span>","<b>Yakında</b> <span class=\"muted\">· yönetici hesapları için</span>"),
            ("function invMsg(i){return `${clubName()} · KulüpGo\\n${INV_ROLE[i.role]} kaydı için bu bağlantıya tıkla:\\n${APP_URL}${i.code}",
             "function invMsg(i){return `${clubName()} · KulüpGO\\n${INV_ROLE[i.role]} kaydı için lütfen bu bağlantıya tıklayın:\\n${APP_URL}${i.code}"),
            ]:
    R(a,b)
ESAME=[("Esame bekleniyor","Kadro bekleniyor"),("Esame hazır","Kadro hazır"),("Esame gir","Kadroyu gir"),("Esameyi antrenör girecek","Maç kadrosunu antrenör girecek"),
  ("Esameyi gör","Kadroyu gör"),("Esameyi düzenle","Kadroyu düzenle"),("Önce esame, maçtan sonra istatistik","Önce maç kadrosu, maçtan sonra istatistik"),
  ("Esame · antrenör","Maç kadrosu · antrenör"),("Esameyi kaydet ve kapat","Kadroyu kaydet ve kapat"),("Esame henüz girilmedi","Maç kadrosu henüz girilmedi"),
  ("Esameyi maçtan önce antrenör girer.","Maç kadrosunu maçtan önce antrenör girer."),("esame girildi","maç kadrosu girildi"),
  ("Esameyi sadece antrenör girer","Maç kadrosunu yalnızca antrenör girer"),("Esame kaydedildi","Maç kadrosu kaydedildi"),
  ("Esame ve maç bilgileri","Maç kadrosu ve maç bilgileri")]
import siz
rep=[]
s=siz.apply(s,rep)
for a,b in ESAME: s=s.replace(a,b)
s=s.replace('Esame','Maç kadrosu').replace('esame','maç kadrosu')
s=s.replace("'KulüpGo'","'KulüpGO'").replace('KulüpGo ','KulüpGO ').replace('KulüpGo\\n','KulüpGO\\n').replace('KulüpGo·','KulüpGO·').replace(">KulüpGo<",">KulüpGO<")
s=re.sub(r"KulüpGo(?![A-Za-z_])","KulüpGO",s).replace('KulupGo_','KulupGO_')
if rep: print('siz: bulunamayan ifadeler:',*rep,sep='\n   ')
# 6) Emoji yerine çizgi ikonlar
R("const NIC={idman:'🏃',mac:'⚽',iptal:'⚠️',team:'👥',info:'ℹ️',warn:'⏰'};",
  "const KG_SVG={warn:'<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3 2 21h20L12 3z\"/><path d=\"M12 10v5M12 18h.01\"/></svg>',info:'<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v6M12 7.5h.01\"/></svg>',clock:'<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>',bell:'<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/></svg>',cake:'<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 21h16M5 21v-8h14v8M5 16c2 1.5 4 1.5 7 0s5-1.5 7 0M12 13V9M12 6.5c-.8-.8-.8-1.7 0-2.5.8.8.8 1.7 0 2.5z\"/></svg>'};\nconst NIC={idman:IC.training,mac:IC.matches,iptal:KG_SVG.warn,team:IC.teams,info:KG_SVG.info,warn:KG_SVG.clock};")
R("${NIC[n.kind]||'🔔'}","${NIC[n.kind]||KG_SVG.bell}")
R("const ic={idman:'🏃',mac:'⚽',iptal:'⚠️'};","const ic=NIC;")
R("${ic[n.kind]||'🔔'}","${ic[n.kind]||KG_SVG.bell}")
R(":`🎂 ${e.p.first}`;",":`Doğum günü · ${e.p.first}`;")
R('<span class="ic" style="font-size:20px">🎂</span>','<span class="ic kg-ic">${KG_SVG.cake}</span>')
# 7) PDF ve Excel araçları kendi sunucumuzdan, ilk kullanımda yüklenir
R("const PDFMAKE_SRC='https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.11/pdfmake.min.js',PDFVFS_SRC='https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.11/vfs_fonts.min.js';",
  "const PDFMAKE_SRC='/vendor/pdfmake-0.2.11.min.js',PDFVFS_SRC='/vendor/pdfmake-vfs-0.2.11.min.js';")
R("const XLSX_SRC='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';","const XLSX_SRC='/vendor/xlsx-0.18.5.full.min.js';")
# 8) Boş kulüpte grafik ve kart boşlukları
R("const max=niceMax(Math.max(...data.map(d=>Math.max(d.g,d.c)))*1.05);","const max=niceMax(Math.max(...data.map(d=>Math.max(d.g,d.c)))*1.05)||1000;")
R("<span class=\"num\">${tl(v)}</span></div>`).join('')}</div>\n    ${attendanceCard()}","<span class=\"num\">${tl(v)}</span></div>`).join('')||'<div class=\"empty\">Bu ay gider kaydı yok.</div>'}</div>\n    ${attendanceCard()}")
R("<span class=\"num\" style=\"font-weight:700;width:44px;text-align:right\">%${v}</span></div>`}).join('')}</div>`;","<span class=\"num\" style=\"font-weight:700;width:44px;text-align:right\">%${v}</span></div>`}).join('')||'<div class=\"empty\">Henüz takım yok.</div>'}</div>`;")
open(os.path.join(D,'core.out.js'),'w',encoding='utf-8').write(s)
if miss: print('MISSING:',*miss,sep='\n  '); sys.exit(1)
print('ok',len(s))
