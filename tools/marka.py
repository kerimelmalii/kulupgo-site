"""Marka görselinden (kullanıcının gönderdiği pano) logo dosyalarını birebir çıkarır.
Kaynak: tools/marka-kaynak.png. Renkler panodaki paletten: #101D34, #C5F438, #F6F2E7."""
from PIL import Image, ImageDraw
import numpy as np, os
ROOT=os.path.join(os.path.dirname(__file__),'..'); OUT=os.path.join(ROOT,'img','marka')
src=np.array(Image.open(os.path.join(os.path.dirname(__file__),'marka-kaynak.png')).convert('RGB')).astype(float)
NAVY=np.array([16,29,52.]);LIME=np.array([197,244,56.]);CREAM=np.array([246,242,231.])
N=np.median(src[110:200,40:150].reshape(-1,3),0)                # panodaki lacivert
x0,x1,y0,y1=192,1246,228,498                                      # pano logosu + pay
b=src[y0:y1,x0:x1]
lime_cols=np.where(((b[:,:,2]<110)&(b[:,:,1]>180)).any(0))[0]; split=lime_cols.min()   # G'nin başladığı sütun
k=b[:,:split];Fk=np.median(k[k.sum(2)>600],0); g=b[:,split:];Fg=np.median(g[(g[:,:,2]<110)&(g[:,:,1]>180)],0)
def alpha(px,F):v=F-N;return np.clip(((px-N)*v).sum(-1)/(v*v).sum(),0,1)
A=np.zeros(b.shape[:2]);A[:,:split]=alpha(b[:,:split],Fk);A[:,split:]=alpha(b[:,split:],Fg)
A[A<0.08]=0;A[A>0.8]=1
def rgba(colk,colg,mask,sx=None):
    h,w=mask.shape;o=np.zeros((h,w,4),np.uint8)
    o[:,:split,:3]=colk;o[:,split:,:3]=colg;o[:,:,3]=(mask*255).round()
    return Image.fromarray(o,'RGBA')
def trim(im):return im.crop(im.getbbox())
koyu=trim(rgba(CREAM,LIME,A));acik=trim(rgba(NAVY,NAVY,A))
go=trim(rgba(NAVY,NAVY,np.where(np.arange(A.shape[1])[None,:]>=split,A,0)))
go_koyu=trim(rgba(LIME,LIME,np.where(np.arange(A.shape[1])[None,:]>=split,A,0)))
def save(im,name,w=None):
    if w and im.width>w:im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(os.path.join(OUT,name),optimize=True);return im
save(koyu,'kulupgo-logo-koyu-zemin.png',720);save(acik,'kulupgo-logo-acik-zemin.png',720)
save(go,'kulupgo-go-acik-zemin.png',300);save(go_koyu,'kulupgo-go-koyu-zemin.png',300)
# uygulama ikonları: lacivert zemin + lime GO (panodaki ikonla aynı oran: GO genişliği ikonun %80'i)
GOm=go_koyu  # lime GO, şeffaf zemin
def icon(S,full=False,frac=0.80):
    big=4*S;base=Image.new('RGBA',(big,big),(0,0,0,0));dr=ImageDraw.Draw(base)
    if full:dr.rectangle([0,0,big,big],fill=tuple(NAVY.astype(int))+(255,))
    else:dr.rounded_rectangle([0,0,big-1,big-1],radius=round(big*0.25),fill=tuple(NAVY.astype(int))+(255,))
    base=base.resize((S,S),Image.LANCZOS)
    w=round(S*frac);g=GOm.resize((w,round(GOm.height*w/GOm.width)),Image.LANCZOS)
    base.alpha_composite(g,((S-w)//2,(S-g.height)//2));return base
for n in ['kulupgo-ikon-512.png','kulupgo-ikon-180.png','kulupgo-ikon-64.png']:
    if os.path.exists(os.path.join(OUT,n)):os.remove(os.path.join(OUT,n))
for S in (512,192,64,32):icon(S).save(os.path.join(OUT,f'kulupgo-ikon-{S}.png'),optimize=True)
icon(180,True,0.74).convert('RGB').save(os.path.join(OUT,'kulupgo-ikon-tam-180.png'),optimize=True)   # iOS köşeleri kendisi yuvarlar
icon(512,True,0.62).convert('RGB').save(os.path.join(OUT,'kulupgo-ikon-maskable-512.png'),optimize=True)  # Android güvenli alan
# paylaşım görseli: panodaki lacivert alan 1200x630
og=Image.new('RGB',(1200,630),tuple(NAVY.astype(int)));lg=koyu.copy();lg=lg.resize((760,round(lg.height*760/lg.width)),Image.LANCZOS)
og.paste(lg,((1200-lg.width)//2,(630-lg.height)//2),lg);og.save(os.path.join(ROOT,'og.png'),optimize=True)
icon(180,True,0.74).convert('RGB').save(os.path.join(ROOT,'apple-touch-icon.png'),optimize=True)
icon(64).save(os.path.join(ROOT,'favicon.png'),optimize=True)
print('ok split',split+x0,'Fk',Fk.round(),'Fg',Fg.round(),[ (f,os.path.getsize(os.path.join(OUT,f))) for f in sorted(os.listdir(OUT))])
