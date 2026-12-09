(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }); window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -70 }); } }));
  }
  const hdr = $('.hdr'), mbar = $('.mbar'); let last = 0;
  const onScroll = () => { const y = scrollY; hdr.classList.toggle('solid', y > 40); hdr.classList.toggle('up', y > 500 && y > last);
    if (mbar) mbar.classList.toggle('hide', y < innerHeight * .8 || y > document.body.scrollHeight - innerHeight * 1.6); last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const bar = $('.progress i');
  addEventListener('scroll', () => { const H = document.documentElement.scrollHeight - innerHeight; if (bar) bar.style.transform = `scaleX(${H > 0 ? scrollY / H : 0})`; }, { passive: true });
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    $$('a,button,label').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('big')); el.addEventListener('mouseleave', () => cur.classList.remove('big')); });
  }
  /* Leistungen: Bild wechselt mit der Auswahl */
  const img = $('#svcImg'), items = $$('#svcList li');
  const pick = li => { items.forEach(x => x.classList.toggle('on', x === li)); const src = `img/${li.dataset.img}.webp`;
    if (img && !img.src.endsWith(src)) { img.style.opacity = 0; setTimeout(() => { img.src = src; img.onload = () => img.style.opacity = 1; }, 220); } };
  items.forEach(li => { const b = li.querySelector('button'); b.addEventListener('mouseenter', () => pick(li)); b.addEventListener('focus', () => pick(li)); b.addEventListener('click', () => pick(li)); });
  if (items[0]) items[0].classList.add('on');

  const form = $('#anfrage');
  if (form) form.addEventListener('submit', e => { e.preventDefault(); const d = new FormData(form);
    if (!d.get('name')) { form.name.focus(); form.name.setAttribute('aria-invalid', 'true'); return; }
    const body = `Thema: ${d.get('art')}\n\n${d.get('msg') || ''}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel') || '-'}`;
    location.href = `mailto:info@raumausstatterwernerreuther.de?subject=${encodeURIComponent('Anfrage: ' + d.get('art'))}&body=${encodeURIComponent(body)}`; });

  $$('[data-count]').forEach(el => { const n = +el.dataset.count, o = { v: n - 60 };
    gsap.to(o, { v: n, duration: 1.8, ease: 'expo.out', onUpdate: () => el.textContent = Math.round(o.v), scrollTrigger: { trigger: el, start: 'top 90%' } }); });


  /* Musterfächer: antippen, wischen, Pfeile, Großansicht */
  const sws = $$('.sw'), fanNo = $('#fanNo'); let act = 2;
  const step = () => matchMedia('(max-width: 780px)').matches ? 18 : 15;
  const setFan = k => { act = Math.max(0, Math.min(sws.length - 1, k));
    sws.forEach((s, i) => { const o = i - act; s.style.setProperty('--r', (o * step()) + 'deg'); s.style.zIndex = 10 - Math.abs(o);
      s.classList.toggle('on', o === 0); s.classList.toggle('r', o > 0); s.setAttribute('aria-current', o === 0 ? 'true' : 'false'); });
    if (fanNo) fanNo.textContent = String(act + 1).padStart(2, '0'); };
  const lbList = sws.map(s => ({ src: s.querySelector('img').src, alt: s.querySelector('img').alt, cap: s.querySelector('figcaption').textContent.replace(/^\d+/, '') }));
  sws.forEach((s, i) => { s.tabIndex = 0; s.setAttribute('role', 'button');
    s.addEventListener('click', () => { if (fanMoved) return; if (i === act) window.LB && LB.open(lbList, i); else setFan(i); });
    s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); s.click(); } }); });
  $('.fn-p') && $('.fn-p').addEventListener('click', () => setFan(act - 1));
  $('.fn-n') && $('.fn-n').addEventListener('click', () => setFan(act + 1));
  let fx = null, fanMoved = false; const fanEl = $('.fan');
  if (fanEl) { fanEl.addEventListener('pointerdown', e => { fx = e.clientX; fanMoved = false; });
    fanEl.addEventListener('pointermove', e => { if (fx !== null && Math.abs(e.clientX - fx) > 10) fanMoved = true; });
    fanEl.addEventListener('pointerup', e => { if (fx === null) return; const dx = e.clientX - fx; fx = null; if (Math.abs(dx) > 40) setFan(act + (dx < 0 ? 1 : -1)); setTimeout(() => fanMoved = false, 0); }); }
  setFan(2); addEventListener('resize', () => setFan(act));

  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .1 });
    gsap.from('.hero .tag, .hero .lead, .hero .ctas', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .3 });
    /* Musterfächer: Karten steigen gestapelt auf und fächern sich auf */
    gsap.from('.sw', { y: 260, opacity: 0, duration: 1.6, ease: 'expo.out', stagger: { each: .07, from: 'center' }, delay: .1, clearProps: 'transform,opacity' });
  };
  const intro = $('#intro');
  if (intro && !document.documentElement.classList.contains('no-intro') && !rm) {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { sessionStorage.setItem('wr-intro', '1'); } catch (e) {} } })
      .from('.i-word > *', { yPercent: 110, duration: .9, ease: 'expo.out', stagger: .1 })
      .to('.i-word', { opacity: 0, duration: .4, delay: .5 })
      .to('.i-c.l', { xPercent: -100, duration: 1.2, ease: 'expo.inOut' }, '-=.1')
      .to('.i-c.r', { xPercent: 100, duration: 1.2, ease: 'expo.inOut' }, '<')
      .add(heroIn, '-=.9');
  } else { intro && intro.remove(); if (!rm) heroIn(); }

  if (rm) return;
  $$('.h2').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
  const mm = gsap.matchMedia();
  mm.add('(min-width: 781px)', () => {
    gsap.to('.fan', { y: 120, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    const fr = gsap.quickTo('.fan', 'rotation', { duration: 1.2, ease: 'power3' });
    gsap.set('.fan', { transformOrigin: '50% 160%' });
    window.addEventListener('pointermove', e => fr((e.clientX / innerWidth - .5) * 5));
    gsap.to('.hero-txt', { yPercent: -15, opacity: .3, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  });
  gsap.from('.pol-pic img', { scale: 1.3, ease: 'none', scrollTrigger: { trigger: '.pol', start: 'top bottom', end: 'center center', scrub: true } });
  gsap.from('.pol-pic', { clipPath: 'circle(10% at 50% 50%)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.pol', start: 'top 70%' } });
  gsap.from('.team-pic', { clipPath: 'inset(0 0 100% 0)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: '.team', start: 'top 70%' } });
  gsap.from('#svcList li', { y: 24, opacity: 0, duration: .9, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: '#svcList', start: 'top 82%' } });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
