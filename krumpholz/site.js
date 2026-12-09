(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    window.__lenis = lenis; lenis.on('scroll', ScrollTrigger.update);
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
    $$('a,button,select,input,textarea').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('big')); el.addEventListener('mouseleave', () => cur.classList.remove('big')); });
    $$('.vit-grid figure').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('hide')); el.addEventListener('mouseleave', () => cur.classList.remove('hide')); });
  }


  /* Galerien: antippen = Großansicht mit Wischen */
  const gal = (sel, capFn) => { const fs = $$(sel); if (!fs.length) return; const list = fs.map(f => { const im = f.querySelector("img"); return { src: im.currentSrc || im.src, alt: im.alt, cap: capFn ? capFn(f) : im.alt }; });
    fs.forEach((f, i) => { f.style.cursor = "zoom-in"; f.tabIndex = 0; f.setAttribute("role", "button");
      f.addEventListener("click", () => { list[i].src = f.querySelector("img").currentSrc || list[i].src; window.LB && LB.open(list, i); });
      f.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); f.click(); } }); }); };
  gal('.vit-grid figure'); gal('.wr-pics figure');

  const form = $('#orderForm');
  if (form) form.addEventListener('submit', e => { e.preventDefault(); const d = new FormData(form);
    if (!d.get('name')) { form.name.focus(); form.name.setAttribute('aria-invalid', 'true'); return; }
    const body = `Anliegen: ${d.get('art')}\n\n${d.get('msg') || ''}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel') || '-'}`;
    location.href = `mailto:goldschmiedekrumpholz@gmail.com?subject=${encodeURIComponent('Anfrage: ' + d.get('art'))}&body=${encodeURIComponent(body)}`; });

  /* Lupe in der Vitrine */
  if (matchMedia('(hover:hover)').matches) $$('.vit-grid figure').forEach(f => {
    const img = f.querySelector('img'), lp = f.querySelector('.loupe'), Z = 2.4;
    f.addEventListener('mouseenter', () => { lp.style.backgroundImage = `url(${img.currentSrc || img.src})`; });
    f.addEventListener('mousemove', e => { const r = f.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      lp.style.left = x + 'px'; lp.style.top = y + 'px';
      lp.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`;
      lp.style.backgroundPosition = `${-(x * Z - 85)}px ${-(y * Z - 85)}px`; });
  });

  /* Werkstatt-Schritte */
  const steps = $$('#steps li'), pics = $$('.proc-pics figure'), no = $('#stepNo'), box = $('.proc-pics');
  const setStep = i => { steps.forEach((s, k) => s.classList.toggle('on', k === i)); pics.forEach((p, k) => p.classList.toggle('on', k <= i));
    if (no) no.textContent = String(i + 1).padStart(2, '0'); box.style.setProperty('--rot', (i * 72) + 'deg'); };

  const heroIn = () => {
    gsap.from('.ring img', { scale: .6, rotation: -25, opacity: 0, duration: 2, ease: 'expo.out' });
    gsap.from('.h1 .ln > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .2 });
    gsap.from('.hero .tag, .hero .lead, .hero .ctas', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .45 });
    gsap.from('.ghost', { yPercent: 40, opacity: 0, duration: 2, ease: 'expo.out', delay: .2 });
  };
  const intro = $('#intro');
  if (intro && !document.documentElement.classList.contains('no-intro') && !rm) {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { sessionStorage.setItem('gk-intro', '1'); } catch (e) {} } })
      .to('#intro circle', { strokeDashoffset: 18, duration: 1.2, ease: 'power3.inOut' })
      .to('#intro svg', { scale: 14, opacity: 0, duration: 1, ease: 'expo.in' }, '+=.15')
      .to('#intro', { opacity: 0, duration: .4 }, '-=.25')
      .add(heroIn, '-=.5');
  } else { intro && intro.remove(); if (!rm) heroIn(); }

  if (rm) { pics.forEach(p => p.classList.add('on')); return; }

  gsap.to('.ring img', { y: -14, rotation: 3, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  $$('.h2, .big-q').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));

  const mm = gsap.matchMedia();
  mm.add('(min-width: 781px)', () => {
    const hero = $('.hero');
    const rx = gsap.quickTo('.ring', 'rotationY', { duration: 1, ease: 'power3' }), ry = gsap.quickTo('.ring', 'rotationX', { duration: 1, ease: 'power3' });
    const mv = e => { const r = hero.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height;
      hero.style.setProperty('--mx', (nx * 100) + '%'); hero.style.setProperty('--my', (ny * 100) + '%'); rx((nx - .5) * 26); ry((.5 - ny) * 18); };
    hero.addEventListener('mousemove', mv);
    gsap.to('.ghost', { xPercent: -12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.ring', { yPercent: 18, scale: .9, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

    ScrollTrigger.create({ trigger: '.proc-pin', start: 'top top', end: '+=' + (steps.length * 70) + '%', pin: true, scrub: true,
      onUpdate: s => setStep(Math.min(steps.length - 1, Math.floor(s.progress * steps.length))) });
    setStep(0);
    $$('.wr-pics figure').forEach((f, i) => gsap.from(f, { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', delay: (i % 3) * .08, scrollTrigger: { trigger: '.wr-pics', start: 'top 80%' } }));
    gsap.from('.gem-pic img', { scale: 1.3, ease: 'none', scrollTrigger: { trigger: '.gem', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.trio', { y: -120, rotation: 14, ease: 'none', scrollTrigger: { trigger: '.mst', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.v2', { y: 100, ease: 'none', scrollTrigger: { trigger: '.visit', start: 'top bottom', end: 'center center', scrub: true } });
  });
  mm.add('(max-width: 780px)', () => { pics.forEach(p => p.classList.add('on'));
    ScrollTrigger.create({ trigger: '.steps', start: 'top 70%', end: 'bottom 40%', onUpdate: s => setStep(Math.min(steps.length - 1, Math.floor(s.progress * steps.length))) }); });

  $$('.vit-grid figure').forEach((f, i) => gsap.from(f, { y: 50, opacity: 0, duration: 1, ease: 'expo.out', delay: (i % 4) * .06, scrollTrigger: { trigger: f, start: 'top 92%' } }));
  $$('[data-count]').forEach(el => { const end = +el.dataset.count, o = { v: end - 40 };
    gsap.to(o, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' }, onUpdate: () => el.textContent = Math.round(o.v) }); });

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
