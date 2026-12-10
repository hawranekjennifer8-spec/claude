(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* Liefertouren laut partyservice-hofmann.de */
  const T = [
    'Nordenstadt, Wallau, Delkenheim, Massenheim, Breckenheim, Igstadt, Kloppenheim, Heßloch, Auringen, Medenbach, Naurod',
    'Bierstadt, Sonnenberg, Rambach, Eigenheim, Wiesbaden-Innenstadt',
    'Südfriedhof, Waldstraße, Biebricher Allee, Europaviertel, Lahnstraße Biebrich, Schierstein, Dotzheim, Kohlheck, Klarenthal'
  ];
  const tb = $$('.tabs button'), tp = $('#tp');
  const showT = (i, anim) => { tb.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; }); tp.setAttribute('aria-labelledby', 'tt' + i); tp.textContent = T[i];
    if (anim && !rm) gsap.from(tp, { y: 14, opacity: 0, duration: .7, ease: 'expo.out' }); };
  tb.forEach((b, i) => { b.addEventListener('click', () => showT(i, true)); b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); const n = (i + d + tb.length) % tb.length; tb[n].focus(); showT(n, true); }); });
  showT(0, false);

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

  /* Hero: Das Regal füllt sich Boden für Boden */
  const N = 7, bandsEl = $('.bands');
  bandsEl.innerHTML = Array.from({ length: N }, (_, i) => `<div class="band" style="top:${(i * 100 / N).toFixed(4)}%;height:calc(${(100 / N).toFixed(4)}% + 1px)"><i style="height:${N * 100}%;top:-${i * 100}%"></i></div>`).join('');
  const bands = $$('.band'), inner = $$('.band i');
  const heroIn = () => {
    gsap.fromTo(bands, { xPercent: i => (i % 2 ? 101 : -101) }, { xPercent: 0, duration: 1.5, ease: 'expo.inOut', stagger: .08 });
    gsap.fromTo(inner, { scale: 1.18 }, { scale: 1.06, duration: 2.4, ease: 'expo.out', stagger: .08 });
    gsap.from('.h1 .ln > span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .2 });
    gsap.from('.hero-head .tag', { y: 16, opacity: 0, duration: 1, ease: 'expo.out', delay: .4 });
    gsap.from('.pillars a', { y: 26, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: 1 });
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.set(bands, { xPercent: i => (i % 2 ? 101 : -101) });
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out' })
      .to('#intro img', { y: -14, opacity: 0, duration: .55, ease: 'power2.in' }, 1.3)
      .to('#intro', { opacity: 0, duration: .6, ease: 'power2.inOut' }, 1.55)
      .add(heroIn, 1.45);
  }
  if (rm) return;

  /* Beim Scrollen: das Regal öffnet sich auf volle Breite */
  const pin = $('#pano');
  gsap.timeline({ scrollTrigger: { trigger: pin, start: 'top 22%', end: '+=70%', scrub: .8 } })
    .fromTo(pin, { paddingLeft: () => getComputedStyle(pin).paddingLeft, paddingRight: () => getComputedStyle(pin).paddingRight }, { paddingLeft: 0, paddingRight: 0, ease: 'none' }, 0)
    .to(inner, { scale: 1, ease: 'none' }, 0);

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Zahl 11 */
  const n = $('.a-num b'); const o = { v: 0 };
  gsap.to(o, { v: 11, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 85%' }, onUpdate: () => n.textContent = Math.round(o.v) });

  /* Bildrahmen öffnen sich, Bilder bewegen sich im Rahmen */
  $$('.fi, .c-pics figure').forEach(f => {
    gsap.from(f, { clipPath: 'inset(10% 8% 10% 8% round 6px)', duration: 1.5, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 90%' } });
    const im = f.querySelector('img');
    gsap.fromTo(im, { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.years li').forEach((li, k) => gsap.from(li, { x: -24, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: li, start: 'top 92%' } }));
  gsap.from('.pakete article', { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.pakete', start: 'top 85%' } });
  $$('.fr-lead, .a-cats li, .a-list, .m-lead, .dishes li, .g-head p, .g-facts div, .gn-row, .gn-note, .ca-head > p, .ca-list li, .t-lead, .quote, .k-addr, .hours').forEach(el => gsap.from(el, { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
