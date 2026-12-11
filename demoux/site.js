(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* Lenis, Menü, Header */
  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const mb = $('.menu-btn'), mn = $('.mnav');
  const closeMenu = () => { if (mn.hidden) return; mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('menu-open'); lenis && lenis.start(); };
  mb.addEventListener('click', () => { if (mn.hidden) { mn.hidden = false; mb.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('menu-open'); lenis && lenis.stop(); } else closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); lenis ? lenis.scrollTo(t, { offset: -10 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
  const hdr = $('.hdr'), rl = $('.rope-line'), rk = $('.rope-k'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight, p = H > 0 ? Math.min(1, y / H) : 0;
    hdr.classList.toggle('solid', y > 60); hdr.classList.toggle('up', y > 700 && y > last + 2 && !document.documentElement.classList.contains('menu-open'));
    rl.style.transform = `scaleY(${p})`; rk.style.transform = `translateY(${p * (innerHeight - 14)}px)`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure[data-lb],.cmp-box,.pick label')));
  }

  /* Großansicht */
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent.trim() : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Anfrage als E-Mail */
  const form = $('#anfrage');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form), err = form.querySelector('.f-err');
    if (!d.get('art') || !d.get('ort') || !d.get('name') || !d.get('tel') || !d.get('ds')) { err.hidden = false; return; }
    err.hidden = true;
    const body = `Anliegen: ${d.get('art')}\nBaumart: ${d.get('baum') || '–'}\nOrt des Baumes: ${d.get('ort')}\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\n\n${d.get('msg') || ''}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:mail@baumpflege-demoux.de?subject=${encodeURIComponent('Anfrage: ' + d.get('art') + ' – ' + d.get('ort'))}&body=${encodeURIComponent(body)}`;
  });

  /* Jahresringe erzeugen */
  const rg = $('.rg'), NS = 'http://www.w3.org/2000/svg';
  const rad = [28, 52, 74, 98, 120, 140, 162, 184, 204, 222, 238, 252, 266, 280, 292];
  rad.forEach((r, k) => {
    const pts = [], n = 72, ph = k * 1.7;
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, w = 1 + .018 * Math.sin(a * 3 + ph) + .012 * Math.sin(a * 7 - ph * .6); pts.push([Math.cos(a) * r * w * 1.0, Math.sin(a) * r * w * .97]); }
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', 'M' + pts.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L') + 'Z');
    if (k === 11) p.setAttribute('class', 'hl');
    rg.appendChild(p);
  });
  const ringPaths = $$('.rg path');

  /* Leistungen */
  const items = $$('.lst-list>li'), stage = $$('.lst-stage img'), num = $('.lst-num');
  const setL = i => { items.forEach((li, j) => li.classList.toggle('on', j === i)); stage.forEach((im, j) => im.classList.toggle('on', j === i)); num.textContent = String(i + 1).padStart(2, '0'); };
  items.forEach((li, i) => { const b = li.querySelector('button'); b.addEventListener('click', () => setL(i)); b.addEventListener('mouseenter', () => matchMedia('(hover:hover) and (min-width:861px)').matches && setL(i)); });

  /* Vorher / Nachher */
  $$('.cmp').forEach(c => { const inp = c.querySelector('input'); inp.addEventListener('input', () => c.style.setProperty('--p', inp.value + '%'));
    if (!rm) { const o = { v: 88 }; c.style.setProperty('--p', '88%'); inp.value = 88;
      gsap.to(o, { v: 50, duration: 1.8, ease: 'expo.inOut', scrollTrigger: { trigger: c, start: 'top 75%' }, onUpdate: () => { c.style.setProperty('--p', o.v + '%'); inp.value = Math.round(o.v); } }); } });

  /* Seilklettertechnik: Bilder wechseln mit den Vorteilen */
  const adv = $$('.adv li'), ss = $$('.ss-frame img');
  const setA = i => { adv.forEach((l, j) => l.classList.toggle('on', j === i)); ss.forEach((im, j) => im.classList.toggle('on', j === i)); };
  setA(0);
  adv.forEach((l, i) => ScrollTrigger.create({ trigger: l, start: 'top 62%', end: 'bottom 62%', onToggle: s => s.isActive && setA(i) }));

  /* Hero */
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 108, duration: 1.3, ease: 'expo.out', stagger: .09, delay: .1 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .45 });
    ringPaths.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    gsap.timeline({ delay: .15 })
      .to(ringPaths, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: .07 })
      .fromTo('.ring-photo', { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(71% at 50% 50%)', duration: 1.5, ease: 'expo.inOut' }, .9)
      .from('.ring-photo img', { scale: 1.25, duration: 2.2, ease: 'expo.out' }, 1.1)
      .from('.ring-rope', { scaleY: 0, duration: 1.1, ease: 'expo.out' }, 1.6)
      .from('.ring-cap', { y: 14, opacity: 0, duration: .9, ease: 'expo.out' }, 2.1)
      .add(() => ringPaths.forEach(p => { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; }));
  };
  const intro = $('#intro');
  if (rm) intro && intro.remove();
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 24, opacity: 0, scale: .94, duration: 1.1, ease: 'expo.out' })
      .to('#intro img', { y: -14, opacity: 0, duration: .55, ease: 'power2.in' }, 1.3)
      .to('#intro', { opacity: 0, duration: .6, ease: 'power2.inOut' }, 1.55)
      .add(heroIn, 1.45);
  }
  if (rm) return;

  /* Jahresringe drehen sich langsam mit dem Scrollen */
  gsap.to('.rg', { rotation: 40, svgOrigin: '0 0', ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
  gsap.to('.ring-photo img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Seil neben dem Bild zeichnet sich */
  const sp = $('.ss-rope path');
  gsap.fromTo(sp, { strokeDashoffset: 400 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.seil', start: 'top 70%', end: 'bottom 70%', scrub: 1 } });

  /* Einblendungen */
  const y = gsap.utils.toArray('.quals li, .year, .bj-pic, .lst-list>li, .cmp, .hub, .fd, .check li, .kst-q, .kst-f li, .g, .towns li, .mem li, .kt-list>div, .k-form');
  gsap.set(y, { y: 30, opacity: 0 });
  ScrollTrigger.batch(y, { start: 'top 94%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .06, clearProps: 'transform,opacity' }) });
  gsap.from('.bj-pic img', { scale: 1.15, ease: 'none', scrollTrigger: { trigger: '.bj-pic', start: 'top bottom', end: 'bottom top', scrub: 1 } });

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
