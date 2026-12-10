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
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure')));
  }

  /* Großansicht */
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });



  /* Hero: Schicht für Schicht – ein Sprühgang wischt zur nächsten Stufe */
  const sps = $$('.sp'), sts = $$('.steps li'), mist = $('.mist');
  let si = 0, timer = null;
  sps[0].classList.add('on');
  const go = n => {
    const out = sps[si], inn = sps[n];
    sts.forEach((l, k) => { l.classList.toggle('on', k === n); l.classList.toggle('done', k < n); });
    si = n;
    if (rm) { sps.forEach(s => s.classList.toggle('on', s === inn)); return; }
    gsap.set(inn, { opacity: 1, zIndex: 2, clipPath: 'polygon(0% 0%, 0% 0%, -18% 100%, -18% 100%)' }); gsap.set(out, { zIndex: 1 });
    const o = { x: 0 };
    gsap.to(o, { x: 118, duration: 1.15, ease: 'power2.inOut', onUpdate: () => { inn.style.clipPath = `polygon(0% 0%, ${o.x}% 0%, ${o.x - 18}% 100%, 0% 100%)`; gsap.set(mist, { opacity: o.x > 2 && o.x < 116 ? 1 : 0, left: (o.x - 18) + '%' }); },
      onComplete: () => { sps.forEach(s => { if (s !== inn) { s.classList.remove('on'); gsap.set(s, { opacity: 0 }); } }); inn.classList.add('on'); inn.style.clipPath = ''; gsap.set(mist, { opacity: 0 }); } });
  };
  const loop = () => { timer = setTimeout(() => { go((si + 1) % sps.length); loop(); }, si === sps.length - 1 ? 3600 : 2600); };
  sts.forEach((l, k) => l.addEventListener('click', () => { clearTimeout(timer); go(k); loop(); }));
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .09, delay: .15 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .5 });
    gsap.fromTo('.sp-frame', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', delay: .2 });
    gsap.fromTo(sps[0], { scale: 1.12 }, { scale: 1, duration: 2.2, ease: 'expo.out', delay: .2 });
    gsap.from('.steps li', { y: 12, opacity: 0, duration: .9, ease: 'expo.out', stagger: .06, delay: .9 });
    if (!rm) setTimeout(loop, 1200);
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .fromTo('#intro img', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut' })
      .to('#intro img', { y: -14, opacity: 0, duration: .55, ease: 'power2.in' }, 1.4)
      .to('#intro', { opacity: 0, duration: .6, ease: 'power2.inOut' }, 1.65)
      .add(heroIn, 1.55);
  }
  if (rm) return;

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Bilder öffnen sich wie ein Sprühgang von links */
  $$('.fi').forEach(f => {
    const im = f.querySelector('img');
    gsap.from(f, { clipPath: 'polygon(0% 0%, 0% 0%, -20% 100%, -20% 100%)', duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: f, start: 'top 88%' } });
    gsap.fromTo(im, { scale: 1.14 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 88%' } });
  });
  gsap.from('.grid li', { opacity: 0, y: 20, duration: .9, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: '.grid', start: 'top 85%' } });
  $$('.facts-in > div, .tl li, .craft-l li, .s-list li, .k-card > div, .alles h3, .alles p').forEach(el => gsap.from(el, { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
