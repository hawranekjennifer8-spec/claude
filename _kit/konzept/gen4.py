import json,html,os,shutil,sys,urllib.parse as U
from PIL import Image
from sites4 import SITES
O='/home/claude/claude';F='/tmp/fs/node_modules/';Z=json.load(open('sizes.json'));e=html.escape
NAV_A='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';NAV_N='<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>'
class S:
    def __init__(s,k,x): s.k=k;s.x=x;s.used=set()
    def ph(s,i,cap,g='g',st='',show=True):
        assert i not in s.used,(s.k,i,'doppelt'); s.used.add(i); w,h=Z[s.k][str(i)]
        return f'<button class="ph" type="button" data-g="{g}" data-c="{e(cap)}"{f" style={chr(34)}{st}{chr(34)}" if st else ""}><img src="img/g{i}.webp" alt="{e(cap)}" width="{w}" height="{h}" loading="lazy">{f"<span>{e(cap)}</span>" if show else ""}</button>'
    def head(s,h2,intro=''): return f'<h2 class="h2">{h2}</h2>'+(f'<p class="intro">{intro}</p>' if intro else '')
    def rows(s,it): return '<ul class="rows" data-in="k">'+''.join(f'<li><h3 class="h3">{a}</h3><p>{b}</p></li>' for a,b in it)+'</ul>'
    def cards(s,it,n=3): return f'<div class="cards" style="--n:{n}" data-in="k">'+''.join(f'<article>{s.ph(i,c,show=False) if i is not None else ""}<h3 class="h3">{a}</h3><p>{b}</p></article>' for i,c,a,b in it)+'</div>'
    def cols(s,it,n=3):
        C=[[0,[]] for _ in range(n)]
        for i,c in it: w,h=Z[s.k][str(i)];t=min(C,key=lambda q:q[0]);t[0]+=h/w+.12;t[1].append(s.ph(i,c))
        return '<div class="cols">'+''.join('<div>'+''.join(q[1])+'</div>' for q in C)+'</div>'
    def jrow(s,*R): return ''.join('<div class="jr" data-in="k">'+''.join(s.ph(i,c,st=f'flex:{Z[s.k][str(i)][0]/Z[s.k][str(i)][1]:.3f} 1 0') for i,c in r)+'</div>' for r in R)
    def strip(s,it): return '<div class="strip"><div class="strip-r" data-lenis-prevent-wheel>'+''.join(s.ph(i,c) for i,c in it)+f'</div><div class="wrap strip-b"><button class="cv-btn st-p" type="button" aria-label="Zurück">{NAV_A}</button><button class="cv-btn st-n" type="button" aria-label="Weiter">{NAV_N}</button></div></div>'
    def tl(s,it): return '<ol class="tl" data-in="k">'+''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a,b in it)+'</ol>'
    def steps(s,it): return f'<ol class="steps" style="--n:{len(it)}" data-in="k">'+''.join(f'<li><h3 class="h3">{a}</h3><p>{b}</p></li>' for a,b in it)+'</ol>'
    def tags(s,it): return '<ul class="tags" data-in="k">'+''.join(f'<li>{a}</li>' for a in it)+'</ul>'
    def ticks(s,it): return '<ul class="ticks">'+''.join(f'<li>{a}</li>' for a in it)+'</ul>'
    def sec(s,id,body,c='',wrap=True): return f'<section class="sec {c}" id="{id}">'+(f'<div class="wrap">{body}</div>' if wrap else body)+'</section>'
def kontakt(x,h2,c=''):
    f=x['firma'];q=U.quote(f"{f['str']}, {f['ort']}")
    return f'''<section class="sec {c}" id="kontakt"><div class="wrap two a57"><div><h2 class="h2">{h2}</h2><address><b>{e(f['name'])}</b><br><a href="https://www.openstreetmap.org/search?query={q}" target="_blank" rel="noopener">{f['str']}, {f['ort']}</a><br><a href="tel:{f['tel']}">{f['telt']}</a><br><a href="mailto:{f['mail']}">{f['mail']}</a></address>{f'<p class="mu">{x["zeit"]}</p>' if x.get('zeit') else ''}</div>
<form class="form" id="form" data-to="{f['mail']}" novalidate><label class="full">Worum geht es?<select name="Thema">{''.join(f'<option>{t}</option>' for t in x['themen'])}</select></label><label class="full">Ihr Vorhaben<textarea name="Nachricht" rows="4" placeholder="{x['ph']}"></textarea></label><label>Name*<input name="Name" autocomplete="name" required></label><label>Ort<input name="Ort" autocomplete="address-level2"></label><label>Telefon<input name="Telefon" type="tel" autocomplete="tel"></label><label>E-Mail<input name="E-Mail" type="email" autocomplete="email"></label><p class="err full" role="alert"></p><button class="btn full" type="submit">Anfrage per E-Mail öffnen</button><p class="small full">Öffnet Ihr E-Mail-Programm mit einer fertigen Nachricht. Diese Seite speichert keine Daten.</p></form></div></section>'''
def shell(x,title,desc,body,cls='',scripts='',robots='noindex, nofollow'):
    lw,lh=Image.open(f"{O}/{x['k']}/img/logo.png").size;f=x['firma'];idx='' if cls else 'index.html'
    nav=''.join(f'<a href="{idx}#{i}">{t}</a>' for i,t in x['nav'])
    return f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="{robots}"><title>{title}</title><meta name="description" content="{e(desc)}"><meta property="og:title" content="{title}"><meta property="og:image" content="img/og.jpg"><link rel="icon" href="img/favicon.png"><link rel="stylesheet" href="site.css"></head>
<body class="V L-{x['layout']} {cls}"><a class="skip" href="#main">Zum Inhalt springen</a>
<header class="hdr"><a class="brand" href="{idx or '#top'}" aria-label="{e(f['name'])} – Start"><img src="img/logo.png" alt="{e(f['name'])}" width="{lw}" height="{lh}"></a><nav class="nav" aria-label="Hauptnavigation">{nav}</nav><a class="pill" href="tel:{f['tel']}">{f['telt']}</a><button class="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menü öffnen"><i></i><i></i></button></header>
<nav class="mnav" id="mnav" hidden aria-label="Mobile Navigation">{nav}<a class="pill" href="tel:{f['tel']}">{f['telt']} anrufen</a></nav>
{body}
<footer class="ftr"><div class="wrap"><img src="img/logo.png" alt="" width="{lw}" height="{lh}" loading="lazy"><p>{e(f['name'])}<br>{f['str']}, {f['ort']}</p><nav aria-label="Rechtliches"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a></nav><p class="credit">Konzeptentwurf: J.H. Digital Atelier</p></div></footer>{scripts}</body></html>'''
MINI="<script>(()=>{const b=document.querySelector('.menu-btn'),m=document.querySelector('.mnav');b.onclick=()=>{m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden)}})()</script>"
def build(k):
    x=dict(SITES[k]);x['k']=k;s=S(k,x);P=f'{O}/{k}';f=x['firma']
    for d in('fonts','vendor'): os.makedirs(f'{P}/{d}',exist_ok=True)
    ff=''
    for fam,file,w in x['fonts']:
        n=os.path.basename(file);shutil.copy(F+file,f'{P}/fonts/{n}');ff+=f'@font-face{{font-family:"{fam}";src:url(fonts/{n}) format("woff2");font-weight:{w};font-display:swap}}\n'
    v={'--e':'cubic-bezier(.16,1,.3,1)','--hh':'84px','--lh':'48px','--mh':'66svh','--s1':'5.2vw','--ls':'-.02em','--hw':'400',**x['vars']}
    open(f'{P}/site.css','w').write(ff+':root{'+';'.join(f'{a}:{b}' for a,b in v.items())+'}\n'+open('src/base.css').read()+open('src/voll.css').read()+x.get('css',''))
    H=[dict(s=f'img/h{n}.webp',m=f'img/m{n}.webp',f=f'img/f{n}.webp',y=q[3],t=q[0],b=q[1],a=q[2],**({'c':q[4]} if len(q)>4 else {})) for n,q in enumerate(x['hero'],1)]
    w,h=Image.open(f'{P}/img/h1.webp').size
    l=''.join(f'<span class="ln"><span>{q}</span></span>' for q in x['h1']);c=f'<div class="cta"><a class="btn" href="#kontakt">{x["cta"][0]}</a><a class="btn gh" href="#{x["cta"][2]}">{x["cta"][1]}</a></div>'
    hx=f'<div class="hx"><h1 class="h1">{l}</h1>'+(f'<div class="r"><p class="lead">{x["lead"]}</p>{c}</div>' if 1 else f'<p class="lead">{x["lead"]}</p>{c}')+'</div>'
    hero=f'''<section class="hero" id="top"><div class="hero-pin">{hx}<figure class="stage-w"><div class="stage" role="button" tabindex="0" aria-label="Aktuelles Foto groß ansehen"><picture><source media="(max-width:699px)" srcset="img/m1.webp"><img class="stage-img" style="object-position:50% {H[0]['y']*100:.0f}%" src="img/h1.webp" alt="{e(H[0]['a'])}" width="{w}" height="{h}" fetchpriority="high"></picture><canvas aria-hidden="true"></canvas></div><figcaption class="bar"><span class="cap"><b class="cap-b"></b><span class="cap-t"></span></span><span class="hint" aria-hidden="true"><span class="hint-ic"></span><span class="hint-t">Weiterscrollen</span></span><button class="cv-btn cv-prev" type="button" aria-label="Vorheriges Foto">{NAV_A}</button><span class="cv-count" aria-live="polite"></span><button class="cv-btn cv-next" type="button" aria-label="Nächstes Foto">{NAV_N}</button></figcaption></figure></div></section><script type="application/json" id="hero-data">{json.dumps(H,ensure_ascii=False)}</script>'''
    body='<main id="main">'+hero+x['body'](s)+kontakt(x,x['kh2'],x.get('kc',''))+'</main>'
    js=''.join(f'<script src="{q}"></script>' for q in('vendor/gsap.min.js','vendor/ScrollTrigger.min.js','vendor/lenis.min.js','lb.js','core.js','fx.js','hero.js'))
    open(f'{P}/index.html','w').write(shell(x,x['title'],x['desc'],body,'',js))
    imp=f'<main class="legal" id="main"><div class="wrap"><h1>Impressum</h1><p>Angaben gemäß § 5 DDG</p><p><b>{e(f["name"])}</b><br>{x["inh"]}<br>{f["str"]}<br>{f["ort"]}</p><h2>Kontakt</h2><p>Telefon: <a href="tel:{f["tel"]}">{f["telt"]}</a><br>E-Mail: <a href="mailto:{f["mail"]}">{f["mail"]}</a></p>{x["impx"]}<h2>Verbraucherstreitbeilegung</h2><p>{x.get("streit","Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.")}</p><h2>Hinweis zum Entwurf</h2><p>Diese Seite ist ein unverbindlicher, nicht veröffentlichter Gestaltungsentwurf von J.H. Digital Atelier. Fotos und Texte stammen von der bestehenden Website des Betriebs und werden auf Wunsch sofort gelöscht.{x.get("hin","")}</p></div></main>'
    open(f'{P}/impressum.html','w').write(shell(x,'Impressum – '+e(f['name']),'Impressum',imp,'sub',MINI))
    beh=x['land'];ds=f'<main class="legal" id="main"><div class="wrap"><h1>Datenschutz</h1><h2>1. Verantwortlich</h2><p>{e(f["name"])}, {x["inh"]}, {f["str"]}, {f["ort"]}, {f["telt"]}, <a href="mailto:{f["mail"]}">{f["mail"]}</a></p><h2>2. Aufruf der Website</h2><p>Beim Aufruf verarbeitet der Hosting-Anbieter (Vercel Inc., USA) technisch notwendige Daten wie IP-Adresse, Datum, Uhrzeit und Browser-Informationen, um die Seite auszuliefern und zu sichern (Art. 6 Abs. 1 lit. f DSGVO). Die Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework bzw. der EU-Standardvertragsklauseln. Die Daten werden gelöscht, sobald sie dafür nicht mehr nötig sind.</p><h2>3. Keine Cookies, kein Tracking</h2><p>Diese Website setzt keine Cookies und nutzt keine Analyse- oder Werbedienste. Schriften, Skripte und Bilder kommen direkt von diesem Server.</p><h2>4. Anfrage</h2><p>Das Formular speichert und versendet nichts. Es öffnet Ihr eigenes E-Mail-Programm mit einer vorbereiteten Nachricht. Erst wenn Sie diese absenden, erhalten wir Ihre Angaben und nutzen sie, um Ihre Anfrage zu beantworten (Art. 6 Abs. 1 lit. b DSGVO). Wir löschen sie, sobald sie nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.</p><h2>5. Karte</h2><p>Der Link auf unsere Adresse öffnet OpenStreetMap erst, wenn Sie ihn anklicken.</p><h2>6. Ihre Rechte</h2><p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO) sowie auf Beschwerde bei einer Aufsichtsbehörde, zum Beispiel {beh}.</p><p>Stand: Dezember 2026</p></div></main>'
    open(f'{P}/datenschutz.html','w').write(shell(x,'Datenschutz – '+e(f['name']),'Datenschutz',ds,'sub',MINI))
    open(f'{P}/404.html','w').write(shell(x,'Seite nicht gefunden','404','<main class="legal" id="main"><div class="wrap"><h1>Seite nicht gefunden</h1><p><a class="lk" href="index.html">Zur Startseite</a></p></div></main>','sub',MINI))
    open(f'{P}/robots.txt','w').write('User-agent: *\nDisallow: /\n')
    shutil.copy('src/core.js',f'{P}/core.js');shutil.copy('src/hero2.js',f'{P}/hero.js')
    open(f'{P}/fx.js','w').write((open('src/fx/_lay.js').read() if k in('bodenschmiede','bredenbruecher','fliesenhasan') else '')+open(f'src/fx/{k}.js').read());shutil.copy(f'{O}/lehr/lb.js',P);shutil.copy(f'{O}/lehr/vercel.json',P)
    for q in('gsap.min.js','ScrollTrigger.min.js','lenis.min.js'): shutil.copy(f'{O}/lehr/vendor/{q}',f'{P}/vendor/')
    for q in os.listdir(f'{P}/img'):
        if q[0]=='g' and q[1:-5].isdigit() and int(q[1:-5]) not in s.used: os.remove(f'{P}/img/{q}')
    print(k,'ok',len(s.used),'Fotos')
for k in sys.argv[1:] or SITES: build(k)
