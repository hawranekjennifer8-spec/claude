(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* Sprache US-Army-Bereich */
  const lb = $$('.lang button');
  lb.forEach(b => b.addEventListener('click', () => {
    lb.forEach(x => x.setAttribute('aria-selected', x === b));
    $$('.ar-txt').forEach(t => { t.hidden = t.dataset.l !== b.dataset.l; });
    if (!rm) gsap.from($$('.ar-txt:not([hidden]) > *'), { y: 16, opacity: 0, duration: .7, ease: 'expo.out', stagger: .05 });
  }));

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

  /* Hero: der rote Lack zieht ab wie in der Lackierkabine – mit Glanzkante */
  const heroIn = () => {
    gsap.timeline({ delay: .35 })
      .fromTo('.gloss', { xPercent: 0 }, { xPercent: 433, duration: 1.6, ease: 'power2.inOut' }, 0)
      .fromTo('.coat', { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 100%)', duration: 1.5, ease: 'power3.inOut' }, .45)
      .fromTo('.booth-frame img', { scale: 1.14 }, { scale: 1.03, duration: 2.4, ease: 'expo.out' }, .45);
    gsap.from('.h1 .ln > span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .2 });
    gsap.from('.hero-head .tag, .hero-foot .lead, .hero-foot .ctas', { y: 20, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: 1.2 });
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 20, opacity: 0, duration: 1.1, ease: 'expo.out' })
      .to('#intro img', { y: -14, opacity: 0, duration: .55, ease: 'power2.in' }, 1.3)
      .to('#intro', { opacity: 0, duration: .6, ease: 'power2.inOut' }, 1.55)
      .add(heroIn, 1.45);
  }
  if (rm) { $$('.un-steps li').forEach(l => l.classList.add('on')); return; }

  /* Hero-Bild beim Scrollen */
  gsap.to('.booth-frame img', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.booth', start: 'top 30%', end: 'bottom top', scrub: true } });

  /* Kennzahlen zählen */
  $$('.facts b').forEach(b => { const n = +b.dataset.n, p = b.dataset.p || '', o = { v: n > 1000 && n < 2100 ? 1900 : 0 };
    gsap.to(o, { v: n, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 92%' }, onUpdate: () => { const v = Math.round(o.v); b.textContent = p + (b.dataset.f ? v.toLocaleString('de-DE') : v); } }); });

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Unfall-Schritte laufen nacheinander an */
  ScrollTrigger.create({ trigger: '.un-steps', start: 'top 75%', once: true, onEnter: () => $$('.un-steps li').forEach((l, k) => setTimeout(() => l.classList.add('on'), k * 260)) });
  gsap.from('.un-steps li', { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.un-steps', start: 'top 82%' } });

  /* Bildrahmen öffnen sich wie ein Lackauftrag von links */
  $$('.fi').forEach(f => {
    gsap.from(f, { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 88%' } });
    gsap.fromTo(f.querySelector('img'), { scale: 1.12 }, { scale: 1.02, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.from('.ge-pics figure', { y: 50, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: .14, scrollTrigger: { trigger: '.ge-pics', start: 'top 80%' } });
  $$('.acc details, .years li, .ga-head > p, .partners li, .k-addr, .hours').forEach(el => gsap.from(el, { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
