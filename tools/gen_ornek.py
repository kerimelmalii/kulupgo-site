# -*- coding: utf-8 -*-
"""Örnek kulüp web sitesi (Altınşehir SK) üretici. Çalıştır: python3 tools/gen_ornek.py
Tüm içerik kurgusaldır; kulüp sitesi hizmetinin nasıl görüneceğini göstermek içindir."""
import random, os, html
OUT=os.path.join(os.path.dirname(__file__),'..','ornek')
INK='#0F3D2E'; LM='#D9B24C'
LN='stroke="#0F3D2E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"'
def dot(x,y,r=9,n=None):
    s=f'<circle cx="{x}" cy="{y}" r="{r}" fill="{LM}" stroke="{INK}" stroke-width="3"/>'
    if n is not None: s+=f'<text x="{x}" y="{y+4.5}" text-anchor="middle" font-family="Manrope,Arial" font-weight="800" font-size="12" fill="{INK}">{n}</text>'
    return s
def cross(x,y): return f'<path d="M{x-6} {y-6}l12 12M{x+6} {y-6}l-12 12" {LN} opacity=".55"/>'
FR={
'center':lambda:f'<path d="M120 14v132" {LN}/><circle cx="120" cy="80" r="40" {LN}/><circle cx="120" cy="80" r="3.5" fill="{INK}"/>'+dot(160,80)+f'<path d="M24 14h192M24 146h192" {LN} opacity=".35"/>',
'box':lambda:f'<path d="M30 14v132M30 14h180v132H30" {LN} opacity=".35"/><path d="M30 38h72v84H30zM30 62h28v36H30z" {LN}/><path d="M102 56a30 30 0 0 1 0 48" {LN}/><circle cx="82" cy="80" r="3.5" fill="{INK}"/>'+dot(140,58,9,9)+f'<path d="M148 62Q190 80 176 108" {LN} stroke-dasharray="7 7"/>'+cross(176,108),
'goal':lambda:f'<path d="M60 128V44h120v84" {LN}/><path d="M84 44v84M108 44v84M132 44v84M156 44v84M60 68h120M60 92h120" {LN} opacity=".28"/><path d="M30 128h180" {LN}/>'+dot(120,112),
'corner':lambda:f'<path d="M30 20h180M30 20v120" {LN} opacity=".35"/><path d="M30 44a24 24 0 0 0 24-24" {LN}/>'+dot(44,32,7)+f'<path d="M56 34Q130 -4 176 66" {LN} stroke-dasharray="7 7"/>'+dot(176,72,9,9)+cross(150,98)+cross(196,100),
'run':lambda:f'<path d="M24 24h192M24 136h192" {LN} opacity=".35"/><path d="M40 120Q90 120 120 70T196 40" {LN} stroke-dasharray="7 7"/><path d="M186 34l12 4-6 11" {LN}/>'+dot(40,120,9,7)+cross(112,52)+cross(142,96),
'drill':lambda:f'<path d="M24 120h192" {LN} opacity=".35"/>'+''.join(f'<path d="M{48+i*36} 118l8-18 8 18z" fill="{LM}" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>' for i in range(5))+f'<path d="M30 70Q56 40 84 70T156 70T214 70" {LN} stroke-dasharray="7 7"/>'+dot(30,70),
'formation':lambda:f'<path d="M20 14h200v132H20zM20 80h200" {LN} opacity=".3"/>'+''.join(dot(x,y,10,i+1) for i,(x,y) in enumerate([(120,128),(40,104),(96,104),(144,104),(200,104),(64,70),(120,70),(176,70),(40,34),(120,26),(200,34)])),
'board':lambda:f'<path d="M14 10h212v140H14zM120 10v140" {LN} opacity=".35"/><circle cx="120" cy="80" r="26" {LN} opacity=".5"/>'+dot(54,80,9,1)+dot(84,48,9,4)+dot(84,112,9,5)+dot(120,80,9,8)+dot(160,52,9,7)+dot(160,108,9,11)+dot(190,80,9,9)+f'<path d="M96 80Q118 40 148 52" {LN} stroke-dasharray="6 6"/><path d="M172 80h18" {LN}/>'+cross(204,52)+cross(204,108),
}
def art(k,cls='il',label=''):
    aria=f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return f'<svg class="{cls}" viewBox="0 0 240 160" {aria}>{FR[k]()}</svg>'
def badge(sz=40):
    return f'<svg class="badge" width="{sz}" height="{sz}" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4l24 8v18c0 15-10 25-24 30C18 55 8 45 8 30V12z" fill="{INK}"/><path d="M32 10l18 6v14c0 11-7 19-18 24-11-5-18-13-18-24V16z" fill="none" stroke="{LM}" stroke-width="2.5"/><text x="32" y="40" text-anchor="middle" font-family="Manrope,Arial" font-weight="800" font-size="22" fill="#fff">A</text></svg>'
# ---------------- veri ----------------
CLUB='Altınşehir SK'
TEAMS=[('U9','Minikler','8–9 yaş','Selim A.','Pazartesi · Çarşamba 16:30','24','Minikler Festivali'),
       ('U11','Yıldızlar','10–11 yaş','Hakan T.','Salı · Perşembe 17:00','26','İl Alt Yapı Ligi'),
       ('U13','Gençler','12–13 yaş','Murat S.','Salı · Perşembe 18:00','28','İl Alt Yapı Ligi'),
       ('U14','Gelişim','13–14 yaş','Cem D.','Pazartesi · Çarşamba · Cuma 18:30','30','U14 Ligi'),
       ('U16','Ümitler','15–16 yaş','Orhan B.','Pazartesi · Çarşamba · Cuma 19:30','27','U16 Ligi'),
       ('U18','Gençlik','17–18 yaş','Barış E.','Salı · Perşembe · Cuma 20:00','25','Elit Gençlik Ligi')]
OPP=['Yıldızspor','Çınar Gençlik','Deniz FK','Kartal Okulu','Bozkır SK','Ülkü Spor','Altınşehir SK']
# U14 lig: 8 takım, 5 hafta
league=['Altınşehir SK','Yıldızspor','Çınar Gençlik','Deniz FK','Kartal Okulu','Bozkır SK','Ülkü Spor','Mavi Liman']
rnd=random.Random(14)
fixed={('Altınşehir SK','Yıldızspor'):(3,1),('Çınar Gençlik','Altınşehir SK'):(1,1),('Altınşehir SK','Deniz FK'):(2,0),('Kartal Okulu','Altınşehir SK'):(0,2),('Altınşehir SK','Bozkır SK'):(4,2)}
def rounds(teams):
    t=teams[:]; n=len(t); out=[]
    for r in range(5):
        pairs=[(t[i],t[n-1-i]) if (i+r)%2==0 else (t[n-1-i],t[i]) for i in range(n//2)]
        out.append(pairs); t=[t[0]]+[t[-1]]+t[1:-1]
    return out
order=['Altınşehir SK','Yıldızspor','Çınar Gençlik','Deniz FK','Kartal Okulu','Bozkır SK','Ülkü Spor','Mavi Liman']
res=[]  # (hafta,ev,dep,gev,gdep)
# Altınşehir'in 5 maçı sabit, diğerleri rastgele; rakipleri sırayla
alt_opps=[('Altınşehir SK','Yıldızspor'),('Çınar Gençlik','Altınşehir SK'),('Altınşehir SK','Deniz FK'),('Kartal Okulu','Altınşehir SK'),('Altınşehir SK','Bozkır SK')]
others=[t for t in order if t!='Altınşehir SK']
for w in range(5):
    ev,dep=alt_opps[w]; res.append((w+1,ev,dep)+fixed[(ev,dep)])
    rest=[t for t in others if t not in (ev,dep)]
    rnd.shuffle(rest)
    for i in range(0,len(rest)-1,2):
        res.append((w+1,rest[i],rest[i+1],rnd.randint(0,4),rnd.randint(0,3)))
tab={t:[0,0,0,0,0,0] for t in order}  # O G B M AG YG
for w,a,b,x,y in res:
    for t,gf,ga in ((a,x,y),(b,y,x)):
        r=tab[t]; r[0]+=1; r[4]+=gf; r[5]+=ga
        if gf>ga: r[1]+=1
        elif gf==ga: r[2]+=1
        else: r[3]+=1
table=sorted(order,key=lambda t:(-(tab[t][1]*3+tab[t][2]),-(tab[t][4]-tab[t][5]),-tab[t][4]))
# fikstür: geçmiş altınşehir maçları (tarih) + gelecek
dates=['10 Kas','17 Kas','24 Kas','28 Kas','1 Ara']
past=[]
for i,(w,a,b,x,y) in enumerate([r for r in res if 'Altınşehir SK' in r[1:3]]):
    past.append(('U14',dates[i],'11:00' if i%2==0 else '12:30',a,b,x,y))
# diğer takımlar sonuç
past+= [('U16','1 Ara','13:30','Altınşehir SK','Deniz FK',2,2),('U18','30 Kas','15:00','Bozkır SK','Altınşehir SK',1,3),('U13','29 Kas','10:30','Altınşehir SK','Kartal Okulu',5,1),('U11','29 Kas','12:00','Çınar Gençlik','Altınşehir SK',2,4)]
future=[('U14','Cum, 5 Ara','11:00','Altınşehir SK','Ülkü Spor','Altınşehir Sahası'),('U16','Cmt, 6 Ara','13:00','Mavi Liman','Altınşehir SK','Liman Stadı'),('U18','Paz, 7 Ara','15:00','Altınşehir SK','Çınar Gençlik','Altınşehir Sahası'),('U13','Cmt, 12 Ara','10:30','Yıldızspor','Altınşehir SK','Yıldız Tesisleri'),('U14','Cmt, 12 Ara','12:00','Altınşehir SK','Mavi Liman','Altınşehir Sahası'),('U11','Paz, 13 Ara','11:00','Altınşehir SK','Deniz FK','Altınşehir Sahası')]
NEWS=[('Duyuru','2 Ara 2026','Kış dönemi idman saatleri açıklandı','Aralık ayı itibarıyla U14 ve üstü takımların idman saatleri güncellendi. Güncel program takımlar sayfasında.','run'),
      ('Maç','1 Ara 2026','U14 evinde Bozkır SK’yı 4–2 geçti','Altınşehir U14, haftanın açılışında attığı üç golle farkı erken buldu. Kaptan maçın oyuncusu seçildi.','center'),
      ('Kulüp','27 Kas 2026','Kayıtlar yeni dönem için açıldı','Minikler ve Yıldızlar kategorilerinde sınırlı sayıda kontenjan var. Deneme idmanı için iletişim sayfasından bize ulaşın.','drill'),
      ('Etkinlik','20 Kas 2026','Aile günü: veliler sahaya iniyor','Cumartesi günü babalar ve anneler çocuklarıyla küçük alan maçında buluşuyor.','corner')]
GAL=[('Maçlar','U14 – Yıldızspor','center'),('İdman','Isınma çalışması','run'),('Turnuva','Minikler festivali','corner'),('Etkinlik','Aile günü','formation'),('Maçlar','Kaleci çalışması','goal'),('İdman','Küçük alan','drill'),('Maçlar','Korner organizasyonu','box'),('Etkinlik','Kupa töreni','board'),('Turnuva','Final günü','center'),('İdman','Taktik tahtası','board'),('Maçlar','Penaltı atışı','box'),('Etkinlik','Yeni dönem tanıtımı','formation')]
# ---------------- şablon ----------------
NAV=[('index','Ana sayfa'),('hakkimizda','Hakkımızda'),('takimlar','Takımlar'),('maclar','Maçlar'),('galeri','Galeri'),('haberler','Haberler'),('iletisim','İletişim')]
CSP="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'"
def e(s): return html.escape(s)
def page(key,title,desc,body):
    nav=''.join(f'<a href="{"./" if k=="index" else k+".html"}"{" aria-current=\"page\"" if k==key else ""}>{t}</a>' for k,t in NAV)
    return f'''<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="{CSP}"><meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="robots" content="noindex"><meta name="theme-color" content="#0F3D2E">
<title>{e(title)} | {CLUB}</title><meta name="description" content="{e(desc)}">
<link rel="icon" href="../favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="site.css"></head>
<body>
<div class="demo-bar"><span><b>Örnek site</b> · Altınşehir SK kurgusal bir örnektir, içerik ve sonuçlar gerçek değildir.</span><a href="../index.html#web-sitesi">KulüpGO web sitesi hizmeti →</a></div>
<header class="hdr"><div class="wrap hdr-in"><a class="brand" href="./">{badge(38)}<span>Altınşehir <b>SK</b></span></a>
<button class="burger" type="button" aria-label="Menüyü aç" aria-expanded="false"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
<nav class="nav" aria-label="Ana menü">{nav}<a class="btn sm primary nav-cta" href="iletisim.html#kayit">Kayıt ol</a></nav></div></header>
<main id="main">{body}</main>
<footer class="ftr"><div class="wrap"><div class="ftr-top"><div><a class="brand" href="./">{badge(38)}<span>Altınşehir <b>SK</b></span></a><p>2009’dan beri mahallenin sahasında. Çocuklar için futbol, ailelere güven.</p></div>
<div><h4>Sayfalar</h4>{''.join(f'<a href="{"./" if k=="index" else k+".html"}">{t}</a>' for k,t in NAV)}</div>
<div><h4>İletişim</h4><p>[Sokak adı No: 12]<br>[Altınşehir / İl]<br>[0 (5xx) xxx xx xx]<br>[info@altinsehirsk.example]</p></div></div>
<div class="ftr-bot"><span>© 2026 {CLUB}. Örnek içerik.</span><a href="../index.html#web-sitesi">Bu site KulüpGO ile hazırlanmıştır</a></div></div></footer>
<script src="site.js" defer></script></body></html>'''
def head(crumb,eyebrow,title,lead,art_k):
    return f'<section class="page-hero"><div class="wrap"><div><div class="crumbs"><a href="./">Ana sayfa</a> / {crumb}</div><span class="eyebrow">{eyebrow}</span><h1>{title}</h1><p class="lead">{lead}</p></div><div class="art">{art(art_k)}</div></div></section>'
def sec(eyebrow,title,lead='',cls=''):
    return f'<div class="sec-head"><span class="eyebrow">{eyebrow}</span><h2>{title}</h2>{f"<p class=lead>{lead}</p>" if lead else ""}</div>'
def score(m):
    t,d,h,a,b,x,y=m
    win='Altınşehir SK'; 
    mine=x if a==win else y; opp=y if a==win else x
    r='G' if mine>opp else 'B' if mine==opp else 'M'
    cls={'G':'ok','B':'late','M':'bad'}[r]
    return f'<article class="match" data-team="{t}"><span class="pill {cls}">{ {"G":"GALİBİYET","B":"BERABERLİK","M":"MAĞLUBİYET"}[r] }</span><div class="m-team {"me" if a==win else ""}">{a}</div><div class="m-score">{x} – {y}</div><div class="m-team r {"me" if b==win else ""}">{b}</div><div class="m-meta">{t} · {d} · {h}</div></article>'
def fut(m):
    t,d,h,a,b,v=m
    return f'<article class="match" data-team="{t}"><span class="pill">{t}</span><div class="m-team {"me" if a==CLUB else ""}">{a}</div><div class="m-score soft">{h}</div><div class="m-team r {"me" if b==CLUB else ""}">{b}</div><div class="m-meta">{d} · {v}</div></article>'
def newscard(n,big=False):
    c,d,t,s,k=n
    return f'<article class="news"><div class="news-art">{art(k)}</div><div class="news-b"><div class="meta"><span class="tag">{c}</span><time>{d}</time></div><h3>{t}</h3><p>{s}</p></div></article>'
def teamcard(t):
    k,nm,age,coach,days,cnt,lg=t
    return f'<article class="team"><div class="team-top"><b>{k}</b><span>{nm}</span></div><dl><div><dt>Yaş grubu</dt><dd>{age}</dd></div><div><dt>Antrenör</dt><dd>{coach}</dd></div><div><dt>İdman</dt><dd>{days}</dd></div><div><dt>Lig</dt><dd>{lg}</dd></div></dl><div class="team-foot"><span>{cnt} sporcu</span><a class="link" href="maclar.html#{k}">Maçları gör</a></div></article>'
def standings():
    rows=''
    for i,t in enumerate(table):
        r=tab[t]; pts=r[1]*3+r[2]
        rows+=f'<tr class="{"me" if t==CLUB else ""}"><td>{i+1}</td><td><b>{t}</b></td><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}:{r[5]}</td><td><b>{pts}</b></td></tr>'
    return f'<div class="scroll"><table class="tbl"><thead><tr><th>#</th><th>Takım</th><th>O</th><th>G</th><th>B</th><th>M</th><th>A:Y</th><th>P</th></tr></thead><tbody>{rows}</tbody></table></div>'
def write(name,content):
    os.makedirs(OUT,exist_ok=True)
    open(os.path.join(OUT,name+'.html'),'w',encoding='utf-8').write(content)
# ---------------- sayfalar ----------------
nextm=future[0]
home=f'''<section class="hero"><div class="hero-bg" aria-hidden="true"><svg viewBox="0 0 680 458" preserveAspectRatio="xMidYMin meet"><g fill="none" stroke="#0F3D2E" stroke-width="1.6"><rect x="25" y="25" width="630" height="408" rx="6"/><path d="M340 25v408"/><circle cx="340" cy="229" r="55"/><rect x="25" y="108" width="99" height="242"/><rect x="25" y="174" width="33" height="110"/><rect x="556" y="108" width="99" height="242"/><rect x="622" y="174" width="33" height="110"/></g><circle cx="340" cy="229" r="3.5" fill="#0F3D2E"/></svg></div>
<div class="wrap"><span class="kicker">Altınşehir Spor Kulübü · 2009’dan beri</span><h1>Mahallenin sahası, <span class="hl">çocukların</span> geleceği.</h1><p class="lead">Altı yaş grubunda 160’tan fazla sporcu, tek bir aile. Futbolu sevdiren, karakteri güçlendiren bir alt yapı.</p>
<div class="hero-cta"><a class="btn primary lg" href="iletisim.html#kayit">Deneme idmanına gel</a><a class="btn lg" href="takimlar.html">Takımlarımız</a></div>
<div class="next"><span class="pill">SIRADAKİ MAÇ · {nextm[0]}</span><div class="next-row"><b>{nextm[3]}</b><span class="vs">–</span><b>{nextm[4]}</b></div><div class="soft">{nextm[1]} · {nextm[2]} · {nextm[5]}</div></div></div></section>
<section class="sec"><div class="wrap">{sec('Kulüp','Rakamlarla Altınşehir.')}<div class="stats"><div><b>2009</b><span>kuruluş yılı</span></div><div><b>160+</b><span>aktif sporcu</span></div><div><b>6</b><span>yaş grubu</span></div><div><b>12</b><span>lisanslı antrenör ve yardımcısı</span></div></div></div></section>
<section class="sec paper"><div class="wrap">{sec('Sonuçlar','Son maçlar.','Altınşehir’in son haftalardaki sonuçları.')}<div class="matches">{''.join(score(m) for m in past[:4])}</div><p class="more"><a class="link" href="maclar.html">Fikstür ve puan durumu</a></p></div></section>
<section class="sec"><div class="wrap">{sec('Takımlar','Her yaşa bir takım.')}<div class="teams">{''.join(teamcard(t) for t in TEAMS[:3])}</div><p class="more"><a class="link" href="takimlar.html">Tüm takımlar</a></p></div></section>
<section class="sec paper"><div class="wrap">{sec('Haberler','Kulüpten haberler.')}<div class="newsgrid">{''.join(newscard(n) for n in NEWS[:3])}</div><p class="more"><a class="link" href="haberler.html">Tüm haberler</a></p></div></section>
<section class="sec" id="kayit"><div class="wrap split"><div>{sec('Kayıt','Kulübe katılmak üç adım.')}<ol class="steps"><li><b>Deneme idmanına gel.</b><span>Yaş grubuna uygun takımın idmanına bir kez ücretsiz katıl.</span></li><li><b>Kaydını tamamla.</b><span>Sağlık raporu ve veli bilgileriyle kaydın yapılır.</span></li><li><b>Takıma başla.</b><span>Forma ve malzemen teslim edilir, ilk idmanında sahadasın.</span></li></ol></div><div class="card cta"><h3>Deneme idmanı için bize ulaş</h3><p>Kontenjanlar yaş grubuna göre değişir. Önce arayıp yer olup olmadığını öğrenebilirsin.</p><a class="btn primary" href="iletisim.html">İletişim bilgileri</a></div></div></section>
<section class="sec paper"><div class="wrap">{sec('Destekçiler','Bizi destekleyenler.','Örnek sponsor alanı.')}<div class="spons">{''.join(f'<div>[Sponsor {i}]</div>' for i in range(1,5))}</div></div></section>'''
write('index',page('index','Ana sayfa','Altınşehir Spor Kulübü alt yapı futbol okulu.',home))
about=head('Hakkımızda','Hakkımızda','Bir mahalle kulübünden aileye.','Altınşehir SK, 2009’da mahalle sahasında kurulan bir alt yapı kulübü. Kurulduğu günden beri amacımız aynı: çocuklar futbolu sevsin, sahada ve hayatta kendine güvensin.','board')+f'''
<section class="sec"><div class="wrap split"><div>{sec('Hikâye','Kuruluşumuzdan bugüne.')}<p class="lead">Önce tek bir takım, bir tebeşir çizgisi ve bir avuç çocuk. Bugün altı yaş grubunda 160’tan fazla sporcu, her hafta onlarca idman ve maç.</p><p class="lead" style="margin-top:14px">Kulüp tarihimizi ve fotoğraflarımızı bu alana ekliyoruz. Bu metin örnek içeriktir.</p></div>
<div class="timeline"><div><h4>2009 · Kuruluş</h4><p>İlk takım, tek yaş grubu.</p></div><div><h4>2014 · Alt yapı</h4><p>Yaş gruplarına göre ayrı takımlar.</p></div><div><h4>2019 · Yeni saha</h4><p>Kendi tesisimizde idmanlar.</p></div><div><h4>2026 · Bugün</h4><p>Altı yaş grubu, 160+ sporcu.</p></div></div></div></section>
<section class="sec paper"><div class="wrap">{sec('Değerlerimiz','Dört söz veriyoruz.')}<div class="vals">{''.join(f'<div class="card"><h3>{t}</h3><p>{d}</p></div>' for t,d in [('Her çocuk oynar','Maç dakikaları yetenekle değil, katılımla paylaşılır.'),('Karakter önce','Kazanmak güzel, saygı ve disiplin ondan önce gelir.'),('Ailelerle şeffaf','Antrenör notları ve gelişim bilgileri ailelerle düzenli paylaşılır.'),('Güvenli saha','Lisanslı antrenör, sağlık kontrolü ve güvenli ekipman.')])}</div></div></section>
<section class="sec"><div class="wrap">{sec('Kadro','Yönetim ve teknik ekip.','Kurgusal isimlerdir.')}<div class="people">{''.join(f'<div class="person"><span class="av">{n[0]}</span><b>{n}</b><span>{r}</span></div>' for n,r in [('Kemal Yıldız','Kulüp başkanı'),('Ayşe Demir','Genel sekreter'),('Cem Doğan','Teknik direktör'),('Selin Arslan','Sporcu sağlığı sorumlusu')])}</div></div></section>
<section class="sec paper"><div class="wrap split"><div>{sec('Tesis','Altınşehir Sahası.')}<ul class="ticks"><li>Suni çim ana saha, ışıklandırma</li><li>İki küçük alan sahası</li><li>Soyunma odaları ve malzeme deposu</li><li>Veliler için kapalı bekleme alanı</li></ul></div><div class="board">{art('board')}</div></div></section>'''
write('hakkimizda',page('hakkimizda','Hakkımızda','Altınşehir SK kulüp tarihi, değerleri ve ekibi.',about))
tm=head('Takımlar','Takımlarımız','Her yaşa bir takım.','Altı yaş grubunda, yaşa uygun idman programı ve lisanslı antrenörlerle çalışıyoruz.','formation')+f'''<section class="sec"><div class="wrap"><div class="teams">{''.join(teamcard(t) for t in TEAMS)}</div></div></section>
<section class="sec paper"><div class="wrap split"><div>{sec('Kadro','U14 kadrosu.','Kadroda yalnızca velisi izin veren oyuncuların adı görünür.')}<table class="tbl"><thead><tr><th>No</th><th>Mevki</th><th>Oyuncu</th><th></th></tr></thead><tbody><tr><td><b>1</b></td><td>Kaleci</td><td>Mert B.</td><td><span class="pill late">KALECİ</span></td></tr><tr><td><b>4</b></td><td>Stoper</td><td>Emre K.</td><td></td></tr><tr><td><b>8</b></td><td>Orta saha</td><td>Ali Y.</td><td><span class="pill ok">KAPTAN</span></td></tr><tr><td><b>9</b></td><td>Forvet</td><td>Can E.</td><td></td></tr><tr><td><b>10</b></td><td>Orta saha</td><td>Oyuncu</td><td><span class="soft">İzin yok</span></td></tr></tbody></table></div><div class="card cta"><h3>Hangi takım çocuğuma uygun?</h3><p>Yaşına göre takımı birlikte belirleyelim. Deneme idmanı ücretsiz.</p><a class="btn primary" href="iletisim.html#kayit">Deneme idmanı iste</a></div></div></section>'''
write('takimlar',page('takimlar','Takımlar','Altınşehir SK takımları ve idman programı.',tm))
opts=''.join(f'<button type="button" data-f="{k}">{k}</button>' for k in ['U9','U11','U13','U14','U16','U18'])
mc=head('Maçlar','Maçlar','Fikstür, sonuçlar ve puan durumu.','Altınşehir’in yaklaşan maçları, son sonuçları ve U14 ligi puan durumu.','center')+f'''<section class="sec"><div class="wrap"><div class="filters" role="group" aria-label="Takım filtresi"><button type="button" data-f="all" aria-pressed="true">Tümü</button>{opts}</div>
<h2 class="h-sm">Yaklaşan maçlar</h2><div class="matches" id="fut">{''.join(fut(m) for m in future)}</div>
<h2 class="h-sm" style="margin-top:48px">Sonuçlar</h2><div class="matches" id="past">{''.join(score(m) for m in past)}</div></div></section>
<section class="sec paper"><div class="wrap split" style="align-items:start"><div>{sec('Lig','U14 puan durumu.','5 hafta sonunda.')}</div>{standings()}</div></section>'''
write('maclar',page('maclar','Maçlar','Altınşehir SK fikstür, sonuçlar ve puan durumu.',mc))
cats=['Tümü']+sorted(set(g[0] for g in GAL))
gl=head('Galeri','Galeri','Sahadan kareler.','Maç, idman, turnuva ve etkinliklerden fotoğraflar. Kulüp kendi fotoğraflarını panelden yükler.','run')+f'''<section class="sec"><div class="wrap"><div class="filters" role="group" aria-label="Albüm filtresi">{''.join(f'<button type="button" data-g="{c}" aria-pressed="{"true" if c=="Tümü" else "false"}">{c}</button>' for c in cats)}</div>
<div class="gallery" id="gallery">{''.join(f'<button type="button" class="g-item" data-c="{c}" data-cap="{e(t)}" aria-label="{e(t)} fotoğrafını büyüt"><span class="g-art">{art(k)}</span><span class="g-cap"><small>{c}</small>{t}</span></button>' for c,t,k in GAL)}</div>
<p class="soft" style="margin-top:20px;font-size:.9rem">Bu örnekte fotoğraf yerine çizimler kullanılıyor. Gerçek sitede kulübün kendi fotoğrafları görünür.</p></div></section>
<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Fotoğraf"><button class="lb-x" type="button" aria-label="Kapat">×</button><button class="lb-p" type="button" aria-label="Önceki">‹</button><div class="lb-box"><div class="lb-art" id="lb-art"></div><p id="lb-cap"></p></div><button class="lb-n" type="button" aria-label="Sonraki">›</button></div>'''
write('galeri',page('galeri','Galeri','Altınşehir SK fotoğraf galerisi.',gl))
hb=head('Haberler','Haberler','Kulüpten haberler.','Duyurular, maç özetleri ve etkinlikler.','corner')+f'<section class="sec"><div class="wrap"><div class="newsgrid two">{"".join(newscard(n) for n in NEWS)}</div></div></section>'
write('haberler',page('haberler','Haberler','Altınşehir SK haberler ve duyurular.',hb))
ct=head('İletişim','İletişim','Bize ulaş.','Deneme idmanı, kayıt ve diğer sorular için aşağıdaki bilgilerle bize yazabilir ya da arayabilirsin.','goal')+f'''<section class="sec"><div class="wrap split" style="align-items:start"><div>{sec('Bilgiler','Kulüp ofisi.')}<ul class="contact"><li><b>Adres</b><span>[Sokak adı No: 12], [Altınşehir / İl]</span></li><li><b>Telefon</b><span>[0 (5xx) xxx xx xx]</span></li><li><b>E-posta</b><span>[info@altinsehirsk.example]</span></li><li><b>Ofis saatleri</b><span>Hafta içi 17:00 – 21:00</span></li></ul><p class="soft" style="font-size:.9rem;margin-top:14px">Köşeli parantezli alanlar örnek yer tutucudur.</p></div>
<div>{sec('Saatler','İdman programı.')}<table class="tbl"><thead><tr><th>Takım</th><th>Günler</th></tr></thead><tbody>{''.join(f'<tr><td><b>{t[0]}</b> {t[1]}</td><td>{t[4]}</td></tr>' for t in TEAMS)}</tbody></table></div></div></section>
<section class="sec paper" id="kayit"><div class="wrap split"><div>{sec('Kayıt','Deneme idmanı ücretsiz.')}<ul class="ticks"><li>Yaşına uygun takımın idmanına katıl</li><li>Kayıt için sağlık raporu ve veli bilgileri gerekir</li><li>Kontenjan için önce bizi arayın</li></ul></div><div class="card cta"><h3>Kayıt formu</h3><p>Bu örnek sitede form çalışmaz. Gerçek sitede form başvuruları kulüp yöneticisinin paneline düşer.</p><span class="btn primary" aria-disabled="true">Başvuru gönder</span></div></div></section>'''
write('iletisim',page('iletisim','İletişim','Altınşehir SK iletişim, adres ve idman saatleri.',ct))
print('ok',len(table),table[:3])
