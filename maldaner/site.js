(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }); window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -40 }); } }));
  }

  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > 60); hdr.classList.toggle('up', y > 600 && y > last + 2);
    if (bar) bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    $$('a,button,select,input,textarea,figure').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('big')); el.addEventListener('mouseleave', () => cur.classList.remove('big')); });
  }

  const form = $('#orderForm');
  if (form) form.addEventListener('submit', e => { e.preventDefault(); const d = new FormData(form);
    if (!d.get('name')) { form.name.focus(); form.name.setAttribute('aria-invalid', 'true'); return; }
    const body = `Anliegen: ${d.get('art')}\nDatum: ${d.get('datum') || '-'}\nPersonen/Uhrzeit: ${d.get('pers') || '-'}\n\n${d.get('msg') || ''}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel') || '-'}`;
    location.href = `mailto:${d.get('art')==='Tisch reservieren'?'reservierung':'info'}@maldaner1859.de?subject=${encodeURIComponent(d.get('art'))}&body=${encodeURIComponent(body)}`; });

  /* Hero-Film: Pause-Knopf, spielt nur sichtbar */
  const film = $('#heroFilm'), pp = $('.film-pp');
  if (film) { if (rm) { film.removeAttribute('autoplay'); film.pause(); pp && pp.setAttribute('aria-pressed', 'true'); }
    const tryPlay = () => { const p = film.play(); p && p.catch(() => {}); };
    pp && pp.addEventListener('click', () => { if (film.paused) { tryPlay(); pp.setAttribute('aria-pressed', 'false'); pp.setAttribute('aria-label', 'Video anhalten'); } else { film.pause(); pp.setAttribute('aria-pressed', 'true'); pp.setAttribute('aria-label', 'Video abspielen'); } });
    new IntersectionObserver(es => es.forEach(e => { if (pp && pp.getAttribute('aria-pressed') === 'true') return; e.isIntersecting ? tryPlay() : film.pause(); })).observe(film); }
  const kf = $('.kd-film video'); if (kf) { if (rm) kf.pause(); new IntersectionObserver(es => es.forEach(e => { if (rm) return; e.isIntersecting ? kf.play().catch(() => {}) : kf.pause(); })).observe(kf); }

  /* Ziehen mit der Maus für horizontale Leisten (am Handy nativ wischen) */
  const dragScroll = el => { if (!el) return; let down = false, x0 = 0, s0 = 0, moved = false;
    el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft; el.classList.add('drag'); });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 6) moved = true; el.scrollLeft = s0 - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; el.classList.remove('drag'); setTimeout(() => moved = false, 0); });
    el.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    el.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) return; }, { passive: true }); };
  dragScroll($('#kdStrip')); dragScroll($('#chrTrack'));

  /* Galerien: antippen = Großansicht */
  const gal = (sel, capFn) => { const fs = $$(sel); if (!fs.length) return; const list = fs.map(f => { const im = f.querySelector('img'); return { src: im.src, alt: im.alt, cap: capFn ? capFn(f) : im.alt }; });
    fs.forEach((f, i) => { f.style.cursor = 'zoom-in'; f.tabIndex = 0; f.setAttribute('role', 'button');
      f.addEventListener('click', () => window.LB && LB.open(list, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); f.click(); } }); }); };
  gal('.kd-strip figure', f => f.querySelector('figcaption').textContent); gal('.chr-track .ph'); gal('.kh-pics figure'); gal('.team-grid figure');

  const heroIn = () => {
    gsap.from('.film', { opacity: 0, duration: 1.8, ease: 'power2.out' });
    gsap.from('.h1 .ln > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .15 });
    gsap.from('.hero .tag, .hero .lead, .hero .ctas, .film-pp', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .4 });
    gsap.from('.since', { yPercent: 30, opacity: 0, duration: 2, ease: 'expo.out', delay: .2 });
  };
  const intro = $('#intro');
  if (intro && !document.documentElement.classList.contains('no-intro') && !rm) {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { 0; } catch (e) {} } })
      .from('#intro img', { opacity: 0, scale: .92, duration: 1, ease: 'expo.out' })
      .to('#intro img', { opacity: 0, duration: .4, delay: .35 })
      .to('#intro .door.l', { rotationY: 88, duration: 1.3, ease: 'expo.inOut' }, '-=.1')
      .to('#intro .door.r', { rotationY: -88, duration: 1.3, ease: 'expo.inOut' }, '<')
      .to('#intro', { opacity: 0, duration: .3 }, '-=.3')
      .add(heroIn, '-=.9');
  } else { intro && intro.remove(); if (!rm) heroIn(); }

  if (rm) return;
  $$('.h2').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
  const mm = gsap.matchMedia();
  mm.add('(min-width: 781px)', () => {
    gsap.to('.since', { xPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-txt', { yPercent: -20, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.from('.p3', { y: 120, ease: 'none', scrollTrigger: { trigger: '.kh', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.t2', { y: 140, ease: 'none', scrollTrigger: { trigger: '.team', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.tal-pic img', { scale: 1.25, ease: 'none', scrollTrigger: { trigger: '.tal', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.from('.coin b', { rotationY: 540, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: '.coin', start: 'top 85%' } });
  gsap.from('.kd-strip figure', { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.kd-strip', start: 'top 85%' } });
  gsap.from('.chr-track > *', { x: 120, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.chr-track', start: 'top 85%' } });

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();

/* Mobil: Punkte-Navigation für Wisch-Leisten */
(() => { ['.kd-strip','.chr-track'].forEach(sel => document.querySelectorAll(sel).forEach(rail => {
  const items = [...rail.children]; if (items.length < 2) return;
  const nav = document.createElement('div'); nav.className = 'rdots'; nav.setAttribute('aria-hidden', 'true');
  items.forEach((it, i) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.addEventListener('click', () => rail.scrollTo({ left: it.offsetLeft - items[0].offsetLeft, behavior: 'smooth' })); nav.appendChild(b); });
  rail.after(nav); const bs = [...nav.children];
  const upd = () => { const x = rail.scrollLeft; let k = 0, d = 1e9; items.forEach((it, i) => { const dd = Math.abs(it.offsetLeft - items[0].offsetLeft - x); if (dd < d) { d = dd; k = i; } }); bs.forEach((b, i) => b.classList.toggle('on', i === k)); };
  rail.addEventListener('scroll', upd, { passive: true }); upd();
})); })();
