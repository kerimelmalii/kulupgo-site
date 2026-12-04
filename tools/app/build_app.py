"""app/index.html içine v3.1 görünüm katmanını ekler ve vercel.json'daki CSP betik özetini günceller. Tekrar çalıştırılabilir."""
import re,hashlib,base64,json,os
D=os.path.dirname(os.path.abspath(__file__));APP=os.path.join(D,'..','..','app')
h=open(os.path.join(APP,'index.html'),encoding='utf-8').read()
css=open(os.path.join(D,'v31.css'),encoding='utf-8').read();js=open(os.path.join(D,'v31.js'),encoding='utf-8').read()
# önceki ekleri temizle
h=re.sub(r'\n/\* v31-css-başla \*/.*?/\* v31-css-bitir \*/\n','\n',h,flags=re.S)
h=re.sub(r'\n/\* v31-js-başla \*/.*?/\* v31-js-bitir \*/\n','\n',h,flags=re.S)
# özgün giriş fonksiyonlarını yeniden adlandır (sarmalayıcılar çağırır)
h=h.replace('function authCard(inner){','function _authCard(inner){',1).replace('function showLogin(err){','function _showLogin(err){',1)
assert 'function _authCard(' in h and 'function _showLogin(' in h
i=h.index('</style>');h=h[:i]+'\n/* v31-css-başla */\n'+css+'\n/* v31-css-bitir */\n'+h[i:]
m='/* ---------- başlangıç ---------- */';assert m in h
h=h.replace(m,'/* v31-js-başla */\n'+js+'\n/* v31-js-bitir */\n'+m,1)
open(os.path.join(APP,'index.html'),'w',encoding='utf-8').write(h)
scripts=re.findall(r'<script>(.*?)</script>',h,re.S);assert len(scripts)==1
sha=base64.b64encode(hashlib.sha256(scripts[0].encode()).digest()).decode()
vp=os.path.join(APP,'vercel.json');v=open(vp,encoding='utf-8').read()
v2=re.sub(r"'sha256-[A-Za-z0-9+/=]+'","'sha256-"+sha+"'",v,count=1);assert v2!=v or sha in v
open(vp,'w',encoding='utf-8').write(v2);json.loads(v2)
print('ok sha256-'+sha)
