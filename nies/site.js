(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desk = () => innerWidth >= 900;
  gsap.registerPlugin(ScrollTrigger);

  /* Team-Porträts von dachdecker-nies.net (ohne Namen) */
  $('.faces').innerHTML = Array.from({ length: 30 }, (_, i) => `<img src="img/team/t${String(i + 1).padStart(2, '0')}.webp" alt="" width="400" height="600" loading="lazy">`).join('');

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

  /* Hero: Kupferbahnen geben die Kuppel frei – von der Mitte nach außen */
  const N = 11, gEl = $('.gores');
  gEl.innerHTML = '<i class="gore"></i>'.repeat(N);
  const gores = $$('.gore'), mid = (N - 1) / 2;
  const order = i => Math.abs(i - mid);
  const heroIn = () => {
    gsap.fromTo('.dome-ring', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'power2.inOut' });
    gsap.fromTo(gores, { scaleY: 1 }, { scaleY: 0, duration: 1.3, ease: 'expo.inOut', delay: i => .35 + order(i) * .09 });
    gsap.fromTo('.dome-frame img', { scale: 1.18 }, { scale: 1.04, duration: 2.4, ease: 'expo.out', delay: .4 });
    gsap.from('.h1 .ln > span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .25 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .55 });
    gsap.from('.dome figcaption', { y: 14, opacity: 0, duration: 1, ease: 'expo.out', delay: 1.6 });
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); gsap.set(gores, { scaleY: 0 }); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 20, opacity: 0, duration: 1.1, ease: 'expo.out' })
      .to('#intro img', { y: -14, opacity: 0, duration: .55, ease: 'power2.in' }, 1.3)
      .to('#intro', { opacity: 0, duration: .6, ease: 'power2.inOut' }, 1.55)
      .add(heroIn, 1.45);
  }

  /* Schritte: ein Bild zur Zeit, immer ganz sichtbar */
  const sps = $$('.sp'), lis = $$('.st-list li');
  let si = 0;
  const showStep = n => {
    if (n === si) return;
    const out = sps[si], inn = sps[n]; si = n;
    lis.forEach((l, k) => l.classList.toggle('on', k === n));
    if (rm) { out.classList.remove('on'); inn.classList.add('on'); return; }
    gsap.killTweensOf([out, inn]);
    gsap.set(inn, { autoAlpha: 1, zIndex: 2, clipPath: 'inset(100% 0% 0% 0%)' });
    gsap.set(out, { zIndex: 1 });
    gsap.to(inn, { clipPath: 'inset(0% 0% 0% 0%)', duration: .9, ease: 'expo.inOut', onComplete: () => { sps.forEach(s => { if (s !== inn) { s.classList.remove('on'); gsap.set(s, { autoAlpha: 0, zIndex: 0 }); } }); inn.classList.add('on'); } });
  };
  gsap.set(sps.slice(1), { autoAlpha: 0 });
  lis.forEach((l, k) => l.addEventListener('click', () => showStep(k)));
  let mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    if (rm) return;
    const st = ScrollTrigger.create({ trigger: '#stage', start: 'top top', end: '+=220%', pin: true, onUpdate: s => showStep(Math.min(3, Math.floor(s.progress * 4))) });
    return () => st.kill();
  });
  mm.add('(max-width: 899px)', () => {
    if (rm) return;
    const ts = lis.map((l, k) => ScrollTrigger.create({ trigger: l, start: 'top 70%', onEnter: () => showStep(k), onEnterBack: () => showStep(k) }));
    return () => ts.forEach(t => t.kill());
  });
  if (rm) return;

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Bildrahmen öffnen sich wie Bahnen von oben, Bilder bewegen sich im Rahmen */
  $$('.fi').forEach(f => {
    gsap.from(f, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 88%' } });
    gsap.fromTo(f.querySelector('img'), { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.from('.docs figure', { y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.docs', start: 'top 80%' } });
  gsap.from('.faces img', { opacity: 0, y: 20, duration: .9, ease: 'expo.out', stagger: { each: .025, from: 'center' }, scrollTrigger: { trigger: '.faces', start: 'top 85%' } });
  $$('.tm-facts b').forEach(b => { const n = +b.dataset.n, o = { v: 0 }; gsap.to(o, { v: n, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 88%' }, onUpdate: () => b.textContent = Math.round(o.v) }); });
  $$('.years li, .ar-head > p, .pj-txt, .skills li, .tm-awards li, .karriere p, .k-addr, .hours').forEach(el => gsap.from(el, { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
