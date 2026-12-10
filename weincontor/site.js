(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* Winzer & Weine – wörtlich von weincontor-wiesbaden.de */
  const W = {
    'Frankreich': [['Alsace', 'Allimant-Laugner'], ['Basse-Normandie', 'Pierre-Huet-Calvados'], ['Beaujolais', 'Domaine de la Tour des Bans'], ['Bordeaux', 'Château Lamothe-Vincent · Château Beaumont-Haut-Médoc · Grand Cru Classé'], ['Burgund – Chablis', 'Roland Lavantureux'], ['Burgund – Côte Chalonnaise', 'Michel Briday'], ['Burgund – Côte d’Or', 'Bachey-Legros · Bitouzet-Prieur · Domaine Edmond Cornu & Fils · Benoît Sordet · Domaine Jean Chauvenet · Domaine Jérôme Chezeaux · Philippe Chéron'], ['Burgund – Mâconnais', 'Domaine des Terres Rouges'], ['Champagne', 'Franck Bonville · Gonet-Médeville · Vve. Maurice Lepitre'], ['Cognac', 'François Voyer'], ['Languedoc-Roussillon', 'Château de La Liquière-Faugères · Château Jouclary-Cabardès · Domaine de Fontsainte-Corbières · Domaine Boudau-Roussillon · Cave de l’Ormarine-Pinet'], ['Loire', 'Alain Robert-Vouvray · Sylvain Bailly-Sancerre'], ['Provence', 'Domaine la Fouquette · Château Rosan'], ['Provence – Bandol', 'Domaine de Terrebrune'], ['Rhône', 'Domaine Roche-Cairanne · Vieux Donjon-Châteauneuf-du-Pape']],
    'Italien': [['Alto Adige – Südtirol', 'Kellerei St. Michael Eppan · Kellerei Tramin'], ['Apulien', 'Vinolea Paradiso · Cantine San Marzano'], ['Friaul', 'Visintini'], ['Kampanien', 'La Janare · Vesevo'], ['Lombardei – Lugana', 'Citari · Cantine Scolari'], ['Marken', 'Saladini Pilastri'], ['Piemont', 'Bel Colle · Montalbera-Monferrato · Francoli-Grappa'], ['Sizilien', 'Musita'], ['Toskana', 'Villa Travignoli-Chianti Rùfina · Il Poggione-Montalcino · Tenuta Argentiera-Bolgheri'], ['Venetien', 'Le Contesse-Prosecco · Farina-Valpolicella']],
    'Deutschland': [['Baden', 'Weingut Kopp-Ortenau'], ['Franken', 'Fürst Löwenstein'], ['Pfalz', 'Borell-Diehl · Oliver Zeter · von Winning-Mittelhardt · Weingut Wolf-Südpfalz'], ['Rheingau', 'Familie Allendorf · Weingut Hanka · Fürst Löwenstein · Robert Weil'], ['Rheinhessen', 'Weingut Milch · J. Trautwein-alkoholfrei']],
    'Spanien': [['Galizien', 'Raúl Pérez · Morgadio'], ['Katalonien – Costers del Segre', 'Clos Pons'], ['Pago', 'La Jaraba'], ['Rioja', 'Bodegas Muga · David Moreno']],
    'Portugal': [['Douro', 'Vallegre-Porto']]
  };

  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }); window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const mb = $('.menu-btn'), mn = $('.mnav');
  const closeMenu = () => { if (mn.hidden) return; mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('menu-open'); lenis && lenis.start(); };
  mb.addEventListener('click', () => { if (mn.hidden) { mn.hidden = false; mb.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('menu-open'); lenis && lenis.stop(); } else closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); lenis ? lenis.scrollTo(t, { offset: -20 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > 60); hdr.classList.toggle('up', y > 700 && y > last + 2 && !document.documentElement.classList.contains('menu-open'));
    if (bar) bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure')));
  }

  /* Weinreise-Tabs */
  const tabs = $('#wrTabs'), panel = $('#wrPanel'), names = Object.keys(W);
  tabs.innerHTML = names.map((n, i) => { const c = W[n].reduce((s, r) => s + r[1].split('·').length, 0); return `<button type="button" role="tab" class="wr-tab" id="wt${i}" aria-selected="false" data-n="${n}">${n}<small>${c} Weingüter</small></button>`; }).join('');
  const tbtn = $$('.wr-tab', tabs);
  const showW = (i, anim) => { tbtn.forEach((b, j) => { b.classList.toggle('on', i === j); b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; });
    panel.setAttribute('aria-labelledby', 'wt' + i);
    panel.innerHTML = W[names[i]].map(r => `<div class="rg"><b>${r[0]}</b><span>${r[1]}</span></div>`).join('');
    if (anim && !rm) gsap.fromTo($$('.rg', panel), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out', stagger: .03 }); ScrollTrigger.refresh(); };
  tbtn.forEach((b, i) => { b.addEventListener('click', () => showW(i, true)); b.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); const n = (i + 1) % tbtn.length; tbtn[n].focus(); showW(n, true); } if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (i - 1 + tbtn.length) % tbtn.length; tbtn[n].focus(); showW(n, true); } }); });
  showW(0, false);

  /* Tastings: Termin wählen → Buchungsanfrage per E-Mail */
  const dates = $$('.date:not(:disabled)'), sel = $('#bookSel'), bb = $('#bookBtn');
  dates.forEach(d => d.addEventListener('click', () => { dates.forEach(x => { x.classList.toggle('on', x === d); x.setAttribute('aria-pressed', x === d); });
    const t = d.dataset.t, dt = d.dataset.d;
    sel.textContent = d.querySelector('.t').firstChild.textContent.trim() + ' · ' + dt;
    bb.href = `mailto:selection@weincontor-wiesbaden.de?subject=${encodeURIComponent('Buchungsanfrage Tasting ' + t + ' ' + dt)}&body=${encodeURIComponent('Thema: ' + t + '\nTermin: ' + dt + '\nPersonen: \nGenuss-Teller (wunschlos glücklich / vegetarisch / vegan): \n\nName: ')}`;
    if (!rm) gsap.fromTo(sel, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'expo.out' }); }));
  dates.forEach(d => d.setAttribute('aria-pressed', 'false'));

  /* Leiste ziehen */
  const strip = $('#strip'); let down = false, xs = 0, s0 = 0, mv = false;
  strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; mv = false; xs = e.clientX; s0 = strip.scrollLeft; strip.classList.add('drag'); });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - xs; if (Math.abs(dx) > 6) mv = true; strip.scrollLeft = s0 - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; strip.classList.remove('drag'); setTimeout(() => mv = false, 0); });
  strip.addEventListener('click', e => { if (mv) { e.preventDefault(); e.stopPropagation(); } }, true);
  const step = () => (strip.querySelector('figure')?.offsetWidth || 300) + 20;
  $('#sPrev').onclick = () => strip.scrollBy({ left: -step(), behavior: 'smooth' });
  $('#sNext').onclick = () => strip.scrollBy({ left: step(), behavior: 'smooth' });

  const gal = sel => { const fs = $$(sel); if (!fs.length) return; const list = fs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent : im.alt }; });
    fs.forEach((f, i) => { f.style.cursor = 'zoom-in'; f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', list[i].cap + ' – groß ansehen');
      f.addEventListener('click', () => window.LB && LB.open(list, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); }); };
  gal('.strip figure'); gal('.tast-pics figure'); gal('.laden figure'); gal('.about-pic');

  /* Hero: leuchtende Flaschenwand → Blick in die echte Wand */
  const stage = $('#stage'), wall = $('#wall');
  const buildWall = () => {
    const W0 = stage.clientWidth, H0 = stage.clientHeight, mobile = W0 < 560;
    const cols = mobile ? 5 : 7, rows = 3;
    const bw = Math.min((W0 * .9) / (cols * 1.85), (H0 * .86) / (rows * 3.35));
    stage.style.setProperty('--bw', bw + 'px'); stage.style.setProperty('--gx', bw * .85 + 'px'); stage.style.setProperty('--gy', bw * .32 + 'px');
    wall.innerHTML = Array.from({ length: rows }, (_, r) => '<div class="row">' + Array.from({ length: cols }, (_, c) => `<i class="b${r === 1 && c === (cols - 1) / 2 ? ' c' : ''}"></i>`).join('') + '</div>').join('');
    return bw;
  };
  let bw0 = buildWall();
  const setMask = v => stage.style.setProperty('--ms', v + 'px');
  setMask(bw0);
  const lightUp = () => { const bs = $$('.b', wall).filter(b => !b.classList.contains('c'));
    if (rm) { bs.forEach(b => b.style.opacity = .95); return; }
    gsap.to(bs, { opacity: .95, duration: .25, ease: 'power2.in', stagger: { each: .07, from: 'random' }, onComplete() {} });
    bs.forEach(b => gsap.to(b, { opacity: .7, duration: 1.6 + Math.random() * 1.8, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 2 + Math.random() * 2 })); };
  if (matchMedia('(hover:hover)').matches) stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); stage.style.setProperty('--sx', (e.clientX - r.left) + 'px'); stage.style.setProperty('--sy', (e.clientY - r.top) + 'px'); });
  let st = null;
  const makeScroll = () => {
    st && st.kill();
    if (rm) { setMask(Math.max(stage.clientWidth, stage.clientHeight) * 3); return; }
    const big = Math.max(stage.clientWidth, stage.clientHeight * .45) * 3.2;
    const o = { m: bw0 };
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=110%', pin: true, scrub: .8, invalidateOnRefresh: true } });
    tl.to(o, { m: big, ease: 'power2.in', duration: 1, onUpdate: () => setMask(o.m) }, 0)
      .to('.wall', { scale: 1.6, opacity: 0, ease: 'power2.in', duration: .9 }, 0)
      .to('.stage-hint', { opacity: 0, duration: .2 }, 0)
      .fromTo('.reveal img', { scale: 1.18, filter: 'brightness(1.45) saturate(1.15)' }, { scale: 1, filter: 'brightness(1) saturate(1)', ease: 'none', duration: 1 }, 0);
    tl.eventCallback('onUpdate', () => stage.classList.toggle('go', tl.progress() > .02));
    st = tl.scrollTrigger;
  };
  addEventListener('resize', () => { const nb = buildWall(); bw0 = nb; setMask(nb); $$('.b', wall).filter(b => !b.classList.contains('c')).forEach(b => b.style.opacity = .85); ScrollTrigger.refresh(); });

  const heroIn = () => {
    gsap.from('.stage', { opacity: 0, duration: 1, ease: 'power2.out' });
    gsap.from('.reveal', { opacity: 0, scale: .6, duration: 1.4, ease: 'expo.out', delay: .4 });
    lightUp();
    gsap.from('.h1 .ln > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .3 });
    gsap.from('.hero .tag, .hero .lead, .hero .ctas, .facts li', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .5 });
  };
  const intro = $('#intro');
  makeScroll();
  if (rm || document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); if (!rm) heroIn(); else lightUp(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { 0; } catch (e) {} } })
      .from('#intro img', { rotate: -180, scale: .6, opacity: 0, duration: 1.3, ease: 'expo.out' })
      .from('#intro p', { y: 20, opacity: 0, duration: .9, ease: 'expo.out' }, .5)
      .to('#intro', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, 1.7)
      .add(heroIn, 1.9);
  }

  if (!rm) {
    $$('.h2, .sec-lead, .about-txt > p, .quote, .monat-txt > p, .notes div, .price, .sv li, .visit > *, .date').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
    gsap.from('.bottle img', { y: 80, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.monat', start: 'top 70%' } });
    $$('.about-pic, .tast-pics figure, .laden figure').forEach(el => gsap.from(el, { clipPath: 'inset(12% 12% 12% 12%)', opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
    $$('[data-count]').forEach(el => { const n = +el.dataset.count, o = { v: 0 };
      ScrollTrigger.create({ trigger: el, start: 'top 95%', once: true, onEnter: () => gsap.to(o, { v: n, duration: 1.6, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(o.v) }) }); });
  }
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();

/* Mobil: Punkte-Navigation für Wisch-Leisten */
(() => { ['.strip'].forEach(sel => document.querySelectorAll(sel).forEach(rail => {
  const items = [...rail.children]; if (items.length < 2) return;
  const nav = document.createElement('div'); nav.className = 'rdots'; nav.setAttribute('aria-hidden', 'true');
  items.forEach((it, i) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.addEventListener('click', () => rail.scrollTo({ left: it.offsetLeft - items[0].offsetLeft, behavior: 'smooth' })); nav.appendChild(b); });
  rail.after(nav); const bs = [...nav.children];
  const upd = () => { const x = rail.scrollLeft; let k = 0, d = 1e9; items.forEach((it, i) => { const dd = Math.abs(it.offsetLeft - items[0].offsetLeft - x); if (dd < d) { d = dd; k = i; } }); bs.forEach((b, i) => b.classList.toggle('on', i === k)); };
  rail.addEventListener('scroll', upd, { passive: true }); upd();
})); })();
