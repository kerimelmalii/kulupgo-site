"""KulüpGO kimlik doğrulama e-postaları (Supabase Auth şablonları), sürüm 2.
Çalıştır: python3 gen.py  → sablonlar/*.html (Supabase > Authentication > Emails > Templates) ve konular.txt
Görseller kulupgo.com'dan yüklenir: img/marka (logo) ve img/eposta (çizimler, cizim.py üretir)."""
import os
SITE='https://kulupgo.com'
LOGO_D=f'{SITE}/img/marka/kulupgo-logo-koyu-zemin.png'
F="'Manrope','Segoe UI',Helvetica,Arial,sans-serif"
NAVY,LIME,CREAM,BOX,INK,TXT,MUTED,LINE='#101D34','#C5F438','#F6F2E7','#F5F5F7','#111114','#3D3D45','#62626A','#E5E5EA'
def button(label,url):
    # Outlook için VML, diğerleri için tablo düğmesi
    return f'''<tr><td style="padding:6px 0 0">
<!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="{url}" style="height:52px;v-text-anchor:middle;width:280px;" arcsize="23%" stroke="f" fillcolor="{NAVY}"><w:anchorlock/><center style="color:#ffffff;font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">{label}</center></v:roundrect><![endif]-->
<!--[if !mso]><!--><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="{NAVY}" style="border-radius:12px"><a href="{url}" target="_blank" style="display:inline-block;padding:16px 28px;font-family:{F};font-size:16px;font-weight:700;line-height:20px;color:#ffffff;text-decoration:none;border-radius:12px">{label}&nbsp;&nbsp;&rarr;</a></td></tr></table><!--<![endif]-->
</td></tr>
<tr><td style="padding:20px 0 0;font-family:{F};font-size:12.5px;line-height:1.55;color:{MUTED}">Düğme açılmazsa bu bağlantıyı tarayıcına yapıştır:<br><a href="{url}" style="color:{NAVY};word-break:break-all">{url}</a></td></tr>'''
def code_box(code):
    return f'''<tr><td style="padding:4px 0 6px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="background:{BOX};border-radius:16px;padding:18px 26px;font-family:{F};font-size:34px;font-weight:800;letter-spacing:.22em;color:{NAVY}">{code}</td></tr></table></td></tr>'''
def steps(items):
    rows=''.join(f'''<tr><td width="34" valign="top" style="padding:0 0 12px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="26" height="26" align="center" bgcolor="{NAVY}" style="border-radius:13px;font-family:{F};font-size:12px;font-weight:800;color:{LIME}">{i}</td></tr></table></td><td valign="top" style="padding:3px 0 12px;font-family:{F};font-size:14.5px;line-height:1.5;color:{TXT}"><b style="color:{INK}">{t}</b> {d}</td></tr>''' for i,(t,d) in enumerate(items,1))
    return f'''<tr><td style="padding:26px 0 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:{BOX};border-radius:20px"><tr><td style="padding:20px 20px 8px"><div style="font-family:{F};font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:{MUTED};padding:0 0 12px">Sonra ne olacak</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">{rows}</table></td></tr></table></td></tr>'''
def mail(pre,kicker,img,title,body,action='',extra='',note=''):
    return f'''<!DOCTYPE html>
<html lang="tr" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="x-apple-disable-message-reformatting"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>{title}</title>
<style>@media (max-width:620px){{.px{{padding-left:22px!important;padding-right:22px!important}}.h1{{font-size:24px!important}}.hero{{height:auto!important}}}}</style></head>
<body style="margin:0;padding:0;background:{BOX};-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all">{pre}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{BOX}" style="background:{BOX}"><tr><td align="center" style="padding:28px 12px 36px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:560px">
<tr><td style="border-radius:28px;overflow:hidden;background:#ffffff">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr><td bgcolor="{NAVY}" class="px" style="background:{NAVY};border-radius:28px 28px 0 0;padding:24px 32px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td valign="middle"><a href="{SITE}" target="_blank"><img src="{LOGO_D}" width="128" alt="KulüpGO" style="display:block;border:0;width:128px;height:auto"></a></td>
<td valign="middle" align="right" style="font-family:{F};font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:{LIME}">{kicker}</td>
</tr></table></td></tr>
<tr><td bgcolor="{CREAM}" style="background:{CREAM};line-height:0;font-size:0"><img class="hero" src="{SITE}/img/eposta/{img}.png" width="560" alt="" style="display:block;border:0;width:100%;max-width:560px;height:auto"></td></tr>
<tr><td class="px" style="padding:34px 32px 34px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr><td class="h1" style="font-family:{F};font-size:28px;line-height:1.2;font-weight:700;letter-spacing:-.03em;color:{INK};padding:0 0 14px">{title}</td></tr>
<tr><td style="font-family:{F};font-size:16px;line-height:1.65;color:{TXT};padding:0 0 22px">{body}</td></tr>
{action}{extra}
{f'<tr><td style="padding:24px 0 0;font-family:{F};font-size:13.5px;line-height:1.55;color:{MUTED};border-top:0">{note}</td></tr>' if note else ''}
</table></td></tr>
</table></td></tr>
<tr><td class="px" style="padding:22px 32px 0;font-family:{F};font-size:12px;line-height:1.7;color:{MUTED}">
<b style="color:{INK}">KulüpGO</b> · Futbol kulüpleri için yönetim yazılımı<br>
Bu e-postayı KulüpGO hesabınızla ilgili bir işlem yapıldığı için aldınız. Sorularınız için bu e-postayı yanıtlamayın; <a href="mailto:info@kulupgo.com" style="color:{NAVY};font-weight:700;text-decoration:none">info@kulupgo.com</a> adresine yazın.<br>
KulüpGO bir <a href="https://www.vitrinweb.com.tr" style="color:{MUTED}">Vitrinweb</a> hizmetidir · M-E Yapı Dekorasyon Maden İnşaat San. ve Tic. A.Ş. · Nilüfer / Bursa<br>
<a href="{SITE}" style="color:{NAVY};font-weight:700;text-decoration:none">kulupgo.com</a> &nbsp;·&nbsp; <a href="https://app.kulupgo.com" style="color:{NAVY};font-weight:700;text-decoration:none">app.kulupgo.com</a> &nbsp;·&nbsp; <a href="{SITE}/#gizlilik" style="color:{MUTED}">Gizlilik</a>
</td></tr>
</table></td></tr></table></body></html>'''
hi='Merhaba{{ if .Data.full_name }} {{ .Data.full_name }}{{ end }},'
ign='Bu isteği siz yapmadıysanız bu e-postayı dikkate almayın; hesabınızda bir değişiklik olmaz.'
U='{{ .ConfirmationURL }}'
T={
'confirmation':('KulüpGO hesabınızı doğrulayın','Son adım: e-posta adresinizi doğrulayın.','Hesap doğrulama','dogrula','E-posta adresinizi doğrulayın',
  f'{hi}<br>Kulübünüzün davet bağlantısıyla KulüpGO hesabınızı oluşturdunuz. Hesabınızı etkinleştirmek için e-posta adresinizi doğrulayın.',
  button('E-postamı doğrula',U),
  steps([('E-postanızı doğrulayın:','aşağıdaki düğmeyle tek adımda.'),('Kulübünüz onaylar:','veliler hemen giriş yapar; sporcu, antrenör ve yönetici başvurularını kulüp başkanı onaylar.'),('Takip edin:','idman programı, maçlar ve gelişim bilgileri tek yerde.')]),ign),
'invite':('KulüpGO başkan hesabınız açıldı','Kulübünüz doğrulandı; şifrenizi belirleyip başlayın.','Başkan hesabı','davet','Kulübünüz hazır',
  f'{hi}<br>Kulübünüzün doğrulaması tamamlandı ve KulüpGO başkan hesabınız açıldı. 30 günlük kullanım süreniz başladı. Giriş yapmak için önce şifrenizi belirleyin.',
  button('Şifremi belirle',U),
  steps([('Şifrenizi belirleyin:','düğme uygulamayı açar; sözleşmeleri onaylayıp şifrenizi kaydedersiniz.'),('Kulübünüzü kurun:','takımlarınızı ve oyuncularınızı ekleyin.'),('Ekibinizi davet edin:','Kulüp sayfasından antrenör, sporcu ve veli bağlantıları oluşturun.')]),
  'Bu e-postayı beklemiyorsanız dikkate almayın veya <a href="mailto:info@kulupgo.com" style="color:'+NAVY+'">info@kulupgo.com</a> adresine yazın.'),
'magic_link':('KulüpGO giriş bağlantınız','Tek dokunuşla giriş yapın.','Giriş','giris','Giriş bağlantınız hazır',
  f'{hi}<br>KulüpGO’ya giriş yapmak için aşağıdaki düğmeye basın. Bağlantı kısa bir süre geçerlidir ve yalnızca bir kez kullanılabilir.',
  button('Giriş yap',U),'',ign),
'email_change':('Yeni e-posta adresinizi doğrulayın','E-posta adresi değişikliğini onaylayın.','Hesap','giris','Yeni adresinizi doğrulayın',
  f'{hi}<br>KulüpGO hesabınızın e-posta adresini <b style="color:{INK}">{{{{ .Email }}}}</b> adresinden <b style="color:{INK}">{{{{ .NewEmail }}}}</b> adresine değiştirmek istediniz. Onaylamak için aşağıdaki düğmeye basın.',
  button('Değişikliği onayla',U),'',f'Bu değişikliği siz istemediyseniz hemen şifrenizi değiştirin ve <a href="mailto:info@kulupgo.com" style="color:{NAVY}">info@kulupgo.com</a> adresine yazın.'),
'recovery':('KulüpGO şifre yenileme kodunuz: {{ .Token }}','Şifre yenileme kodunuz: {{ .Token }}','Şifre yenileme','sifre','Şifre yenileme kodunuz',
  f'{hi}<br>KulüpGO hesabınız için şifre yenileme isteği aldık. Aşağıdaki 6 haneli kodu uygulamadaki şifre yenileme ekranına yazın ve yeni şifrenizi belirleyin. Kod kısa bir süre geçerlidir ve yalnızca bir kez kullanılabilir.',
  code_box('{{ .Token }}'),'',ign+' Şifreniz değişmez. KulüpGO ekibi sizden asla bu kodu istemez.'),
'reauthentication':('KulüpGO doğrulama kodunuz','Doğrulama kodunuz: {{ .Token }}','Güvenlik','kod','Doğrulama kodunuz',
  f'{hi}<br>İşlemi tamamlamak için bu kodu uygulamaya girin. Kodu kimseyle paylaşmayın; KulüpGO ekibi sizden asla kod istemez.',
  code_box('{{ .Token }}'),'',ign),
}
NAMES={'confirmation':'Confirm signup','invite':'Invite user','magic_link':'Magic link','email_change':'Change email address','recovery':'Reset password','reauthentication':'Reauthentication'}
D=os.path.dirname(os.path.abspath(__file__));os.makedirs(os.path.join(D,'sablonlar'),exist_ok=True);subj=[]
for k,(s,pre,kick,img,title,body,action,extra,note) in T.items():
    open(os.path.join(D,'sablonlar',k+'.html'),'w',encoding='utf-8').write(mail(pre,kick,img,title,body,action,extra,note))
    subj.append(f'{NAMES[k]:22} → Konu: {s}   (dosya: sablonlar/{k}.html)')
open(os.path.join(D,'konular.txt'),'w',encoding='utf-8').write('Supabase > Authentication > Emails > Templates\n\n'+'\n'.join(subj)+'\n')
print('\n'.join(subj))
