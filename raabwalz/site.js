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
  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > 60); hdr.classList.toggle('up', y > 700 && y > last + 2 && !document.documentElement.classList.contains('menu-open'));
    if (bar) bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure,summary')));
  }

  /* Großansicht */
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Vorher/Nachher: ziehen mit Maus oder Finger, Pfeiltasten über den Regler */
  const compare = (box, area, set) => {
    const range = box.querySelector('.ba-range');
    let drag = false;
    const at = e => { const r = area.getBoundingClientRect(); return Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)); };
    area.addEventListener('pointerdown', e => { drag = true; area.setPointerCapture(e.pointerId); gsap.killTweensOf(box); set(at(e)); });
    area.addEventListener('pointermove', e => { if (drag) set(at(e)); });
    const end = () => drag = false;
    area.addEventListener('pointerup', end); area.addEventListener('pointercancel', end);
    range.addEventListener('input', () => { gsap.killTweensOf(box); set(+range.value); });
    return range;
  };

  /* Hero: der Farbroller streicht die Hofreite neu */
  const roll = $('.roll-box'), rFrame = $('.roll-frame'), hv = { x: 0 };
  const setRoll = v => { hv.x = v; roll.style.setProperty('--x', v + '%'); rRange.value = Math.round(v); };
  const rRange = compare(roll, rFrame, setRoll);
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .15 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .45 });
    gsap.from('.roll-frame', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.2, ease: 'expo.inOut', delay: .1 });
    gsap.from('.roller', { y: -40, opacity: 0, duration: .8, ease: 'expo.out', delay: .9 });
    gsap.timeline({ delay: 1.15 })
      .fromTo(roll, { '--x': '0%' }, { '--x': '100%', duration: 2.6, ease: 'power2.inOut', onUpdate() { hv.x = parseFloat(roll.style.getPropertyValue('--x')); rRange.value = Math.round(hv.x); } })
      .to(roll, { '--x': '52%', duration: 1.4, ease: 'expo.inOut', onUpdate() { rRange.value = Math.round(parseFloat(roll.style.getPropertyValue('--x'))); } }, '+=.25');
    gsap.from('.roll figcaption', { y: 12, opacity: 0, duration: 1, ease: 'expo.out', delay: 2.4 });
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); setRoll(52); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro .i-fig', { y: 26, opacity: 0, duration: 1, ease: 'expo.out' })
      .from('#intro .i-wm', { x: -16, opacity: 0, duration: 1, ease: 'expo.out' }, .2)
      .to('#intro .intro-in', { y: -14, opacity: 0, duration: .55, ease: 'power2.in' }, 1.35)
      .to('#intro', { opacity: 0, duration: .6, ease: 'power2.inOut' }, 1.6)
      .add(heroIn, 1.5);
  }

  /* Galerie-Vergleiche */
  $$('.ba-box').forEach(b => {
    const set = v => { b.style.setProperty('--p', v + '%'); r.value = Math.round(v); };
    const r = compare(b, b, set);
    if (!rm) gsap.fromTo(b, { '--p': '92%' }, { '--p': '50%', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: b, start: 'top 75%' } });
  });
  if (rm) return;

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Jubiläum: Linie zieht sich von 1926 nach 2026, Zahl zählt hoch */
  gsap.from('.dash', { scaleX: 0, duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.big', start: 'top 80%' } });
  gsap.from('.big .yr', { yPercent: 40, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .5, scrollTrigger: { trigger: '.big', start: 'top 80%' } });
  $$('[data-n]').forEach(b => { const n = +b.dataset.n, o = { v: 0 }; gsap.to(o, { v: n, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 88%' }, onUpdate: () => b.textContent = Math.round(o.v) }); });

  /* Bildrahmen öffnen sich wie ein Farbstrich von links */
  $$('.fi').forEach(f => {
    const im = f.querySelector('img');
    gsap.from(im, { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 88%' } });
    gsap.fromTo(im, { scale: 1.12 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 88%' } });
  });
  $$('.facts li, .ba-item figcaption, .svc li, .pj-txt, .years li, .m, .voices li, .k-card > div, .quote p, .quote cite').forEach(el => gsap.from(el, { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
  $$('details').forEach(d => d.addEventListener('toggle', () => ScrollTrigger.refresh()));
})();
