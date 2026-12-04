"""KulüpGO kimlik doğrulama e-postaları (Supabase Auth şablonları). Çalıştır: python3 gen.py
Çıktı: sablonlar/*.html (Supabase > Authentication > Emails > Templates'e yapıştırılır) ve konular.txt"""
import os
LOGO='https://kulupgo.com/img/marka/kulupgo-logo-acik-zemin.png'
F="'Manrope','Segoe UI',Helvetica,Arial,sans-serif"
def mail(pre,kicker,title,body,btn=None,url=None,code=None,note=''):
    b=''
    if btn:b=f'''<tr><td style="padding:8px 0 4px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#101D34" style="border-radius:12px"><a href="{url}" target="_blank" style="display:inline-block;padding:15px 26px;font-family:{F};font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:12px">{btn} &rarr;</a></td></tr></table></td></tr>
<tr><td style="padding:18px 0 0;font-family:{F};font-size:13px;line-height:1.5;color:#62626A">Düğme çalışmazsa bu bağlantıyı tarayıcına yapıştır:<br><a href="{url}" style="color:#101D34;word-break:break-all">{url}</a></td></tr>'''
    if code:b=f'''<tr><td style="padding:6px 0 4px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="background:#ffffff;border:1px solid #E5E5EA;border-radius:14px;padding:14px 22px;font-family:{F};font-size:30px;font-weight:800;letter-spacing:.18em;color:#101D34">{code}</td></tr></table></td></tr>'''
    return f'''<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light"><title>{title}</title></head>
<body style="margin:0;padding:0;background:#ffffff;-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">{pre}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px">
<tr><td style="padding:0 6px 26px"><a href="https://kulupgo.com" target="_blank"><img src="{LOGO}" width="136" height="33" alt="KulüpGO" style="display:block;border:0;width:136px;height:auto"></a></td></tr>
<tr><td style="background:#F5F5F7;border-radius:28px;padding:34px 30px 30px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr><td style="font-family:{F};font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#62626A;padding:0 0 10px">{kicker}</td></tr>
<tr><td style="font-family:{F};font-size:27px;line-height:1.2;font-weight:700;letter-spacing:-.03em;color:#111114;padding:0 0 14px">{title}</td></tr>
<tr><td style="font-family:{F};font-size:16px;line-height:1.6;color:#3D3D45;padding:0 0 22px">{body}</td></tr>
{b}
</table></td></tr>
{f'<tr><td style="padding:18px 8px 0;font-family:{F};font-size:13.5px;line-height:1.55;color:#62626A">{note}</td></tr>' if note else ''}
<tr><td style="padding:26px 8px 0;border-top:0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:1px solid #E5E5EA;padding:18px 0 0;font-family:{F};font-size:12px;line-height:1.6;color:#62626A">
KulüpGO · Futbol kulüpleri için yönetim yazılımı<br>
KulüpGO bir <a href="https://www.vitrinweb.com.tr" style="color:#62626A">Vitrinweb</a> hizmetidir. M-E Yapı Dekorasyon Maden İnşaat San. ve Tic. A.Ş. · Nilüfer / Bursa<br>
<a href="https://kulupgo.com" style="color:#101D34;font-weight:700;text-decoration:none">kulupgo.com</a> &nbsp;·&nbsp; <a href="mailto:info@kulupgo.com" style="color:#101D34;font-weight:700;text-decoration:none">info@kulupgo.com</a>
</td></tr></table></td></tr>
</table></td></tr></table></body></html>'''
hi='Merhaba{{ if .Data.full_name }} {{ .Data.full_name }}{{ end }},'
ign='Bu isteği sen yapmadıysan bu e-postayı yok sayabilirsin, hesabında bir değişiklik olmaz.'
T={
'confirmation':('KulüpGO hesabını doğrula','Hesabını doğrula, kulübün seni bekliyor.','Hoş geldin','E-postanı doğrula',
  f'{hi}<br>KulüpGO’ya kaydolduğun için teşekkürler. Hesabını açmak için e-posta adresini doğrula. Doğruladıktan sonra kulübünü kurmaya hemen başlayabilirsin; 30 gün ücretsiz.','Hesabımı doğrula','{{ .ConfirmationURL }}',None,ign),
'invite':('KulüpGO’ya davet edildin','Kulübün seni KulüpGO’ya davet etti.','Davet','Kulübüne katıl',
  'Merhaba,<br>Kulübün seni KulüpGO’ya davet etti. Daveti kabul edip şifreni belirlediğinde idman, maç ve aidat bilgilerini tek yerden görebileceksin.','Daveti kabul et','{{ .ConfirmationURL }}',None,'Bu daveti beklemiyorsan e-postayı yok sayabilirsin.'),
'magic_link':('KulüpGO giriş bağlantın','Tek dokunuşla giriş yap.','Giriş','Giriş bağlantın hazır',
  f'{hi}<br>KulüpGO’ya giriş yapmak için aşağıdaki düğmeye bas. Bağlantı kısa bir süre geçerlidir ve yalnızca bir kez kullanılabilir.','Giriş yap','{{ .ConfirmationURL }}',None,ign),
'email_change':('Yeni e-posta adresini doğrula','E-posta adresi değişikliğini onayla.','Hesap','Yeni e-posta adresini doğrula',
  f'{hi}<br>KulüpGO hesabının e-posta adresini <b style="color:#111114">{{{{ .Email }}}}</b> adresinden <b style="color:#111114">{{{{ .NewEmail }}}}</b> adresine değiştirmek istedin. Onaylamak için aşağıdaki düğmeye bas.','Değişikliği onayla','{{ .ConfirmationURL }}',None,'Bu değişikliği sen istemediysen hemen şifreni değiştir ve <a href="mailto:info@kulupgo.com" style="color:#101D34">info@kulupgo.com</a> adresine yaz.'),
'recovery':('KulüpGO şifreni yenile','Şifre yenileme isteğin.','Şifre','Şifreni yenile',
  f'{hi}<br>KulüpGO hesabın için şifre yenileme isteği aldık. Yeni şifreni belirlemek için aşağıdaki düğmeye bas. Bağlantı kısa bir süre geçerlidir ve yalnızca bir kez kullanılabilir.','Yeni şifre belirle','{{ .ConfirmationURL }}',None,ign+' Şifren değişmez.'),
'reauthentication':('KulüpGO doğrulama kodun','Doğrulama kodun.','Güvenlik','Doğrulama kodun',
  f'{hi}<br>İşlemi tamamlamak için bu kodu uygulamaya gir. Kodu kimseyle paylaşma; KulüpGO ekibi senden asla kod istemez.',None,None,'{{ .Token }}',ign),
}
os.makedirs('sablonlar',exist_ok=True);subj=[]
NAMES={'confirmation':'Confirm signup','invite':'Invite user','magic_link':'Magic link','email_change':'Change email address','recovery':'Reset password','reauthentication':'Reauthentication'}
for k,(s,pre,kick,title,body,btn,url,code,note) in T.items():
    open(f'sablonlar/{k}.html','w',encoding='utf-8').write(mail(pre,kick,title,body,btn,url,code,note))
    subj.append(f'{NAMES[k]:22} → Konu: {s}   (dosya: sablonlar/{k}.html)')
open('konular.txt','w',encoding='utf-8').write('Supabase > Authentication > Emails > Templates\n\n'+'\n'.join(subj)+'\n')
print('\n'.join(subj))
