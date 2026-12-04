"""E-posta üst görselleri: saha çizgisi çizimleri (PNG, 2x). Çıktı: img/eposta/*.png"""
import os
from playwright.sync_api import sync_playwright
OUT=os.path.join(os.path.dirname(__file__),'..','..','img','eposta')
N='#101D34';L='#C5F438';C='#F6F2E7'
LN=f'stroke="{N}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"'
def dot(x,y,r=11,n=None,fill=L):
    s=f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{N}" stroke-width="3"/>'
    if n is not None:s+=f'<text x="{x}" y="{y+5}" text-anchor="middle" font-family="Manrope,Arial" font-weight="800" font-size="13" fill="{N}">{n}</text>'
    return s
def cross(x,y):return f'<path d="M{x-7} {y-7}l14 14M{x+7} {y-7}l-14 14" {LN} opacity=".45"/>'
pitch=f'<path d="M40 24h480v152H40z" {LN} opacity=".22"/><path d="M280 24v152" {LN} opacity=".22"/>'
S={
# hesap doğrulama: orta saha, top başlama noktasında, ileri koşu
'dogrula':pitch+f'<circle cx="280" cy="100" r="44" {LN}/><circle cx="280" cy="100" r="4" fill="{N}"/>'+dot(280,100,13)+f'<path d="M296 92Q360 40 430 70" {LN} stroke-dasharray="8 9"/><path d="M420 60l12 10-14 6" {LN}/>'+dot(160,70,11,6)+dot(170,136,11,8)+cross(400,140)+cross(110,104),
# davet: diziliş, bir oyuncu kadroya katılıyor (lime)
'davet':pitch+''.join(dot(x,y,11,n,'#ffffff') for x,y,n in [(90,100,1),(160,56,4),(160,144,5),(230,100,6),(330,56,7),(330,144,11)])+dot(400,100,13,9)+f'<path d="M470 100H420" {LN} stroke-dasharray="6 7"/><path d="M432 92l-12 8 12 8" {LN}/>'+f'<circle cx="490" cy="100" r="16" {LN} stroke-dasharray="4 5"/>',
# şifre yenileme: kale ve kaleci, top ağda değil eldivende
'sifre':f'<path d="M40 166h480" {LN} opacity=".22"/><path d="M190 166V60h180v106" {LN}/>'+''.join(f'<path d="M{190+i*30} 60v106" {LN} opacity=".18"/>' for i in range(1,6))+''.join(f'<path d="M190 {60+i*26}h180" {LN} opacity=".18"/>' for i in range(1,4))+dot(280,120,14,1,'#ffffff')+dot(312,96,11)+f'<path d="M110 150Q200 110 296 100" {LN} stroke-dasharray="8 9"/>',
# e-posta değişikliği / giriş bağlantısı: korner, ortaya orta
'giris':f'<path d="M40 24h480M40 24v152" {LN} opacity=".22"/><path d="M40 60a36 36 0 0 0 36-36" {LN}/>'+dot(58,42,9)+f'<path d="M72 44Q230 -6 330 96" {LN} stroke-dasharray="8 9"/>'+dot(336,104,13,9)+cross(300,140)+cross(380,138)+dot(450,80,11,10,'#ffffff'),
# kod: taktik tahtası
'kod':f'<rect x="60" y="20" width="440" height="160" rx="14" {LN} opacity=".3"/><path d="M280 20v160" {LN} opacity=".22"/><circle cx="280" cy="100" r="34" {LN} opacity=".35"/>'+dot(130,100,11,1,'#ffffff')+dot(190,62,11,4,'#ffffff')+dot(190,138,11,5,'#ffffff')+dot(280,100,13,8)+dot(360,64,11,7,'#ffffff')+dot(360,136,11,11,'#ffffff')+dot(420,100,11,9,'#ffffff')+f'<path d="M294 94Q330 50 350 62" {LN} stroke-dasharray="6 7"/>'+cross(456,62)+cross(456,138),
}
os.makedirs(OUT,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':560,'height':200},device_scale_factor=2)
    for k,v in S.items():
        pg.set_content(f'<html><body style="margin:0;background:{C}"><svg width="560" height="200" viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg"><rect width="560" height="200" fill="{C}"/>{v}</svg></body></html>')
        pg.wait_for_timeout(120);pg.screenshot(path=os.path.join(OUT,k+'.png'),clip={'x':0,'y':0,'width':560,'height':200})
    b.close()
from PIL import Image
for k in S:
    f=os.path.join(OUT,k+'.png');Image.open(f).convert('RGB').save(f,optimize=True)
print('ok',sorted(os.listdir(OUT)))
