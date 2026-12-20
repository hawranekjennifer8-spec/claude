(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(pointer: coarse)').matches;
const isMobile = matchMedia('(max-width: 900px)').matches;
const P = [
 {id:'wein',name:'wein Nº6',kind:'Weinbar',bg:'#8C1C2E',fg:'#F7C9D2',n:6,
  text:'Weinrot, Puderrosa und eine Wellenlinie. Eine Weinbar für junge Leute, mit Blitzlicht, Snacks und Etiketten, die man fotografieren will.',
  tags:['Logo & Muster','Etiketten','Merch & Papier','Feed']},
 {id:'usucha',name:'usucha',kind:'Matcha-Café',bg:'#2F4A2C',fg:'#F6E3D6',n:6,web:true,
  text:'Ein Matcha-Café für junge Leute: Tannengrün und Pfirsich, Wellen auf jedem Becher, Studio-Blitz statt Hochglanz. Dazu eine Website, auf der man den Matcha fast schmeckt.',
  tags:['Logo','Farbwelt','Becher & Verpackung','Website','Feed']},
 {id:'altaglio',name:'al taglio',kind:'Pizzeria',bg:'#B23A2E',fg:'#F7E7C8',n:5,
  text:'Rot-weiße Streifen, ein Stück auf die Hand und Boxen zum Mitnehmen. Italienisch, aber jung.',
  tags:['Logo','Pizzakarton','Tüte','Feed']},
 {id:'tacos',name:'tacos Nº 02',kind:'Taquería',bg:'#B5482B',fg:'#F2E3C6',n:5,
  text:'Chili, Limette, Masa. Eine Taquería, die laut, warm und zum Teilen ist – mit Papier, Becher und Sticker, die man sofort wiedererkennt.',
  tags:['Logo','Verpackung','Muster','Feed']},
 {id:'everything',name:'everything',kind:'Bagel-Bäckerei',bg:'#C8642B',fg:'#FBF0E2',n:5,
  text:'Sesam, Mohn und gute Laune: eine Bäckerei mit Bagel-Siegel, Punkt-Papier und Bechern in Orange.',
  tags:['Logo','Tüte & Papier','Becher','Feed']},
 {id:'espresso',name:'espresso',kind:'Espressobar',bg:'#3A2418',fg:'#EFE2D0',n:4,
  text:'Brauntöne, ein Siegel-Logo und feine Streifen. Eine Bar, die schon nach dem ersten Schluck aussieht.',
  tags:['Logo & Siegel','Becher','Kaffeetüte','Feed']},
 {id:'pflege',name:'pflege Nº 01',kind:'Hautpflege',bg:'#A9573C',fg:'#F8E6DA',n:8,
  text:'Aprikose, Nektar und Terrakotta Ton in Ton. Glas, Tiegel und Tube mit direkt gedrucktem Logo – die Pflege wird zur Frucht, aus der sie kommt.',
  tags:['Logo','Verpackungsdesign','Texturen','Feed']},
 {id:'omakase',name:'omakase',kind:'Sushi-Restaurant',bg:'#2A2522',fg:'#EDE4D6',n:5,
  text:'Ein Kreis in Zinnober, Hinoki-Holz und warmes Licht am Tresen. Ruhig, edel und ganz auf das Essen konzentriert.',
  tags:['Logo','Geschirr & Becher','Eingang','Feed']},
 {id:'pilates',name:'pilates Nº 03',kind:'Reformer-Studio',bg:'#2E2620',fg:'#EDE7DD',n:4,
  text:'Stein, Hafer und Espresso. Ein exklusives Pilates-Studio, das so ruhig wirkt wie die Stunde selbst.',
  tags:['Logo','Studio-Ausstattung','Textilien','Feed']}
];
const WEB = [
 {id:'graziella',s:[0,1],t:'Ristorante',k:'Sizilianische Küche · Reservierung',u:'/projekt-restaurant-website',d:'Lust auf den Abend machen – und Reservierungen so vollständig annehmen, dass das Team nicht nachfragen muss.',c:['Hero-Video','Speisekarte als Text','Reservierung mit Gruppenregeln']},
 {id:'luminoso',s:[0,1,2],t:'Schmuck',k:'Onlineshop · Gold & Silber',u:'/projekt-schmuck-onlineshop',d:'Edel wirken, Feingehalte verständlich erklären und Geschenk-Käufern schnell das passende Stück zeigen.',c:['Geschenke nach Budget','Materialkunde','Gewährleistungs-Hinweis']},
 {id:'magnifio',s:[0,2,3],t:'Mode',k:'Onlineshop · Damenmode',u:'/projekt-mode-onlineshop',d:'Wie ein Modemagazin wirken – und trotzdem in wenigen Wischbewegungen zum Lieblingsteil führen.',c:['Editorial-Startseite','Wischbare Looks','Rabatt an der Kasse']},
 {id:'zoia',s:[0,1],t:'Kinder',k:'Onlineshop · Spielzeug & Geschenke',u:'/projekt-kinder-onlineshop',d:'Herzlich statt bunt: Geschenkideen nach Anlass und die Namensgravur in drei einfachen Schritten.',c:['Geschenke nach Anlass','Gravur in 3 Schritten','Widerruf getestet']},
 {id:'elisa',s:[0,1],t:'Pizzeria',k:'Website-Entwurf · Speisekarte',u:'',d:'Ein Entwurf, der zeigt, wie eine Pizzeria online aussehen kann: Karte, Atmosphäre und der kürzeste Weg zur Bestellung.',c:['Speisekarte','Atmosphäre','Kurzer Bestellweg']},
 {id:'stamore',s:[0,1,2],t:'App',k:'Digitale Stempelkarte · Wallet',u:'/projekt-stempelkarte-app',d:'Eine Stempelkarte für Apple und Google Wallet – ohne App, ohne Konto, im Look des jeweiligen Ladens.',c:['QR & NFC','Selbst stempeln','Portal für Inhaber']}
];

/* Live-Entwurf: Firmenname + Branche -> die Website entsteht vor den Augen */
const LV = [
 {id:'handwerk',b:'Handwerk',n:'Dein Handwerk',bg:'#1F4A48',ac:'#E3BF8C',pa:'#F3EEE4',ink:'#173533',c:'Gute Arbeit sieht man.',k:'Termin anfragen',nav:['Leistungen','Projekte','Kontakt'],f:'f-sans'},
 {id:'restaurant',b:'Restaurant',n:'Dein Restaurant',bg:'#9E2F26',ac:'#F6D58E',pa:'#FBF0DA',ink:'#8E241C',c:'Heute Abend? Bei uns.',k:'Tisch reservieren',nav:['Karte','Über uns','Reservieren'],f:'f-ital'},
 {id:'cafe',b:'Café',n:'Dein Café',bg:'#2F4A2C',ac:'#F4C4A5',pa:'#F8DCC8',ink:'#263D23',c:'Frisch gerührt. Jeden Morgen.',k:'Karte ansehen',nav:['Karte','Zum Mitnehmen','Kontakt'],f:'f-bold'},
 {id:'beauty',b:'Beauty',n:'Deine Kosmetik',bg:'#96492F',ac:'#FAD9C6',pa:'#F8E8DE',ink:'#7A3720',c:'Eine Stunde nur für deine Haut.',k:'Termin buchen',nav:['Behandlungen','Preise','Termin'],f:'f-serif'},
 {id:'studio',b:'Studio',n:'Dein Studio',bg:'#4B3D32',ac:'#E9D9C2',pa:'#EFE8DC',ink:'#3A2E25',c:'Stärker werden. In Ruhe.',k:'Kurs buchen',nav:['Kurse','Studio','Preise'],f:'f-light'}
];
const lvRoot = document.getElementById('top'), lvBg = document.getElementById('lvBg'), lvName = document.getElementById('lvName'), lvChips = document.getElementById('lvChips'), lvUrl = document.getElementById('lvUrl');
const lvSites = [...document.querySelectorAll('[data-site]')];
let lvI = 0, lvAuto = !reduce, lvSeen = true, lvReady = false;
lvChips.innerHTML = LV.map((w,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===0}">${w.b}</button>`).join('');
lvSites.forEach(s=>s.querySelector('.lv-pics').innerHTML = LV.map((w,i)=>`<img src="img/live/${w.id}.webp?v=1" alt="" data-w="${w.id}" decoding="async"${i?' loading="lazy"':' class="on"'}>`).join(''));
const lvText = () => lvName.value.trim() || LV[lvI].n;
/* Schrift so groß wie möglich, ohne dass ein Wort bricht oder der Text überläuft */
const lvFit = el => { const max = el.clientWidth; let s = Math.min(max * .27, 120); el.style.fontSize = s+'px';
  const lim = el.closest('.lv-site').clientHeight * (el.closest('.lv-phone') ? .26 : isMobile ? .3 : .42);
  while (s > 13 && ([...el.children].some(o=>o.offsetWidth > max) || el.offsetHeight > lim)) { s *= .93; el.style.fontSize = s+'px'; } };
function lvWrite(anim){ const t = lvText(), w = LV[lvI];
  lvSites.forEach(s=>{ const el = s.querySelector('.lv-title');
    el.innerHTML = ''; t.split(/\s+/).forEach((word,k)=>{ if (k) el.append(' '); const o = document.createElement('span'); o.className = 'lw';
      [...word].forEach(ch=>{ const c = document.createElement('i'); c.textContent = ch; o.append(c); }); el.append(o); });
    lvFit(el);
    if (anim && !reduce) [...el.querySelectorAll('i')].forEach((c,n)=>c.animate([{transform:'translateY(105%)'},{transform:'none'}],{duration:700,delay:120+n*22,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})); });
  lvUrl.textContent = lvName.value.trim() ? 'Vorschau · '+t : 'So könnte es aussehen'; }
function lvShow(i, from){ lvI = i; const w = LV[i];
  lvRoot.style.setProperty('--ac', w.ac);
  lvChips.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed', k===i));
  { const b = lvChips.children[i]; lvChips.scrollTo({left:b.offsetLeft-lvChips.offsetLeft-60,behavior:reduce?'auto':'smooth'}); }
  lvSites.forEach(s=>{ s.style.setProperty('--pa', w.pa); s.style.setProperty('--ink', w.ink); s.className = 'lv-site '+w.f;
    s.querySelectorAll('.lv-pics img').forEach((im,k)=>{ const on = k===i; if (on){ im.loading='eager'; im.classList.remove('was'); im.classList.add('on'); } else { im.classList.toggle('was', im.classList.contains('on')); im.classList.remove('on'); } });
    s.querySelector('.lv-claim').textContent = w.c; s.querySelector('.lv-btn').textContent = w.k;
    const n = s.querySelector('.lv-nav'); if (n) n.innerHTML = w.nav.map(x=>`<span>${x}</span>`).join(''); });
  if (!reduce && from){ const r = lvRoot.getBoundingClientRect(), x = from.left+from.width/2-r.left, y = from.top+from.height/2-r.top, R = Math.hypot(Math.max(x,r.width-x), Math.max(y,r.height-y));
    const d = document.createElement('div'); d.style.background = w.bg; lvBg.append(d);
    d.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${R}px at ${x}px ${y}px)`}],{duration:1100,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).finished.then(()=>{ lvBg.style.background = w.bg; d.remove(); }).catch(()=>d.remove());
  } else lvBg.style.background = w.bg;
  lvWrite(!!from); }
const lvStop = () => { lvAuto = false; };
lvChips.addEventListener('click', e=>{ const b = e.target.closest('button'); if (!b) return; lvStop(); lvShow(+b.dataset.i, b.getBoundingClientRect()); });
lvName.addEventListener('focus', lvStop);
lvName.addEventListener('input', ()=>{ lvStop(); lvWrite(false); });
document.getElementById('lvForm').addEventListener('submit', e=>{ e.preventDefault(); lvName.blur(); });
/* Anfrage: Firma und Branche gleich ins Formular übernehmen */
document.getElementById('lvGo').addEventListener('click', ()=>{ const n = lvName.value.trim(); if (!n) return; const f = document.querySelector('.ct-form');
  const u = f.elements.unternehmen, m = f.elements.nachricht; u.value = n+' · '+LV[lvI].b;
  if (!m.value.trim() || m.dataset.auto){ m.value = `Ich habe den Live-Entwurf für „${n}“ ausprobiert und möchte wissen, wie meine Website aussehen könnte.`; m.dataset.auto = 1; } });
/* Persönlicher Link: /#entwurf=Firmenname;handwerk */
{ const h = /^#entwurf=([^;]*);?(\w*)/.exec(location.hash); if (h){ try { lvName.value = decodeURIComponent(h[1].replace(/\+/g,' ')).slice(0,28); } catch(_){} const k = LV.findIndex(w=>w.id===h[2]); if (k>=0) lvI = k; lvStop(); } }
lvShow(lvI);
addEventListener('resize', ()=>lvWrite(false));
document.fonts && document.fonts.ready.then(()=>lvWrite(false));
new IntersectionObserver(es=>es.forEach(e=>lvSeen = e.isIntersecting),{threshold:.3}).observe(lvRoot);
setInterval(()=>{ if (lvAuto && lvReady && lvSeen && !document.hidden){ const i = (lvI+1)%LV.length; lvShow(i, lvChips.children[i].getBoundingClientRect()); } }, 3800);
if (!touch && !reduce){ const t = document.getElementById('lvTilt');
  lvRoot.addEventListener('pointermove', e=>{ t.style.transform = `rotateY(${(e.clientX/innerWidth-.5)*9}deg) rotateX(${-(e.clientY/innerHeight-.5)*6}deg)`; });
  lvRoot.addEventListener('pointerleave', ()=>t.style.transform = ''); }
window.__heroIn = () => { lvReady = true; };

/* Websites */
const webTrack = document.getElementById('webTrack');
webTrack.innerHTML = WEB.map(w=>`<article class="wcase">
  <div class="stage"><div class="laptop"><div class="screen">${w.s.map(i=>`<img src="img/web/${w.id}-d${i}.webp?v=9" srcset="img/web/${w.id}-d${i}-720.webp?v=9 720w, img/web/${w.id}-d${i}.webp?v=9 1440w" sizes="(max-width: 900px) 82vw, 70vw" alt="${w.t}-Website, Ansicht ${i+1}" loading="lazy" decoding="async"${i===0?' class="on"':''}>`).join('')}</div></div>
  <div class="phone"><div class="pscreen">${w.s.map(i=>`<img src="img/web/${w.id}-m${i}.webp?v=9" srcset="img/web/${w.id}-m${i}-300.webp?v=9 300w, img/web/${w.id}-m${i}.webp?v=9 600w" sizes="(max-width: 900px) 23vw, 14vw" alt="" loading="lazy" decoding="async"${i===0?' class="on"':''}>`).join('')}</div></div></div>
  <div class="wmeta"><div class="wm-h"><h3>${w.t}</h3><span>${w.k}</span></div><p class="wm-d">${w.d}</p><ul class="wm-c">${w.c.map(x=>`<li>${x}</li>`).join('')}</ul>${w.u?`<a class="wm-l" href="${w.u}">Projekt-Einblick</a>`:''}</div></article>`).join('');
/* Bildwechsel nur bei sichtbaren Websites, erst wenn das nächste Bild fertig geladen ist */
const seen = new Set();
const wio = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ seen.add(e.target); e.target.querySelectorAll('img').forEach(im=>im.loading='eager'); } else seen.delete(e.target); }),{rootMargin:'300px 0px'});
document.querySelectorAll('.wcase').forEach(w=>wio.observe(w));
let tick = 0;
setInterval(()=>{ if (reduce || document.hidden) return; tick++;
 seen.forEach(w=>w.querySelectorAll('.screen,.pscreen').forEach(sc=>{ const imgs=[...sc.querySelectorAll('img')]; const nx=imgs[tick%imgs.length];
   const show=()=>imgs.forEach(im=>im.classList.toggle('on', im===nx));
   (nx.complete && nx.naturalWidth) ? show() : (nx.decode ? nx.decode().then(show).catch(()=>{}) : null); })); }, 2800);

/* Marken */
const track = document.getElementById('prTrack');
track.innerHTML = P.map((p,i)=>`
 <button class="card" data-i="${i}" aria-label="Marke ${p.name} öffnen">
  <span class="card-no">${String(i+1).padStart(2,'0')}</span>
  <div class="card-img"><img src="img/t/${p.id}-0.webp?v=9" alt="${p.name} – ${p.kind}" decoding="async"><img class="alt" src="img/t/${p.id}-board.webp?v=9" alt="" decoding="async"><span class="card-open" aria-hidden="true">↗</span></div>
  <div class="card-meta"><span class="card-name">${p.name}</span><span class="card-kind">Konzeptmarke<br>${p.kind}</span></div>
 </button>`).join('') + `<div class="card-end"><p>Deine Marke als <em>nächstes</em>?</p><a href="#kontakt" class="btn">Projekt anfragen</a></div>`;

/* Feeds */
const feedTrack = document.getElementById('feedTrack');
feedTrack.innerHTML = P.map((p,i)=>`<button class="fcard" data-i="${i}" aria-label="Feed ${p.name} vergrößern"><img src="img/t/${p.id}-board.webp?v=9" alt="Beispiel-Feed ${p.name}, ${p.kind}" decoding="async"><span>${p.kind}</span></button>`).join('');

/* Feeds: PC = 3D-Bühne, die beim Scrollen Schritt für Schritt weiterdreht (CSS-Übergang, kein Dauer-Rechnen);
   Handy = natives Wischen mit Einrasten, die mittlere Pinnwand wird groß */
const lenisRef = () => window.__lenis && window.__lenis();
const fx = document.getElementById('fx'), ring = document.getElementById('fxRing');
if (reduce || !fx) document.documentElement.classList.add('no-fx');
else {
 const N = P.length, step = 360/N;
 ring.innerHTML = P.map((p,i)=>`<button class="fx-card" data-i="${i}" aria-label="Feed ${p.name} vergrößern"><img src="img/t/${p.id}-board.webp?v=9" alt="Beispiel-Feed ${p.name}, ${p.kind}" decoding="async"${i<2?'':' loading="lazy"'}><i></i></button>`).join('');
 const cards = [...ring.children];
 const nameEl=document.getElementById('fxName'), kindEl=document.getElementById('fxKind'), noEl=document.getElementById('fxNo'), cap=document.querySelector('.fx-cap'), bar=document.getElementById('fxBar');
 let last = -1;
 const setActive = a => { if (a === last) return; last = a; const p = P[a];
   noEl.textContent = String(a+1).padStart(2,'0')+' / '+String(N).padStart(2,'0'); nameEl.textContent = p.name; kindEl.textContent = 'Konzeptmarke · '+p.kind;
   cap.classList.remove('swap'); void cap.offsetWidth; cap.classList.add('swap');
   cards.forEach((c,i)=>{ const d = Math.abs(i-a); c.classList.toggle('on', d===0); c.classList.toggle('near', d===1); });
   bar.style.transform = `scaleX(${(a+1)/N})`; };
 if (touch) {
   document.documentElement.classList.add('fx-touch');
   let pend = false;
   const near = () => { pend = false; const mid = ring.scrollLeft + ring.clientWidth/2; let best = 0, bd = 1e9;
     cards.forEach((c,i)=>{ const d = Math.abs(c.offsetLeft + c.offsetWidth/2 - mid); if (d < bd){ bd = d; best = i; } }); setActive(best); };
   ring.addEventListener('scroll', ()=>{ if (!pend){ pend = true; requestAnimationFrame(near); } }, {passive:true});
   setActive(0);
 } else {
   fx.style.setProperty('--fxn', N-1);
   let R = 600;
   const place = a => { ring.style.transform = `translate3d(0,0,${-R}px) rotateY(${-a*step}deg)`; };
   const layout = () => { const fw = Math.min(innerWidth*.25, innerHeight*.52);
     ring.style.setProperty('--fw', fw+'px'); R = (fw/2)/Math.tan(Math.PI/N)*1.16;
     cards.forEach((c,i)=>c.style.transform = `rotateY(${i*step}deg) translateZ(${R}px)`); place(Math.max(0,last)); };
   layout(); addEventListener('resize', layout);
   const check = () => { const r = fx.getBoundingClientRect(), t = fx.offsetHeight - innerHeight; if (r.bottom < -200 || r.top > innerHeight + 200) return;
     const pr = t>0 ? Math.min(1, Math.max(0, -r.top/t)) : 0; const a = Math.min(N-1, Math.round(pr*(N-1))); if (a !== last){ setActive(a); place(a); } };
   if (lenisRef()) lenisRef().on('scroll', check); else addEventListener('scroll', check, {passive:true});
   setActive(0); place(0);
 }
 ring.addEventListener('click', e=>{ const c = e.target.closest('.fx-card'); if (c && !ring.dataset.moved) openLb(+c.dataset.i); });
}

/* Slider: Punkte + Pfeile, natives Wischen */
document.querySelectorAll('.slider').forEach(sl=>{
  const tr = sl.querySelector('.track'), items=[...tr.children], dots=sl.querySelector('.dots');
  dots.innerHTML = items.map(()=>'<i></i>').join('');
  const ds=[...dots.children];
  const current = () => { let best=0,bd=1e9; items.forEach((it,i)=>{ const d=Math.abs(it.getBoundingClientRect().left - tr.getBoundingClientRect().left - parseFloat(getComputedStyle(tr).paddingLeft)); if(d<bd){bd=d;best=i;} }); return best; };
  const upd = () => { const c=current(); ds.forEach((d,i)=>d.classList.toggle('on',i===c)); };
  tr.addEventListener('scroll', ()=>requestAnimationFrame(upd), {passive:true}); upd();
  const go = dir => { const c=Math.max(0,Math.min(items.length-1,current()+dir)); tr.scrollTo({left: items[c].offsetLeft - parseFloat(getComputedStyle(tr).paddingLeft), behavior:'smooth'}); };
  sl.querySelector('.prev').addEventListener('click',()=>go(-1));
  sl.querySelector('.next').addEventListener('click',()=>go(1));
  // Desktop: mit Maus ziehen
  if (!touch){ let down=false,sx=0,sl0=0,moved=false;
    tr.addEventListener('pointerdown',e=>{ if(e.pointerType!=='mouse')return; down=true;moved=false;sx=e.clientX;sl0=tr.scrollLeft;tr.style.scrollSnapType='none'; });
    addEventListener('pointermove',e=>{ if(!down)return; const dx=e.clientX-sx; if(Math.abs(dx)>6)moved=true; tr.scrollLeft=sl0-dx; });
    addEventListener('pointerup',()=>{ if(!down)return; down=false; tr.style.scrollSnapType=''; tr.dataset.moved=moved?'1':''; setTimeout(()=>tr.dataset.moved='',50); });
  }
});

/* Marken-Ansicht */
const sheet = document.getElementById('sheet'), panel = sheet.querySelector('.sh-panel');
let lastFocus;
function lock(on){ document.documentElement.style.overflow = on?'hidden':''; if(lenis){ on?lenis.stop():lenis.start(); } }
function openSheet(i){
 const p = P[i]; lastFocus = document.activeElement;
 panel.style.setProperty('--pc', p.bg); panel.style.setProperty('--pt', p.fg);
 document.getElementById('shKind').textContent = 'Konzeptmarke · ' + p.kind;
 document.getElementById('shTitle').textContent = p.name;
 document.getElementById('shText').textContent = p.text;
 document.getElementById('shTags').innerHTML = p.tags.map(t=>`<li>${t}</li>`).join('');
 let g = `<figure><img src="img/${p.id}-board.webp?v=9" alt="Feed-Pinnwand ${p.name}"></figure>`;
 for (let k=0;k<p.n;k++) g += `<figure><img src="img/${p.id}-${k}.webp?v=9" alt="${p.name} Bild ${k+1}" loading="lazy"></figure>`;
 if (p.web) g += `<figure><img src="img/lap_u.webp?v=9" alt="Website von ${p.name}" loading="lazy"></figure>`;
 document.getElementById('shGal').innerHTML = g + `<p style="margin:26px 0"><a class="btn" href="/projekt-branding-${P[i].id}">Projekt-Einblick lesen</a></p>`;
 sheet.hidden = false; panel.scrollTop = 0; lock(true);
 requestAnimationFrame(()=>requestAnimationFrame(()=>sheet.classList.add('open')));
 const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{root:panel,threshold:.08});
 setTimeout(()=>panel.querySelectorAll('figure').forEach(f=>io.observe(f)),200);
 sheet.querySelector('.sh-close').focus({preventScroll:true});
}
function closeSheet(){ sheet.classList.remove('open'); setTimeout(()=>{ sheet.hidden=true; lock(false); lastFocus&&lastFocus.focus({preventScroll:true}); },650); }
track.addEventListener('click', e=>{ if(track.dataset.moved)return; const c=e.target.closest('.card'); if(c) openSheet(+c.dataset.i); });
sheet.querySelector('.sh-close').addEventListener('click', closeSheet);
sheet.querySelector('.sh-bg').addEventListener('click', closeSheet);

/* Lightbox für Feeds */
const lb = document.getElementById('lb'), lbTrack=document.getElementById('lbTrack'), lbCap=document.getElementById('lbCap');
lbTrack.innerHTML = P.map(p=>`<figure><img src="img/${p.id}-board.webp?v=9" alt="Beispiel-Feed ${p.name}" loading="lazy" decoding="async"></figure>`).join('');
function openLb(i){ lb.hidden=false; lock(true); requestAnimationFrame(()=>{ lbTrack.scrollLeft = i*lbTrack.clientWidth; setCap(); }); }
function setCap(){ const i=Math.round(lbTrack.scrollLeft/lbTrack.clientWidth); const p=P[i]; if(p) lbCap.textContent=`${p.name} · ${p.kind} · ${i+1}/${P.length}`; }
lbTrack.addEventListener('scroll',()=>requestAnimationFrame(setCap),{passive:true});
function closeLb(){ lb.hidden=true; lock(false); }
feedTrack.addEventListener('click', e=>{ if(feedTrack.dataset.moved)return; const c=e.target.closest('.fcard'); if(c) openLb(+c.dataset.i); });
lb.querySelector('.lb-close').addEventListener('click', closeLb);
lb.addEventListener('click', e=>{ if(e.target===lb||e.target.tagName==='FIGURE') closeLb(); });
addEventListener('keydown', e=>{ if(e.key==='Escape'){ if(!lb.hidden) closeLb(); else if(!sheet.hidden) closeSheet(); }
  if(!lb.hidden && (e.key==='ArrowRight'||e.key==='ArrowLeft')) lbTrack.scrollBy({left:(e.key==='ArrowRight'?1:-1)*lbTrack.clientWidth,behavior:'smooth'}); });

/* Menü */
const burger = document.querySelector('.burger');
burger.addEventListener('click', ()=>{ const o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o?'Menü schließen':'Menü öffnen'); const m=document.querySelector('.menu'); m.setAttribute('aria-hidden', !o); m.inert=!o; });
document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>{ document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded',false); const m=document.querySelector('.menu'); m.setAttribute('aria-hidden',true); m.inert=true; }));

/* Statement */
const st = document.querySelector('[data-words]');
st.innerHTML = st.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');

/* Leistungen: Bild folgt der Maus (nur Desktop) */
const fl = document.querySelector('.sv-float'), flImg = fl.querySelector('img');
if (!touch){ let fx=0,fy=0,tx=0,ty=0;
 document.querySelectorAll('.sv-list li').forEach(li=>{ li.addEventListener('mouseenter',()=>{ flImg.src=li.dataset.img; fl.classList.add('on'); }); li.addEventListener('mouseleave',()=>fl.classList.remove('on')); });
 addEventListener('mousemove', e=>{ tx=e.clientX+150; ty=e.clientY; });
 (function loop(){ fx+=(tx-fx)*.12; fy+=(ty-fy)*.12; fl.style.left=fx+'px'; fl.style.top=fy+'px'; requestAnimationFrame(loop); })();
}

/* Nav */
const nav = document.querySelector('.nav'); let lastY = 0; nav.classList.toggle('on-dark', scrollY<=40);
function onScroll(y){ nav.classList.toggle('scrolled', y>40); nav.classList.toggle('on-dark', y<=40); nav.classList.toggle('hide', y>lastY && y>600 && !document.body.classList.contains('menu-open')); lastY = y; }

/* Lenis nur am PC – auf dem Handy natives Scrollen */
let lenis = null; window.__lenis = () => lenis;
if (!reduce && !touch && window.Lenis){
 lenis = new Lenis({lerp:.1, smoothWheel:true});
 lenis.on('scroll', ({scroll})=>{ onScroll(scroll); window.ScrollTrigger && ScrollTrigger.update(); });
 gsap.ticker.add(t=>lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0);
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{ const id=a.getAttribute('href'); if(id.length>1){ e.preventDefault(); lenis.scrollTo(id==='#top'?0:id,{offset:-70,duration:1.4}); } }));
} else { addEventListener('scroll',()=>onScroll(scrollY),{passive:true}); }

function intro(){
 document.body.classList.add('is-ready');
 if (reduce || !window.gsap){ const l=document.querySelector('.loader'); l&&l.remove(); lvReady=true; document.querySelectorAll('.reveal-up').forEach(e=>{e.style.opacity=1;e.style.transform='none'}); return; }
 gsap.registerPlugin(ScrollTrigger);
 const tl = gsap.timeline({defaults:{ease:'expo.out'}}); tl.timeScale(1.5);
 tl.to('.ring circle',{strokeDashoffset:0,duration:.7,ease:'power2.inOut'})
   .to('.loader-mono',{opacity:1,scale:1,duration:.5},'-=.4')
   .to('.loader-word',{opacity:.8,duration:.4},'-=.3')
   .to('.loader',{clipPath:'inset(0 0 100% 0)',duration:.8,ease:'expo.inOut'},'+=.1')
   .set('.loader',{display:'none'})
   .add(()=>window.__heroIn && window.__heroIn(),'-=.55')
   .from('.h1 .line>span',{yPercent:110,duration:1.1,stagger:.08},'-=.35')
   .to('.hero .reveal-up',{opacity:1,y:0,duration:1,stagger:.08},'-=.9');
 scrollFx();
}
function scrollFx(){
 const words = gsap.utils.toArray('.st-text .w');
 ScrollTrigger.create({trigger:'.st-text',start:'top 85%',end:'bottom 50%',scrub:true,onUpdate:s=>{ const n=Math.round(s.progress*words.length); words.forEach((w,i)=>w.style.opacity=i<n?1:.14); }});
 gsap.from('.st-sign',{opacity:0,y:30,duration:1.2,scrollTrigger:{trigger:'.st-sign',start:'top 92%'}});
 gsap.utils.toArray('.h2').forEach(h=>gsap.from(h,{yPercent:30,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 90%'}}));
 gsap.utils.toArray('.slider').forEach(t=>gsap.from(t,{opacity:0,y:40,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:t,start:'top 90%'}}));
 gsap.from('.std-grid li',{opacity:0,y:40,stagger:.07,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:'.std-grid',start:'top 88%'}});
 gsap.from('.std-for',{opacity:0,y:24,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:'.std-for',start:'top 94%'}});
 gsap.from('.sv-list li',{opacity:0,y:40,stagger:.1,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:'.sv-list',start:'top 88%'}});
 const line = document.querySelector('.pc-line'); const steps = gsap.utils.toArray('.pc-steps li');
 const setLine = () => { const ol = document.querySelector('.pc-steps'); const r = ol.getBoundingClientRect(), pr = document.querySelector('.process').getBoundingClientRect();
   if (isMobile){ line.style.top=(r.top-pr.top+10)+'px'; line.style.height=(r.height-20)+'px'; } else { line.style.top=(r.top-pr.top+6)+'px'; } };
 setLine(); addEventListener('resize',setLine);
 gsap.to('.pc-line span',{[isMobile?'scaleY':'scaleX']:1,ease:'none',scrollTrigger:{trigger:'.pc-steps',start:'top 80%',end:'bottom 60%',scrub:true,onUpdate:s=>steps.forEach((li,i)=>li.classList.toggle('on',s.progress>=i/(steps.length-1)-.02))}});
 gsap.from('.ct-title .line>span',{yPercent:110,duration:1.2,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'.contact',start:'top 75%'}});
 gsap.from('.contact .seal',{opacity:0,scale:.7,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.contact',start:'top 80%'}});
}
/* Nicht auf alle Bilder warten: Start, sobald die Schriften da sind (höchstens 1 s) */
Promise.race([document.fonts ? document.fonts.ready : 0, new Promise(r=>setTimeout(r,1000))]).then(intro);
addEventListener('load',()=>window.ScrollTrigger && ScrollTrigger.refresh());
document.fonts && document.fonts.ready.then(()=>window.ScrollTrigger && ScrollTrigger.refresh());
})();

/* Kontaktformular (Netlify Forms) */
(()=>{const f=document.querySelector('.ct-form'); if(!f) return;
 const err=f.querySelector('.cf-err'), ok=f.querySelector('.cf-ok'), btn=f.querySelector('.cf-send');
 f.addEventListener('submit',async e=>{e.preventDefault(); err.textContent='';
  const bad=[...f.querySelectorAll('[required]')].filter(x=>x.type==='checkbox'?!x.checked:!x.value.trim()||(x.type==='email'&&!/^\S+@\S+\.\S+$/.test(x.value)));
  f.querySelectorAll('.cf-f').forEach(l=>l.classList.remove('bad')); bad.forEach(x=>x.closest('.cf-f')&&x.closest('.cf-f').classList.add('bad'));
  if(bad.length){err.textContent='Bitte fülle alle Pflichtfelder aus und bestätige den Datenschutz-Hinweis.'; return;}
  btn.disabled=true; btn.textContent='Wird gesendet …';
  try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});
   if(!r.ok) throw 0; [...f.children].forEach(c=>{if(c!==ok)c.hidden=true}); ok.hidden=false; dispatchEvent(new Event('jh:anfrage'));}
  catch(_){err.textContent='Das hat leider nicht geklappt. Schreib mir gern direkt an info@jenniferhawranekdigitalatelier.de.'; btn.disabled=false; btn.textContent='Anfrage senden';}
 });})();
