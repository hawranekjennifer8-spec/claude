(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(pointer: coarse)').matches;
const isMobile = matchMedia('(max-width: 900px)').matches;
const P = [
 {id:'pflege',name:'pflege Nº 01',kind:'Hautpflege',bg:'#A9573C',fg:'#F8E6DA',n:8,
  text:'Aprikose, Nektar und Terrakotta Ton in Ton. Glas, Tiegel und Tube mit direkt gedrucktem Logo – die Pflege wird zur Frucht, aus der sie kommt.',
  tags:['Logo','Verpackungsdesign','Texturen','Feed']},
 {id:'pilates',name:'pilates Nº 03',kind:'Reformer-Studio',bg:'#2E2620',fg:'#EDE7DD',n:4,
  text:'Stein, Hafer und Espresso. Ein exklusives Pilates-Studio, das so ruhig wirkt wie die Stunde selbst.',
  tags:['Logo','Studio-Ausstattung','Textilien','Feed']},
 {id:'wein',name:'wein Nº6',kind:'Weinbar',bg:'#8C1C2E',fg:'#F7C9D2',n:6,
  text:'Weinrot, Puderrosa und eine Wellenlinie. Eine Weinbar für junge Leute, mit Blitzlicht, Snacks und Etiketten, die man fotografieren will.',
  tags:['Logo & Muster','Etiketten','Merch & Papier','Feed']},
 {id:'usucha',name:'usucha',kind:'Matcha-Café',bg:'#2F4A2C',fg:'#F6E3D6',n:6,web:true,
  text:'Ein Matcha-Café für junge Leute: Tannengrün und Pfirsich, Wellen auf jedem Becher, Studio-Blitz statt Hochglanz. Dazu eine Website, auf der man den Matcha fast schmeckt.',
  tags:['Logo','Farbwelt','Becher & Verpackung','Website','Feed']},
 {id:'espresso',name:'espresso',kind:'Espressobar',bg:'#3A2418',fg:'#EFE2D0',n:4,
  text:'Brauntöne, ein Siegel-Logo und feine Streifen. Eine Bar, die schon nach dem ersten Schluck aussieht.',
  tags:['Logo & Siegel','Becher','Kaffeetüte','Feed']},
 {id:'omakase',name:'omakase',kind:'Sushi-Restaurant',bg:'#2A2522',fg:'#EDE4D6',n:5,
  text:'Ein Kreis in Zinnober, Hinoki-Holz und warmes Licht am Tresen. Ruhig, edel und ganz auf das Essen konzentriert.',
  tags:['Logo','Geschirr & Becher','Eingang','Feed']},
 {id:'everything',name:'everything',kind:'Bagel-Bäckerei',bg:'#C8642B',fg:'#FBF0E2',n:5,
  text:'Sesam, Mohn und gute Laune: eine Bäckerei mit Bagel-Siegel, Punkt-Papier und Bechern in Orange.',
  tags:['Logo','Tüte & Papier','Becher','Feed']},
 {id:'altaglio',name:'al taglio',kind:'Pizzeria',bg:'#B23A2E',fg:'#F7E7C8',n:5,
  text:'Rot-weiße Streifen, ein Stück auf die Hand und Boxen zum Mitnehmen. Italienisch, aber jung.',
  tags:['Logo','Pizzakarton','Tüte','Feed']},
 {id:'tacos',name:'tacos Nº 02',kind:'Taquería',bg:'#B5482B',fg:'#F2E3C6',n:5,
  text:'Chili, Limette, Masa. Eine Taquería, die laut, warm und zum Teilen ist – mit Papier, Becher und Sticker, die man sofort wiedererkennt.',
  tags:['Logo','Verpackung','Muster','Feed']}
];
const WEB = [
 {id:'stamore',s:[0,1,2],t:'App',k:'Digitale Stempelkarte · Wallet',u:'/projekt-stempelkarte-app',d:'Eine Stempelkarte für Apple und Google Wallet – ohne App, ohne Konto, im Look des jeweiligen Ladens.',c:['QR & NFC','Selbst stempeln','Portal für Inhaber']},
 {id:'luminoso',s:[0,1,2],t:'Schmuck',k:'Onlineshop · Gold & Silber',u:'/projekt-schmuck-onlineshop',d:'Edel wirken, Feingehalte verständlich erklären und Geschenk-Käufern schnell das passende Stück zeigen.',c:['Geschenke nach Budget','Materialkunde','Gewährleistungs-Hinweis']},
 {id:'magnifio',s:[0,2,3],t:'Mode',k:'Onlineshop · Damenmode',u:'/projekt-mode-onlineshop',d:'Wie ein Modemagazin wirken – und trotzdem in wenigen Wischbewegungen zum Lieblingsteil führen.',c:['Editorial-Startseite','Wischbare Looks','Rabatt an der Kasse']},
 {id:'zoia',s:[0,1],t:'Kinder',k:'Onlineshop · Spielzeug & Geschenke',u:'/projekt-kinder-onlineshop',d:'Herzlich statt bunt: Geschenkideen nach Anlass und die Namensgravur in drei einfachen Schritten.',c:['Geschenke nach Anlass','Gravur in 3 Schritten','Widerruf getestet']},
 {id:'graziella',s:[0,1],t:'Ristorante',k:'Sizilianische Küche · Reservierung',u:'/projekt-restaurant-website',d:'Lust auf den Abend machen – und Reservierungen so vollständig annehmen, dass das Team nicht nachfragen muss.',c:['Hero-Video','Speisekarte als Text','Reservierung mit Gruppenregeln']},
 {id:'elisa',s:[0,1],t:'Pizzeria',k:'Website-Entwurf · Speisekarte',u:'',d:'Ein Entwurf, der zeigt, wie eine Pizzeria online aussehen kann: Karte, Atmosphäre und der kürzeste Weg zur Bestellung.',c:['Speisekarte','Atmosphäre','Kurzer Bestellweg']}
];

/* Marken */
const track = document.getElementById('prTrack');
const hov = matchMedia('(hover:hover)').matches;
track.innerHTML = P.map((p,i)=>`
 <button class="card" data-i="${i}" aria-label="Marke ${p.name} öffnen">
  <span class="card-no">${String(i+1).padStart(2,'0')}</span>
  <div class="card-img"><img src="img/t/${p.id}-0.webp?v=9" alt="${p.name} – ${p.kind}" width="600" height="750" loading="lazy" decoding="async">${hov?`<img class="alt" src="img/t/${p.id}-board.webp?v=9" alt="" width="600" height="750" loading="lazy" decoding="async">`:''}<span class="card-open" aria-hidden="true">↗</span></div>
  <div class="card-meta"><span class="card-name">${p.name}</span><span class="card-kind">Konzeptmarke<br>${p.kind}</span></div>
 </button>`).join('') + `<div class="card-end"><p>Deine Marke als <em>nächstes</em>?</p><a href="#kontakt" class="btn">Projekt anfragen</a></div>`;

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
lb.querySelector('.lb-close').addEventListener('click', closeLb);
lb.addEventListener('click', e=>{ if(e.target===lb||e.target.tagName==='FIGURE') closeLb(); });
addEventListener('keydown', e=>{ if(e.key==='Escape'){ if(!lb.hidden) closeLb(); else if(!sheet.hidden) closeSheet(); }
  if(!lb.hidden && (e.key==='ArrowRight'||e.key==='ArrowLeft')) lbTrack.scrollBy({left:(e.key==='ArrowRight'?1:-1)*lbTrack.clientWidth,behavior:'smooth'}); });

/* Menü */
const burger = document.querySelector('.burger');
burger.addEventListener('click', ()=>{ const o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o?'Menü schließen':'Menü öffnen'); const m=document.querySelector('.menu'); m.setAttribute('aria-hidden', !o); m.inert=!o; });
document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>{ document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded',false); const m=document.querySelector('.menu'); m.setAttribute('aria-hidden',true); m.inert=true; }));

/* Nav */
const nav = document.querySelector('.nav'); let lastY = 0; nav.classList.toggle('in-hero', scrollY<innerHeight);
function onScroll(y){ const he = document.getElementById('top').offsetHeight-80; nav.classList.toggle('scrolled', y>he); nav.classList.toggle('in-hero', y<=he); nav.classList.toggle('hide', y>lastY && y>he+500 && !document.body.classList.contains('menu-open')); lastY = y; }

/* Lenis nur am PC – auf dem Handy natives Scrollen */
let lenis = null; window.__lenis = () => lenis;
if (!reduce && !touch && window.Lenis){
 lenis = new Lenis({lerp:.1, smoothWheel:true});
 lenis.on('scroll', ({scroll})=>{ onScroll(scroll); window.ScrollTrigger && ScrollTrigger.update(); });
 gsap.ticker.add(t=>lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0);
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{ const id=a.getAttribute('href'); if(id.length>1){ e.preventDefault(); lenis.scrollTo(id==='#top'?0:id,{offset:id==='#arbeiten'||id==='#feeds'?2:-70,duration:1.4}); } }));
} else { addEventListener('scroll',()=>onScroll(scrollY),{passive:true}); }

function intro(){
 document.body.classList.add('is-ready');
 if (reduce || !window.gsap){ const l=document.querySelector('.loader'); l&&l.remove(); window.__buehne&&__buehne.start(); document.body.classList.add('kino-on'); document.querySelectorAll('.reveal-up').forEach(e=>{e.style.opacity=1;e.style.transform='none'}); return; }
 gsap.registerPlugin(ScrollTrigger);
 const tl = gsap.timeline({defaults:{ease:'expo.out'}}); tl.timeScale(1.35);
 tl.to('.lg-r',{strokeDashoffset:0,duration:1.5,ease:'power2.inOut'})
   .to('.lg-m',{opacity:1,y:0,duration:1.1},'-=.75').to('.lg-a',{opacity:1,y:0,duration:.9},'-=.7').to('.lg-b',{opacity:1,duration:1},'-=.6')
   .to('.loader',{opacity:0,duration:.7,ease:'power2.inOut'},'+=.35')
   .add(()=>{ window.__buehne&&__buehne.start(); },'-=.75')
   .set('.loader',{display:'none'}).add(()=>document.body.classList.add('kino-on'),'-=.35');
 scrollFx();
}
function scrollFx(){
 gsap.utils.toArray('.h2').forEach(h=>gsap.from(h,{yPercent:30,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 90%'}}));
 gsap.utils.toArray('.slider').forEach(t=>gsap.from(t,{opacity:0,y:40,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:t,start:'top 90%'}}));
 gsap.from('.std-grid li',{opacity:0,y:40,stagger:.07,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:'.std-grid',start:'top 88%'}});
 gsap.from('.std-for',{opacity:0,y:24,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:'.std-for',start:'top 94%'}});
 gsap.from('.b2 li',{opacity:0,y:36,'--l':0,stagger:.12,duration:1.1,ease:'expo.out',clearProps:'all',scrollTrigger:{trigger:'.b2 ul',start:'top 84%'}});
 const line = document.querySelector('.pc-line'); const steps = gsap.utils.toArray('.pc-steps li');
 const setLine = () => { const ol = document.querySelector('.pc-steps'); const r = ol.getBoundingClientRect(), pr = document.querySelector('.process').getBoundingClientRect();
   if (isMobile){ line.style.top=(r.top-pr.top+10)+'px'; line.style.height=(r.height-20)+'px'; } else { line.style.top=(r.top-pr.top+6)+'px'; } };
 setLine(); addEventListener('resize',setLine);
 gsap.to('.pc-line span',{[isMobile?'scaleY':'scaleX']:1,ease:'none',scrollTrigger:{trigger:'.pc-steps',start:'top 80%',end:'bottom 60%',scrub:true,onUpdate:s=>steps.forEach((li,i)=>li.classList.toggle('on',s.progress>=i/(steps.length-1)-.02))}});
 gsap.from('.ct-title .line>span',{yPercent:110,duration:1.2,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'.contact',start:'top 75%'}});
 gsap.from('.contact .seal',{opacity:0,scale:.7,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.contact',start:'top 80%'}});
}
/* Nicht auf alle Bilder warten: Start, sobald die Schriften da sind (höchstens 1 s) */
Promise.race([new Promise(r=>addEventListener('jh:buehne',r,{once:true})), new Promise(r=>setTimeout(r,2600))]).then(intro);
addEventListener('load',()=>window.ScrollTrigger && ScrollTrigger.refresh());
document.fonts && document.fonts.ready.then(()=>window.ScrollTrigger && ScrollTrigger.refresh());
})();

/* Kontaktformular (Netlify Forms) */
(()=>{const f=document.querySelector('.ct-form'); if(!f) return;
 const err=f.querySelector('.cf-err'), ok=f.querySelector('.cf-ok'), btn=f.querySelector('.cf-send');
 /* Aus „Website überarbeiten“ kommend: Thema vorwählen */
 if(new URLSearchParams(location.search).get('thema')==='ueberarbeiten'){f.thema.value='Website überarbeiten'; f.nachricht.placeholder='Link zu deiner Website und was dich daran stört. Stichworte reichen.';}
 f.addEventListener('submit',async e=>{e.preventDefault(); if(btn.disabled) return; err.textContent='';
  const bad=[...f.querySelectorAll('[required]')].filter(x=>x.type==='checkbox'?!x.checked:!x.value.trim()||(x.type==='email'&&!/^\S+@\S+\.\S+$/.test(x.value)));
  f.querySelectorAll('.cf-f').forEach(l=>l.classList.remove('bad')); bad.forEach(x=>x.closest('.cf-f')&&x.closest('.cf-f').classList.add('bad'));
  if(bad.length){err.textContent='Bitte fülle alle Pflichtfelder aus und bestätige den Datenschutz-Hinweis.'; return;}
  btn.disabled=true; btn.style.width=btn.offsetWidth+'px'; void btn.offsetWidth; btn.classList.add('is-busy'); btn.setAttribute('aria-label','Wird gesendet'); btn.setAttribute('aria-busy','true');
  try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});
   if(!r.ok) throw 0; [...f.children].forEach(c=>{if(c!==ok)c.hidden=true});
   /* Siegel: Kreis zieht sich, das echte Monogramm wird freigelegt */
   const s=document.createElement('div'); s.className='cf-siegel'; s.setAttribute('aria-hidden','true'); s.innerHTML='<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="58"/></svg><img src="img/mono-cream.png" alt="" width="156" height="129">';
   ok.before(s); ok.hidden=false; ok.tabIndex=-1; ok.focus({preventScroll:true}); s.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}); dispatchEvent(new Event('jh:anfrage'));}
  catch(_){err.textContent='Das hat leider nicht geklappt. Schreib mir gern direkt an info@jenniferhawranekdigitalatelier.de.'; btn.disabled=false; btn.classList.remove('is-busy'); btn.style.width=''; btn.removeAttribute('aria-label'); btn.removeAttribute('aria-busy');}
 });})();
