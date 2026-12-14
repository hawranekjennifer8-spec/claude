import re, html, qrcode, sys
from PIL import Image
sys.path.insert(0, '.')
from data import D

ONLY = sys.argv[1:]  # optional: nur bestimmte Slugs
NUM = {2: 'Beide Punkte sind', 3: 'Alle drei Punkte sind'}

def rich(t):
    t = html.escape(t, quote=False)
    return re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)

def imgs(s):
    d = Image.open(f'mk/{s}_d.jpg').convert('RGB')          # 2160x1350
    d.resize((1040, 650), Image.LANCZOS).save(f'out/{s}_d.jpg', quality=84)
    m = Image.open(f'mk/{s}_m.jpg').convert('RGB')          # 1170x2532
    w = m.width; m.resize((390, int(390 * m.height / m.width)), Image.LANCZOS).save(f'out/{s}_m.jpg', quality=84)
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0, box_size=12)
    q.add_data(f'https://jh-konzept-{s}.vercel.app'); q.make(fit=True)
    q.make_image(fill_color='#1E1612', back_color='white').save(f'out/{s}_qr.png')

CSS = open('brief.css').read()
pages = []
for x in D:
    s = x['s']
    if ONLY and s not in ONLY: continue
    imgs(s)
    rec = ''.join(f'{html.escape(l)}<br>' for l in x['firma'])
    if x.get('zhd', True): rec += 'z. Hd. der Geschäftsleitung<br>'
    rec += f"{html.escape(x['str'])}<br>{html.escape(x['ort'])}"
    items = ''.join(f'<li><i>{i+1}</i><span>{rich(m)}</span></li>' for i, m in enumerate(x['m']))
    hl = ''.join(f'<li>{html.escape(h)}</li>' for h in x['hl'])
    url = f'jh-konzept-{s}.vercel.app'
    pages.append(f'''<section class="page">
<img class="logo" src="logo-jh.png" alt="">
<p class="sender">J.H. Digital Atelier · Justus-Liebig-Straße 15 · 63538 Großkrotzenburg</p>
<p class="rec">{rec}</p><p class="date">Dezember 2026</p>
<p class="eye">EIN WEBSITE-ENTWURF FÜR {html.escape(x['eye'])}</p>
<h1>{html.escape(x['t1'])} <em>Ihre neue Website.</em></h1>
<p class="txt">{html.escape(x['anrede'])}</p>
<p class="txt">{html.escape(x['lob'])}</p>
<div class="found"><p class="fh">GEFUNDEN AUF IHRER WEBSITE · STAND DEZEMBER 2026</p><ol>{items}</ol></div>
<div class="ok"><span class="ck"></span>{NUM[len(x['m'])]} im neuen Entwurf gelöst – die Umstellung übernehme ich.</div>
<p class="txt">Kleinigkeiten, aber genau das sieht ein neuer Kunde zuerst. Deshalb haben wir Ihnen einen Entwurf gebaut – mit Ihren echten Fotos, Texten und Ihrem Logo:</p>
<div class="show">
 <div class="desk"><img src="{s}_d.jpg" alt=""></div>
 <div class="phone"><img src="{s}_m.jpg" alt=""></div>
 <div class="qrc"><div class="qrw"><img src="{s}_qr.png" alt=""></div><div class="qt">
  <p class="q1">Code scannen und Ihren Entwurf unverbindlich ansehen</p><p class="qu">{url}</p>
  <p class="badge">PRIVATER ENTWURF · NICHT ÖFFENTLICH</p>
  <p class="qs">Der Entwurf ist unverbindlich, nicht veröffentlicht und wird auf Wunsch sofort entfernt.</p>
  <ul>{hl}</ul></div></div>
</div>
<div class="card"><div class="cl"><p class="ce">Ihr Entwurf.</p><p class="cs">UNVERBINDLICH · IN RUHE ANSEHEN</p></div>
 <div class="cr"><p><b>Gefällt Ihnen, was Sie sehen?</b> Schreiben Sie mir kurz oder rufen Sie an – ich stelle Ihnen den Entwurf gern persönlich vor und beantworte alle Fragen zu Umsetzung, Ablauf und Kosten.</p>
 <p class="mut">Nirgends verlinkt, bei Google nicht auffindbar – nur Sie erreichen ihn über diesen Code.</p></div></div>
<div class="sig"><div><p>Herzliche Grüße</p><p class="name">Jennifer Hawranek</p></div>
 <div class="ct"><p>J.H. Digital Atelier</p><p class="b">0177 8086744 · info@jenniferhawranekdigitalatelier.de</p><p>jenniferhawranekdigitalatelier.de · Instagram @jh.digitalatelier</p></div></div>
<div class="legal"><p><b>Datenschutzhinweis (Art. 13, 14 DSGVO)</b> Verantwortlich: Jennifer Hawranek, J.H. Digital Atelier (Anschrift oben). Zweck: einmalige Vorstellung dieses Entwurfs (Direktwerbung), Art. 6 Abs. 1 lit. f DSGVO. Daten: Firmenname, Geschäftsanschrift; Quelle: Ihr Google-Unternehmensprofil und Ihre Website. Löschung spätestens nach 6 Monaten. Ihre Rechte: Auskunft, Berichtigung, Löschung, Einschränkung, Aufsichtsbehörde (Art. 15–18, 77 DSGVO). Der Entwurf ist unverbindlich, nicht veröffentlicht und wird auf Wunsch sofort entfernt.</p>
<p class="w"><b>Ihr Widerspruchsrecht (Art. 21 Abs. 2 DSGVO)</b> Sie können der Nutzung Ihrer Daten für Werbung jederzeit widersprechen – eine kurze E-Mail genügt. Wir schreiben Ihnen dann nicht mehr.</p></div>
</section>''')

open('out/briefe.html', 'w').write(f'<!doctype html><html lang="de"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{"".join(pages)}</body></html>')
print(len(pages), 'Seiten')
