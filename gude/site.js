(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }); window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -70 }); } }));
  }
  const hdr = $('.hdr'), mbar = $('.mbar'); let last = 0;
  const onScroll = () => { const y = scrollY; hdr.classList.toggle('solid', y > 40); hdr.classList.toggle('up', y > 500 && y > last);
    if (mbar) mbar.classList.toggle('hide', y < innerHeight * .8 || y > document.body.scrollHeight - innerHeight * 1.6); last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const form = $('#anfrage');
  if (form) form.addEventListener('submit', e => { e.preventDefault(); const d = new FormData(form);
    if (!d.get('name')) { form.name.focus(); form.name.setAttribute('aria-invalid', 'true'); return; }
    const body = `Anliegen: ${d.get('art')}\nDatum: ${d.get('wann') || '-'}\n\n${d.get('msg') || ''}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel') || '-'}`;
    location.href = `mailto:info@cafe-gude.com?subject=${encodeURIComponent('Anfrage: ' + d.get('art'))}&body=${encodeURIComponent(body)}`; });

  $$('[data-count]').forEach(el => { const n = +el.dataset.count, o = { v: n - 60 };
    gsap.to(o, { v: n, duration: 1.8, ease: 'expo.out', onUpdate: () => el.textContent = Math.round(o.v), scrollTrigger: { trigger: el, start: 'top 90%' } }); });

  const bar = $('.progress i');
  addEventListener('scroll', () => { const H = document.documentElement.scrollHeight - innerHeight; if (bar) bar.style.transform = `scaleX(${H > 0 ? scrollY / H : 0})`; }, { passive: true });
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .4, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .4, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    $$('a,button,label').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('big')); el.addEventListener('mouseleave', () => cur.classList.remove('big')); });
  }
  /* Etagere: 3D-Ring der freigestellten Hochzeitstorten */
  const ring = $('#ering'), cakes = ring ? [...ring.children] : [], ec = $('#ecount');
  const setRing = deg => { if (!ring) return; const w = ring.offsetWidth, Rx = Math.min(innerWidth * .34, w * 1.7);
    let best = 0, bv = -2;
    cakes.forEach((c, i) => { const a = (i * 72 - deg) * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a);
      const s = .5 + .5 * (cs + 1) / 2; c.style.transform = `translate(${sn * Rx}px, ${(1 - cs) * -14}px) scale(${s})`;
      c.style.zIndex = Math.round((cs + 1) * 50); c.style.opacity = (.25 + .75 * (cs + 1) / 2).toFixed(2); c.style.filter = `drop-shadow(0 30px 30px rgba(0,0,0,.45)) blur(${((1 - cs) * 1.2).toFixed(1)}px)`;
      if (cs > bv) { bv = cs; best = i; } });
    if (ec) ec.textContent = '0' + (best + 1); };
  /* Etagere bedienen: antippen, wischen, Pfeile, Großansicht */
  let ringDeg = 0, front = 0, touched = false, moved = false; const rs = { d: 0 };
  const goTo = k => { const n = cakes.length; let target = Math.round(rs.d / 72) * 72 + (((k - front) % n + n + Math.floor(n / 2)) % n - Math.floor(n / 2)) * 72;
    front = ((k % n) + n) % n; gsap.to(rs, { d: target, duration: 1, ease: 'expo.out', overwrite: true, onUpdate: () => setRing(rs.d) }); };
  const lbCakes = cakes.map((c, i) => ({ src: c.src, alt: c.alt, cap: 'Hochzeitstorte aus der Backstube' }));
  cakes.forEach((c, i) => { c.addEventListener('click', () => { if (moved) return; touched = true; if (i === front) window.LB && LB.open(lbCakes, i); else goTo(i); });
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } }); });
  $('.en-p') && $('.en-p').addEventListener('click', () => { touched = true; goTo(front - 1); });
  $('.en-n') && $('.en-n').addEventListener('click', () => { touched = true; goTo(front + 1); });
  const stg = $('.etag-stage'); let sx = null;
  if (stg) { stg.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; });
    stg.addEventListener('pointermove', e => { if (sx !== null && Math.abs(e.clientX - sx) > 10) moved = true; });
    stg.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 40) { touched = true; goTo(front + (dx < 0 ? 1 : -1)); } setTimeout(() => moved = false, 0); }); }
  if (ring && !rm) { let tm = null; ScrollTrigger.create({ trigger: '#etag', start: 'top 70%', end: 'bottom 30%',
    onToggle: s => { clearInterval(tm); if (s.isActive) tm = setInterval(() => { if (!touched && !(window.LB && !document.querySelector('.lb').hidden)) goTo(front + 1); }, 3200); } }); }
  addEventListener('resize', () => setRing(rs.d));
  if (ring) setRing(0);

  const heroIn = () => {
    gsap.from('#cake', { yPercent: 30, opacity: 0, scale: .85, duration: 1.8, ease: 'expo.out' });
    gsap.from('.hw-back span', { yPercent: 60, opacity: 0, duration: 1.6, ease: 'expo.out', delay: .2 });
    gsap.from('.hw-front span', { yPercent: 80, opacity: 0, duration: 1.4, ease: 'expo.out', delay: .5 });
    gsap.from('.hero-txt > *', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .8 });
    if (!rm) gsap.to('#cake img', { y: -12, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.8 });
  };
  const intro = $('#intro');
  if (intro && !document.documentElement.classList.contains('no-intro') && !rm) {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { sessionStorage.setItem('gude-intro', '1'); } catch (e) {} } })
      .from('#intro img', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut' })
      .from('#intro img', { scale: .9, duration: 1.8, ease: 'expo.out' }, 0)
      .to('#intro img', { opacity: 0, y: -20, duration: .6, ease: 'power2.in', delay: .2 })
      .to(intro, { opacity: 0, duration: .6, ease: 'power2.out' }, '-=.2')
      .add(heroIn, '-=.5');
  } else { intro && intro.remove(); heroIn(); }

  if (rm) return;
  $$('.h2, .big').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
  const mm = gsap.matchMedia();
  mm.add('(min-width: 781px)', () => {
    const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('#cake', { yPercent: 8, scale: 1.04, ease: 'none', scrollTrigger: st });
    gsap.to('.hw-back', { yPercent: -40, ease: 'none', scrollTrigger: st });
    gsap.to('.hw-front', { yPercent: 50, opacity: 0, ease: 'none', scrollTrigger: st });
    $('.hero').addEventListener('mousemove', e => { const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      gsap.to('#cake img', { x: nx * 18, duration: 1.2, ease: 'power3', overwrite: 'auto' });
      gsap.to('.hw-back', { x: -nx * 30, duration: 1.4, ease: 'power3' }); });
    [['.c1', -6], ['.c2', 14], ['.c3', -16]].forEach(([s, y]) => gsap.fromTo(s, { yPercent: -y }, { yPercent: y, ease: 'none', scrollTrigger: { trigger: '.collage', start: 'top bottom', end: 'bottom top', scrub: true } }));
  });
  gsap.fromTo('.vit figure img', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.vit', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.vit figure', { clipPath: 'inset(0 100% 0 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.vit', start: 'top 75%' } });
  gsap.from('.wed-cta figure', { clipPath: 'inset(100% 0 0 0)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: '.wed-cta', start: 'top 80%' } });
  gsap.from('.menu dl div', { y: 20, opacity: 0, duration: .9, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: '.menu-grid', start: 'top 80%' } });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
