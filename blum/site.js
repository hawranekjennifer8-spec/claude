(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desk = () => innerWidth >= 900;
  gsap.registerPlugin(ScrollTrigger);

  /* Auszug aus der Speisekarte von cafe-blum.de (PDF) */
  const K = [
    ['Frühstück', [
      ['Blum Frühstücks-Etagere für 2 Personen', '39,50 €', 'Parmaschinken mit Melone, Charcuterie-Platte, Käsevariation, Obst, Avocado, Rührei mit Garnelen, Sauerteigbrot, Croissants'],
      ['Eier Benedikt', '16,90 €', 'Brioche, Baby-Spinat, pochiertes Ei, Sauce Hollandaise'],
      ['Morning Bowl', '14,90 €', 'Lauwarmer Porridge, Beerenvariation, Agavensirup, Granola, Banane, Kokosmandelcreme, Chiasamen'],
      ['Italienisches Frühstück', '18,50 €', 'Parmaschinken mit Melone, Burrata mit Fleischtomate, Basilikumpesto, Feigen, Sauerteigbrot'],
      ['Hausgemachte Pancakes mit Honig', '10,50 €', '']]],
    ['Süßes', [
      ['Stück Torte', '6,20 €', 'aus der Kuchen- und Tortentheke nach Wahl'],
      ['Törtchen', '5,90 €', ''],
      ['Dripping Törtchen', '6,90 €', ''],
      ['Obsttörtchen', '7,90 €', ''],
      ['Affogato', '6,90 €', 'Espresso mit Vanilleeis']]],
    ['Kaffee & Schokolade', [
      ['Cappuccino', '4,30 €', 'Wacker’s Kaffee aus der Familienrösterei in Frankfurt'],
      ['Flat White', '4,60 €', ''],
      ['Trinkschokolade mit 62 % Kakao', '5,70 €', 'Simply by Original Beans – mit Marshmallow 7,60 €'],
      ['Matcha Latte Strawberry', '7,50 €', ''],
      ['Hausgemachte Rhabarber-Rosmarin-Limonade', '6,50 €', '']]]
  ];
  const tabs = $('.tabs'), menu = $('#menu');
  tabs.innerHTML = K.map((k, i) => `<button type="button" role="tab" class="tab" id="kt${i}" aria-controls="menu">${k[0]}</button>`).join('');
  const tb = $$('.tab', tabs);
  const showK = (i, anim) => {
    tb.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; });
    menu.setAttribute('aria-labelledby', 'kt' + i);
    menu.innerHTML = K[i][1].map(m => `<li><b>${m[0]}</b><i>${m[1]}</i>${m[2] ? `<small>${m[2]}</small>` : ''}</li>`).join('');
    if (anim && !rm) gsap.from($$('li', menu), { y: 16, opacity: 0, duration: .7, ease: 'expo.out', stagger: .05 });
  };
  tb.forEach((b, i) => { b.addEventListener('click', () => showK(i, true)); b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); const n = (i + d + tb.length) % tb.length; tb[n].focus(); showK(n, true); }); });
  showK(0, false);

  /* Lenis, Menü, Header */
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

  /* Großansicht */
  const figs = $$('[data-lb]').sort((a, b) => a.dataset.lb - b.dataset.lb);
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent : im.alt }; });
  let dragged = false;
  figs.forEach((f, i) => { f.addEventListener('click', () => { if (dragged) return; window.LB && LB.open(lbList, i); }); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });
  /* Vitrine: ein Produkt, immer ganz sichtbar – Wischen, Pfeile, Vorschaubilder, Liste */
  const vis = $$('.vit-frame .vi'), ths = $$('.th'), nms = $$('.nm'), vNo = $('#vNo'), vName = $('#vName'), frame = $('.vit-frame');
  const vList = vis.map(v => ({ src: v.getAttribute('src'), alt: v.alt, cap: v.dataset.name }));
  let vi = 0, busy = false;
  const go = (n, dir) => {
    n = (n + vis.length) % vis.length; if (n === vi || busy) return;
    dir = dir || (n > vi ? 1 : -1);
    const out = vis[vi], inn = vis[n]; vi = n;
    ths.forEach((t, k) => t.classList.toggle('on', k === n)); nms.forEach((t, k) => t.classList.toggle('on', k === n));
    vNo.textContent = String(n + 1).padStart(2, '0');
    if (rm) { out.classList.remove('on'); inn.classList.add('on'); vName.textContent = inn.dataset.name; return; }
    busy = true;
    gsap.set(inn, { autoAlpha: 1, zIndex: 2, clipPath: dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', scale: 1.06 });
    gsap.set(out, { zIndex: 1 });
    gsap.timeline({ onComplete: () => { out.classList.remove('on'); gsap.set(out, { autoAlpha: 0, clearProps: 'transform,zIndex' }); inn.classList.add('on'); busy = false; } })
      .to(inn, { clipPath: 'inset(0 0% 0 0%)', duration: 1.05, ease: 'expo.inOut' }, 0)
      .to(inn, { scale: 1, duration: 1.4, ease: 'expo.out' }, .15)
      .to(out, { scale: .96, duration: 1.05, ease: 'expo.inOut' }, 0);
    const nameEl = document.createElement('i'); nameEl.textContent = inn.dataset.name;
    gsap.to(vName.firstElementChild || vName, { yPercent: -100 * dir, opacity: 0, duration: .45, ease: 'power2.in', onComplete: () => { vName.innerHTML = ''; vName.appendChild(nameEl); gsap.fromTo(nameEl, { yPercent: 100 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .8, ease: 'expo.out' }); } });
  };
  vName.innerHTML = `<i>${vName.textContent}</i>`;
  $$('.vit .arw').forEach(b => b.addEventListener('click', () => go(vi + +b.dataset.d, +b.dataset.d)));
  ths.forEach((t, k) => t.addEventListener('click', () => go(k)));
  nms.forEach((t, k) => t.addEventListener('click', () => go(k)));
  $('#vit').addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(vi + 1, 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(vi - 1, -1); } });
  let px = null, py = 0, moved = false;
  frame.addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; moved = false; });
  frame.addEventListener('pointerup', e => { if (px === null) return; const dx = e.clientX - px, dy = e.clientY - py; px = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { moved = true; go(vi + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); } });
  frame.addEventListener('click', () => { if (moved) { moved = false; return; } window.LB && LB.open(vList, vi); });

  /* Überschriften Wort für Wort aus der Maske */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); el.classList.add('split'); };
  if (!rm) $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Hero: Die Raute öffnet sich */
  const DIA = 'polygon(50% 0%,50% 0%,100% 50%,100% 50%,50% 100%,50% 100%,0% 50%,0% 50%)';
  const SQ = 'polygon(0% 0%,100% 0%,100% 0%,100% 100%,100% 100%,0% 100%,0% 100%,0% 0%)';
  const ZERO = 'polygon(50% 50%,50% 50%,50% 50%,50% 50%,50% 50%,50% 50%,50% 50%,50% 50%)';
  let st = null;
  const makeScroll = () => {
    st && (st.kill(), st = null);
    gsap.set(['.hero-txt', '.hero-txt2', '.win-line'], { clearProps: 'transform,opacity,visibility' });
    if (rm) return;
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#stage', start: 'top top', end: desk() ? '+=120%' : '+=100%', pin: true, scrub: .8, invalidateOnRefresh: true } });
    tl.to('.hero-txt', { autoAlpha: 0, y: -30, duration: .25 }, 0)
      .fromTo('#winImg', { clipPath: DIA }, { clipPath: SQ, duration: .6, ease: 'power2.inOut', immediateRender: false }, .1)
      .fromTo('#winImg img', { scale: 1.12 }, { scale: 1, duration: .6, ease: 'power2.inOut', immediateRender: false }, .1)
      .to('.win-line', { opacity: 0, scale: 1.08, duration: .3 }, .1)
      .fromTo('.hero-txt2', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .25, immediateRender: false }, .55)
      .to({}, { duration: .15 });
    st = tl.scrollTrigger;
  };
  let w0 = innerWidth;
  addEventListener('resize', () => { if (Math.abs(innerWidth - w0) < 40) return; w0 = innerWidth; makeScroll(); ScrollTrigger.refresh(); });
  const heroIn = () => {
    gsap.fromTo('.win-line path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' });
    gsap.fromTo('#winImg', { clipPath: ZERO }, { clipPath: DIA, duration: 1.4, ease: 'expo.inOut', delay: .5 });
    gsap.fromTo('#winImg img', { scale: 1.3 }, { scale: 1.12, duration: 2.2, ease: 'expo.out', delay: .5 });
    gsap.from('.h1 .ln > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .4 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .6 });
  };
  if (!rm) gsap.set('#winImg img', { scale: 1.12 });
  makeScroll();
  const intro = $('#intro');
  if (rm || document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); if (!rm) heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.set('#winImg', { clipPath: ZERO });
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 20, opacity: 0, duration: 1.2, ease: 'expo.out' })
      .from('#intro p', { y: 14, opacity: 0, duration: .9, ease: 'expo.out' }, .4)
      .to('#intro', { opacity: 0, duration: .8, ease: 'power2.inOut' }, 1.6)
      .add(heroIn, 1.7);
  }

  if (!rm) {
    $$('.facts b').forEach(b => { const n = +b.dataset.n; if (n > 1000) return; const o = { v: 0 };
      gsap.to(o, { v: n, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 90%' }, onUpdate: () => b.textContent = Math.round(o.v) }); });
    $$('.rue-txt p:not(.tag), .facts div, .m-txt p, .origin li, .vit-stage, .vit-list li, .menu, .house, .feiertage, .b-steps li, .j-in > div, .tag').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
    $$('.rue-pic, .k-pic, .gal figure').forEach(el => gsap.from(el, { clipPath: 'inset(14% 12% 14% 12%)', duration: 1.5, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
    $$('.rue-pic img, .k-pic img, .gal img').forEach(im => gsap.fromTo(im, { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: .8 } }));
    gsap.fromTo('.b-pic', { clipPath: 'polygon(50% 50%,50% 50%,50% 50%,50% 50%)' }, { clipPath: 'polygon(50% 0%,100% 50%,50% 100%,0% 50%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.b-pic', start: 'top 85%' } });
    gsap.to('.m-pic img', { scale: 1, ease: 'none', scrollTrigger: { trigger: '.m-pic', start: 'top bottom', end: 'bottom top', scrub: .8 } });
  }
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
