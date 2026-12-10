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


  /* Hero: der Systemaufbau wächst von unten, oben wächst das Gründach */
  const lys = $$('.ly').reverse();
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .15 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .5 });
    const tl = gsap.timeline({ delay: .3 });
    lys.forEach((l, k) => {
      tl.from(l.querySelector('i'), { scaleY: 0, duration: .7, ease: 'expo.out' }, k * .32)
        .from(l.querySelector('span'), { x: -14, opacity: 0, duration: .7, ease: 'expo.out' }, k * .32 + .12);
    });
    tl.fromTo('.st-photo', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' }, '-=.15')
      .fromTo('.st-photo img', { scale: 1.18 }, { scale: 1, duration: 2.2, ease: 'expo.out' }, '<')
      .from('.stack figcaption', { y: 10, opacity: 0, duration: .9, ease: 'expo.out' }, '-=1');
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out' })
      .to('#intro img', { y: -14, opacity: 0, duration: .55, ease: 'power2.in' }, 1.3)
      .to('#intro', { opacity: 0, duration: .6, ease: 'power2.inOut' }, 1.55)
      .add(heroIn, 1.45);
  }

  /* Leistungs-Tabs */
  const tabs = $$('.tab'), panels = $$('.panel');
  const pick = k => {
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === k); t.tabIndex = j === k ? 0 : -1; });
    panels.forEach((p, j) => { p.hidden = j !== k; });
    if (!rm) { const p = panels[k]; gsap.fromTo(p.querySelector('.p-img'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'expo.inOut' }); gsap.from(p.querySelector('.p-txt'), { y: 18, opacity: 0, duration: .9, ease: 'expo.out', delay: .15 }); }
    ScrollTrigger.refresh();
  };
  tabs.forEach((t, k) => { t.addEventListener('click', () => pick(k)); t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = (k + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length; tabs[n].focus(); pick(n); } }); });

  /* Referenz-Atlas: ein Bild zur Zeit, immer ganz sichtbar */
  const ab = $$('.a-list button'), af = $$('.a-fig'); let ai = 0;
  const showRef = n => {
    if (n === ai) return;
    const out = af[ai], inn = af[n]; ai = n;
    ab.forEach((b, j) => b.classList.toggle('on', j === n));
    if (rm) { out.classList.remove('on'); inn.classList.add('on'); return; }
    gsap.killTweensOf([out, inn]);
    inn.classList.add('on'); gsap.set(inn, { zIndex: 2 }); gsap.set(out, { zIndex: 1 });
    gsap.fromTo(inn, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .8, ease: 'expo.inOut', onComplete: () => { af.forEach(f => { if (f !== inn) f.classList.remove('on'); }); gsap.set(inn, { clearProps: 'zIndex' }); } });
  };
  ab.forEach((b, j) => { b.addEventListener('click', () => showRef(j)); if (matchMedia('(hover:hover)').matches) b.addEventListener('mouseenter', () => showRef(j)); });
  if (rm) return;

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Zahlen */
  $$('[data-n]').forEach(b => { const n = +b.dataset.n, from = b.classList.contains('z-new') ? 5 : 0, o = { v: from }; gsap.to(o, { v: n, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 88%' }, onUpdate: () => b.textContent = Math.round(o.v) }); });
  gsap.from('.z-old', { opacity: 0, x: -30, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.zusage', start: 'top 75%' } });

  /* Bänder und Bilder öffnen sich wie Bahnen */
  gsap.fromTo('.band img', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.band', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.a-stage', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.atlas', start: 'top 80%' } });
  gsap.from('.p-img', { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: '.panels', start: 'top 85%' } });
  $$('.facts-in > div, .a-list li, .years li, .certs li, .j-list li, .k-card > div, .tabs').forEach(el => gsap.from(el, { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
