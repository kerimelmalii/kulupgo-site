"""KulüpGO uygulamasını (app.kulupgo.com) üretir.
Girdi: core.js (7 Aralık sürümünün çekirdeği, değiştirilmeden saklanır) + patch_core.py + live*.js + core.css + live.css
Çıktı: app/index.html (kabuk + stil) ve app/app.js (tek betik, CSP 'self').  Çalıştırma: python3 tools/app2/build.py"""
import os,re,hashlib,subprocess,json,sys
D=os.path.dirname(os.path.abspath(__file__));APP=os.path.normpath(os.path.join(D,'..','..','app'))
subprocess.run([sys.executable,os.path.join(D,'patch_core.py')],check=True)
core=open(os.path.join(D,'core.out.js'),encoding='utf-8').read()
live=''.join(open(os.path.join(D,f'live{i}.js'),encoding='utf-8').read() for i in range(1,7))
tail=open(os.path.join(D,'tail.js'),encoding='utf-8').read()
js=core+'\n'+live+'\n'+tail
# --- CSS: koyu tema kuralları tamamen çıkarılır ---
def strip_dark(css):
    out=[];i=0;n=len(css)
    def block_end(j):
        depth=0
        while j<n:
            if css[j]=='{':depth+=1
            elif css[j]=='}':
                depth-=1
                if depth==0:return j+1
            j+=1
        return n
    while i<n:
        j=css.find('{',i)
        if j<0:out.append(css[i:]);break
        sel=css[i:j];k=block_end(j)
        s=sel.strip()
        if 'prefers-color-scheme' in s and 'dark' in s: i=k;continue
        if 'data-theme="dark"' in s or "data-theme='dark'" in s or 'data-theme=dark' in s: i=k;continue
        out.append(css[i:k]);i=k
    return ''.join(out)
css=strip_dark(open(os.path.join(D,'core.css'),encoding='utf-8').read())+'\n'+open(os.path.join(D,'live.css'),encoding='utf-8').read()
assert 'prefers-color-scheme' not in css and 'data-theme="dark"' not in css
body=open(os.path.join(D,'body.html'),encoding='utf-8').read()
body=body.replace('<small>KulüpGo · Kulüp Takip</small>','<small>KulüpGO</small>')
ver=hashlib.sha256(js.encode()).hexdigest()[:10]
html=f'''<!DOCTYPE html>
<html lang="tr" data-theme="light" data-zemin="beyaz">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="KulüpGO: futbol kulübü yönetimi. Oyuncu, antrenman, maç, aidat ve malzeme tek yerde.">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#ffffff">
<meta name="color-scheme" content="light">
<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="KulüpGO"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="format-detection" content="telephone=no">
<link rel="manifest" href="/manifest.webmanifest"><link rel="icon" href="/favicon.png" type="image/png" sizes="64x64"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<title>KulüpGO</title>
<style>
{css}
</style>
</head>
<body>
{body}
<script src="/config.js"></script>
<script src="/kg.js"></script>
<script src="/app.js?v={ver}"></script>
</body>
</html>
'''
open(os.path.join(APP,'index.html'),'w',encoding='utf-8').write(html)
open(os.path.join(APP,'app.js'),'w',encoding='utf-8').write(js)
# --- Vercel: CSP (yalnızca kendi dosyalarımız), /katil/KOD yönlendirmesi, önbellek ---
vp=os.path.join(APP,'vercel.json');v=json.load(open(vp,encoding='utf-8'))
csp="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; connect-src 'self' https://*.supabase.co wss://*.supabase.co; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'; worker-src 'self' blob:"
for h in v['headers']:
    for x in h['headers']:
        if x['key']=='Content-Security-Policy':x['value']=csp
v['rewrites']=[{'source':'/katil/:code','destination':'/index.html'}]
hs=[h for h in v['headers'] if h['source'] not in ('/(index.html)?','/app.js','/(app|kg|config).js','/vendor/(.*)')]
hs.append({'source':'/(index.html)?','headers':[{'key':'Cache-Control','value':'public, max-age=0, must-revalidate'}]})
hs.append({'source':'/(app|kg|config).js','headers':[{'key':'Cache-Control','value':'public, max-age=0, must-revalidate'}]})
hs.append({'source':'/vendor/(.*)','headers':[{'key':'Cache-Control','value':'public, max-age=31536000, immutable'}]})
v['headers']=hs
json.dump(v,open(vp,'w',encoding='utf-8'),ensure_ascii=False,indent=2)
print('ok app.js',len(js)//1024,'KB · index.html',len(html)//1024,'KB · v',ver)
