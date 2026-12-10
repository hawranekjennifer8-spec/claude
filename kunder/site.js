(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mob = () => matchMedia('(max-width: 900px)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* Daten: Namen und Beschreibungen wörtlich von kunder-confiserie.de */
  const HERO = [
    ['blutorange-vanille', 'Blutorange Vanille', 'Gegensätze ziehen sich an: Gelierter, fruchtig-saurer Blutorangensaft auf einem zarten Vanilletrüffel-Taler in Zartbitterschokolade.', '60 % Kakaoanteil'],
    ['madame-pompadour', 'Toffee Trüffel', 'Eine Toffee-Sahne-Vollmilch-Trüffelfüllung in Zartbitterschokolade, von Hand versehen mit einem Krönchen aus Vollmilchschokolade – Madame hätte sie geliebt.', '60 % Kakaoanteil'],
    ['bourbon-cassis', 'Bourbon Cassis', 'Schmackhaft-würziges Fruchtmark der Schwarzen Johannisbeere auf Vanille-Trüffelfüllung, überzogen mit Vollmilchschokolade.', '30 % Kakaoanteil'],
    ['pralilie', 'Pralilie', 'Eine echte Wiesbadenerin: Die mit der Lilie aus dem Stadtwappen verzierte Praline versteckt unter ihrem zartbitteren Schokoladenmantel ein delikates Riesling-Feigenmus.', '60 % Kakaoanteil'],
    ['fleur-de-sel-caramel', 'Fleur de Sel Caramel', 'Helle Trüffelcreme mit duftigem Karamell und einer Prise Meersalz in Vollmilchschokolade.', '30 % Kakaoanteil'],
    ['marzipanherz', 'Marzipanherz', 'Feinstes Lübecker Marzipan in einem Mantel aus knackiger Zartbitterschokolade, dekoriert mit einer ganzen Mandel und Vollmilchschokolade.', '60 % Kakaoanteil'],
    ['engadiner-nuss', 'Engadiner Nuss', 'Gianduja-Trüffel mit einer halben französischen Walnuss in Vollmilchschokolade.', '30 % Kakaoanteil']
  ];
  const THEKE = [
    ['amarena-kirschherzen', 'Amarena Kirschherzen', 'Feinster Nougat umhüllt eine Amarenakirsche – Liebe auf den ersten Blick.', 'vm', '30 %'],
    ['apfelwein-trueffel', 'Apfelwein Trüffel', 'Weiße Vanillecanache mit echtem Hessischen Apfelwein, umhüllt von weißer Schokolade und feinen Mandelflocken.', 'ws', 'weiß'],
    ['bourbon-vanille', 'Bourbon Vanille', 'Feinste Bourbon-Vanille in einer Trüffelcreme mit weißer Schokolade in kräftiger Zartbitter-Hülle.', 'zb', '60 %'],
    ['caipirinha-trueffel', 'Caipirinha-Trüffel', 'Weiße Trüffelfüllung, mit Limettensaft und Rum abgeschmeckt, in weißer Schokolade und einem Mantel aus Zuckerkristallen.', 'ws', 'weiß'],
    ['campari-orange', 'Campari Orange', 'Elegant dekorierte, weiße Praline mit halbflüssiger Füllung, abgeschmeckt mit italienischem Bitter-Aperitif und Orangensaft.', 'ws', 'weiß'],
    ['creme-brulee', 'Creme Brulee', 'Vanillesahne und aromatisches Karamell, umhüllt von weißer Schokolade und einem Topping aus braunem Kandis.', 'ws', 'weiß'],
    ['creme-maracuja', 'Creme Maracuja', 'Canache-Füllung mit exotisch-frischer Maracujanote in weißer Schokolade und einem stilvollen Dekor.', 'ws', 'weiß'],
    ['holunder-fruchtpraline', 'Holunder Fruchtpraline', 'Die Vollmilch-Schokoladenhülle umschließt eine Trüffelfüllung aus Sahne, Butter und Holundermark.', 'vm', '30 %'],
    ['macadamia-nougat', 'Macadamia Nougat', 'Die Königin der Nüsse in einem Bett aus feinstem Nuss-Nougat, umschlossen von Vollmilchschokolade.', 'vm', '30 %'],
    ['nougat-crunch-herzen', 'Nougat Crunch Herzen', 'Nuss-Nougatfüllung mit Krokantsplittern in Vollmilchschokolade, gekrönt von einem Dragee-Herzchen.', 'vm', '30 %'],
    ['pistazien-nougat', 'Pistazien Nougat', 'Haselnussnougat mit Pistazien in einem Mantel aus weißer Schokolade, dekoriert mit Vollmilchschokolade.', 'ws', 'weiß'],
    ['rieslingtrueffel', 'Rieslingtrüffel', 'Ein Süßer mit regionalem Charme: Gezuckerter weißer Trüffel mit Riesling und feingehackten Mandeln.', 'ws', 'weiß'],
    ['teufelsbirnchen', 'TeufelsBirnchen®', 'Himmlische Williams-Christ-Füllung, überzogen mit Zartbitterschokolade. Erfunden im Hause Kunder.', 'zb', '60 %'],
    ['venus-bruestchen', 'VenusBrüstchen®', 'Verführerischer Pralinengenuss mit Chili und Zartbitterschokolade. Verboten gut.', 'zb', 'Zartbitter']
  ];
  const FRUCHT = [
    ['garten-erdbeeren', 'Erdbeeren', 'Ganze kandierte Erdbeeren mit fruchtig-frischem Geschmack, in weißer oder Zartbitterschokolade.'],
    ['garten-amarena-kirsch-drillinge', 'Amarena-Kirsch-Drillinge', 'Alle guten Dinge: drei saftige Amarenakirschen in weißer, Zartbitter- oder Vollmilchschokolade.'],
    ['exotisch-mango-streifen', 'Mangostreifen', 'Saftige Streifen aus vollreifen Mangos aus Thailand, in Vollmilch- oder Zartbitterschokolade.'],
    ['garten-aprikosen', 'Aprikosen', 'Ganze Früchte aus der Türkei mit natürlichem Geschmack, in weißer, Zartbitter- oder Vollmilchschokolade.'],
    ['exotisch-feigen', 'Feigen', 'Weiche, natursüße Feigenhälften aus der Türkei, in Vollmilch- oder Zartbitterschokolade.'],
    ['exotisch-orangen', 'Orangenschalen', 'Ein Klassiker: geschmacksintensive Orangenschalen aus italienischen Früchten.'],
    ['garten-kurpflaumen', 'Pflaumen', 'Sonnengereifte, entsteinte Pflaumen mit typisch fruchtigem Geschmack.'],
    ['exotisch-ananas', 'Ananas', 'Fruchtstücke aus vollreifen Ananas aus Thailand, fruchtig-intensiv.'],
    ['spezial-ingwer-blaetter', 'Ingwerblätter', 'Hauchzarte Scheibchen aus der australischen Ingwerwurzel in Zartbitterschokolade.'],
    ['spezial-cashew-kerne', 'Cashew-Kerne', 'Ganze, geröstete Cashew-Kerne in kleinen Platten aus Vollmilchschokolade.']
  ];

  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }); window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const goTo = sel => { const t = $(sel); if (!t) return; lenis ? lenis.scrollTo(t, { offset: -30 }) : t.scrollIntoView({ behavior: 'smooth' }); };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h.length > 1 && $(h)) { e.preventDefault(); closeMenu(); goTo(h); } }));

  /* Header, Fortschritt, Menü */
  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > 60); hdr.classList.toggle('up', y > 700 && y > last + 2 && !document.documentElement.classList.contains('menu-open'));
    if (bar) bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const mb = $('.menu-btn'), mn = $('.mnav');
  function closeMenu() { if (!mn || mn.hidden) return; mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('menu-open'); lenis && lenis.start(); }
  mb.addEventListener('click', () => { if (mn.hidden) { mn.hidden = false; mb.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('menu-open'); lenis && lenis.stop(); } else closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure,.pc,.fc,.slide')));
  }

  /* ---------- Hero: Pralinen-Karussell ---------- */
  const stage = $('#stage'), dots = $('#cDots'), N = HERO.length;
  stage.innerHTML = HERO.map((p, i) => `<button class="slide" type="button" data-i="${i}" aria-label="${p[1]} groß ansehen"><img src="img/h-${p[0]}.webp" alt="Praline ${p[1]}" width="1000" height="1000" ${i > 1 ? 'loading="lazy"' : ''} draggable="false"></button>`).join('');
  dots.innerHTML = HERO.map((p, i) => `<button type="button" role="tab" aria-label="${p[1]}"></button>`).join('');
  $('#pAll').textContent = String(N).padStart(2, '0');
  const slides = $$('.slide', stage), dotBtns = $$('button', dots);
  const heroList = HERO.map(p => ({ src: `img/h-${p[0]}.webp`, alt: 'Praline ' + p[1], cap: p[1] }));
  let k = 0, auto = null, touched = false;
  gsap.set(slides, { x: 0, y: 0, xPercent: -50, yPercent: -50 });
  const layout = () => {
    const spread = mob() ? 70 : 74;
    slides.forEach((s, i) => { let d = i - k; if (d > N / 2) d -= N; if (d < -N / 2) d += N;
      const a = Math.abs(d), on = d === 0;
      s.classList.toggle('on', on); s.tabIndex = on ? 0 : -1; s.setAttribute('aria-hidden', on ? 'false' : 'true');
      gsap.to(s, { xPercent: -50 + Math.sign(d) * Math.min(a, 1.4) * spread, yPercent: -50, scale: on ? 1 : .34, opacity: on ? 1 : a === 1 ? .55 : 0, zIndex: 10 - a, duration: rm ? 0 : .9, ease: 'expo.out', overwrite: true }); });
    dotBtns.forEach((b, i) => { b.setAttribute('aria-selected', i === k); b.classList.toggle('on', i === k); });
    const p = HERO[k];
    $('#pNo').textContent = String(k + 1).padStart(2, '0');
    const info = [$('#pName'), $('#pDesc'), $('#pCacao')];
    if (!rm) gsap.fromTo(info, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out', stagger: .05 });
    $('#pName').textContent = p[1]; $('#pDesc').textContent = p[2]; $('#pCacao').textContent = p[3];
  };
  const go = (d, user) => { k = (k + d + N) % N; layout(); if (user) stopAuto(); };
  const stopAuto = () => { touched = true; clearInterval(auto); };
  $('#cPrev').onclick = () => go(-1, 1); $('#cNext').onclick = () => go(1, 1);
  dotBtns.forEach((b, i) => b.onclick = () => { k = i; layout(); stopAuto(); });
  slides.forEach((s, i) => s.addEventListener('click', () => { if (moved) return; if (i === k) window.LB && LB.open(heroList, k); else { k = i; layout(); stopAuto(); } }));
  let x0 = null, moved = false; const car = $('#carousel');
  car.addEventListener('pointerdown', e => { x0 = e.clientX; moved = false; });
  car.addEventListener('pointermove', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 8) moved = true; });
  car.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1, 1); setTimeout(() => moved = false, 0); });
  car.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1, 1); if (e.key === 'ArrowLeft') go(-1, 1); });
  layout();
  if (!rm) auto = setInterval(() => { if (!touched && !document.hidden) go(1); }, 4200);
  addEventListener('resize', () => layout());

  /* ---------- Pralinen-Theke ---------- */
  const grid = $('#grid');
  grid.innerHTML = THEKE.map((p, i) => `<li class="pc" data-t="${p[3]}"><button type="button" data-i="${i}" aria-label="${p[1]} groß ansehen"><span class="pc-img"><img src="img/p-${p[0]}.webp" alt="Praline ${p[1]}" width="520" height="470" loading="lazy"></span><span class="pc-t"><b>${p[1]}</b><span>${p[2]}</span><i>${p[4] === 'weiß' ? 'Weiße Schokolade' : p[4] === 'Zartbitter' ? 'Zartbitter' : p[4] + ' Kakaoanteil'}</i></span></button></li>`).join('');
  const cards = $$('.pc', grid);
  const visible = () => cards.filter(c => !c.hidden);
  cards.forEach(c => c.querySelector('button').addEventListener('click', () => { const v = visible(); const list = v.map(x => { const p = THEKE[+x.querySelector('button').dataset.i]; return { src: `img/p-${p[0]}.webp`, alt: 'Praline ' + p[1], cap: p[1] }; }); LB.open(list, v.indexOf(c)); }));
  $$('.filters .f').forEach(b => b.addEventListener('click', () => {
    $$('.filters .f').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    const f = b.dataset.f;
    cards.forEach(c => c.hidden = !(f === 'all' || c.dataset.t === f));
    if (!rm) gsap.fromTo(visible(), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .7, ease: 'expo.out', stagger: .035 });
    ScrollTrigger.refresh();
  }));

  /* ---------- Früchte-Leiste ---------- */
  const fr = $('#frStrip');
  fr.innerHTML = FRUCHT.map((p, i) => `<figure class="fc" data-i="${i}"><span class="fc-img"><img src="img/f-${p[0]}.webp" alt="${p[1]} in Schokolade" width="720" height="580" loading="lazy" draggable="false"></span><figcaption><b>${p[1]}</b>${p[2]}</figcaption></figure>`).join('');
  const frList = FRUCHT.map(p => ({ src: `img/f-${p[0]}.webp`, alt: p[1] + ' in Schokolade', cap: p[1] }));
  const dragScroll = el => { let down = false, xs = 0, s0 = 0, mv = false;
    el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; mv = false; xs = e.clientX; s0 = el.scrollLeft; el.classList.add('drag'); });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - xs; if (Math.abs(dx) > 6) mv = true; el.scrollLeft = s0 - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; el.classList.remove('drag'); setTimeout(() => mv = false, 0); });
    el.addEventListener('click', e => { if (mv) { e.preventDefault(); e.stopPropagation(); } }, true); };
  dragScroll(fr);
  $$('.fc', fr).forEach((f, i) => { f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', FRUCHT[i][1] + ' groß ansehen');
    f.addEventListener('click', () => LB.open(frList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); f.click(); } }); });
  const step = () => (fr.querySelector('.fc')?.offsetWidth || 300) + 24;
  $('#frPrev').onclick = () => fr.scrollBy({ left: -step(), behavior: 'smooth' });
  $('#frNext').onclick = () => fr.scrollBy({ left: step(), behavior: 'smooth' });

  /* Galerien: antippen = Großansicht */
  const gal = (sel, capFn) => { const fs = $$(sel); if (!fs.length) return; const list = fs.map(f => { const im = f.querySelector('img'); return { src: im.getAttribute('src'), alt: im.alt, cap: capFn ? capFn(f) : im.alt }; });
    fs.forEach((f, i) => { f.style.cursor = 'zoom-in'; f.tabIndex = 0; f.setAttribute('role', 'button');
      f.addEventListener('click', () => window.LB && LB.open(list, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); f.click(); } }); }); };
  const capOf = f => { const c = f.querySelector('figcaption'); return c ? (c.querySelector('b') ? c.querySelector('b').textContent : c.textContent) : f.querySelector('img').alt; };
  gal('.manu-pics figure', capOf); gal('.hist-track .ph'); gal('.toert-pic figure'); gal('.koll-grid figure', capOf); gal('.w-grid figure', capOf); gal('.choc-pics figure');

  /* ---------- Intro + Animationen ---------- */
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .1 });
    gsap.from('.hero .tag, .hero .lead, .hero .ctas', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .35 });
    gsap.from('.carousel .plate', { scale: .7, opacity: 0, duration: 1.6, ease: 'expo.out', delay: .2 });
    gsap.from('.stage', { y: 60, opacity: 0, duration: 1.4, ease: 'expo.out', delay: .35 });
    gsap.from('.pinfo, .cnav, .chint', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .6 });
  };
  const intro = $('#intro');
  const skipIntro = rm || document.documentElement.classList.contains('no-intro');
  if (skipIntro) { intro && intro.remove(); if (!rm) heroIn(); }
  else {
    lenis && lenis.stop();
    const tl = gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { 0; } catch (e) {} } });
    tl.from('#intro img', { scale: .82, opacity: 0, duration: 1, ease: 'expo.out' })
      .from('#intro .ribbon', { scaleX: 0, duration: .9, ease: 'expo.inOut' }, .3)
      .to('#intro img', { y: -30, opacity: 0, duration: .6, ease: 'power2.in' }, 1.5)
      .to('#intro .ribbon', { scaleY: 0, duration: .7, ease: 'expo.inOut' }, 1.7)
      .to('#intro', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, 1.8)
      .add(heroIn, 2.1);
  }

  if (!rm) {
    /* Reveal */
    $$('.h2, .sec-lead, .manu-txt > p, .quote, .facts li, .toert-txt > *, .choc-txt > p, .visit > *').forEach(el => gsap.from(el, { y: 36, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    gsap.from('.pc', { y: 40, opacity: 0, duration: .9, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: '#grid', start: 'top 82%' } });
    $$('.mp, .tp, .kg, .wf, .choc-pics figure, .b2b').forEach(el => gsap.from(el, { clipPath: 'inset(12% 12% 12% 12%)', opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
    gsap.to('.letters span', { yPercent: -40, ease: 'none', stagger: .1, scrollTrigger: { trigger: '.manu', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.hero-bg', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.from('.layers li', { x: -30, opacity: 0, duration: .9, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.layers', start: 'top 85%' } });
    gsap.fromTo('.choc-hero img', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.choc-hero', start: 'top bottom', end: 'bottom top', scrub: true } });
    /* Zahlen zählen */
    $$('[data-count]').forEach(el => { const n = +el.dataset.count, o = { v: n > 1000 ? 1800 : 0 };
      ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: n, duration: 1.6, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(o.v) }) }); });

    /* Geschichte: horizontal am Desktop, gepinnt */
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const tr = $('#histTrack');
      const dist = () => tr.scrollWidth - innerWidth + 80;
      const tw = gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.hist-pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
        onUpdate: s => gsap.set('.hist-bar i', { scaleX: s.progress }) } });
      return () => tw.kill();
    });
  }
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();

/* Mobil: Punkte-Navigation für Wisch-Leisten */
(() => { ['.fr-strip'].forEach(sel => document.querySelectorAll(sel).forEach(rail => {
  const items = [...rail.children]; if (items.length < 2) return;
  const nav = document.createElement('div'); nav.className = 'rdots'; nav.setAttribute('aria-hidden', 'true');
  items.forEach((it, i) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.addEventListener('click', () => rail.scrollTo({ left: it.offsetLeft - items[0].offsetLeft, behavior: 'smooth' })); nav.appendChild(b); });
  rail.after(nav); const bs = [...nav.children];
  const upd = () => { const x = rail.scrollLeft; let k = 0, d = 1e9; items.forEach((it, i) => { const dd = Math.abs(it.offsetLeft - items[0].offsetLeft - x); if (dd < d) { d = dd; k = i; } }); bs.forEach((b, i) => b.classList.toggle('on', i === k)); };
  rail.addEventListener('scroll', upd, { passive: true }); upd();
})); })();
