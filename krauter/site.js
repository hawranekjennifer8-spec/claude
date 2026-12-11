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
    bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure[data-lb],.pick label,summary')));
  }

  /* Großansicht */
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent.trim() : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Anfrage als E-Mail */
  const form = $('#anfrage');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form), err = form.querySelector('.f-err');
    if (!d.get('wer') || !d.get('name') || !d.get('tel') || !d.get('ds')) { err.hidden = false; return; }
    err.hidden = true;
    const th = d.getAll('thema').join(', ') || '–';
    const body = `Anfrage Erstberatung\n\nIch bin: ${d.get('wer')}\nThemen: ${th}\nOrt des Objekts: ${d.get('ort') || '–'}\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\n\n${d.get('msg') || ''}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:info@krauter-mainz.de?subject=${encodeURIComponent('Anfrage Erstberatung – ' + th)}&body=${encodeURIComponent(body)}`;
  });

  /* Techniken */
  const tl = $$('.tech-list li'), ti = $$('.tech-stage img');
  const setT = i => { tl.forEach((l, j) => l.classList.toggle('on', j === i)); ti.forEach((m, j) => m.classList.toggle('on', j === i)); };
  tl.forEach((l, i) => { const b = l.querySelector('button'); b.addEventListener('click', () => setT(i)); b.addEventListener('mouseenter', () => matchMedia('(hover:hover)').matches && setT(i)); });

  /* Hero: Grund – Putz – Raum */
  const steps = $$('.lay-steps li');
  const step = n => () => steps.forEach((s, j) => s.classList.toggle('on', j === n));
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 108, duration: 1.4, ease: 'expo.out', stagger: .12, delay: .1 });
    gsap.from('.hero-txt .eyebrow, .hero-txt .lead, .hero-txt .ctas, .hero-foot', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .45 });
    const mob = innerWidth <= 860;
    gsap.timeline(mob ? { scrollTrigger: { trigger: '.layers', start: 'top 80%' } } : { delay: .4 })
      .from('.layers', { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'expo.inOut' })
      .set('.edge', { opacity: 1, left: '0%' }, '+=.3')
      .add(step(1))
      .to('.lay-putz', { clipPath: 'inset(0 0% 0 0)', duration: 1.7, ease: 'power2.inOut' }, '<')
      .to('.edge', { left: '100%', duration: 1.7, ease: 'power2.inOut' }, '<')
      .set('.edge', { left: '0%' }, '+=.5')
      .add(step(2))
      .to('.lay-raum', { clipPath: 'inset(0 0% 0 0)', duration: 2, ease: 'power2.inOut' }, '<')
      .to('.edge', { left: '100%', duration: 2, ease: 'power2.inOut' }, '<')
      .fromTo('.lay-raum img', { scale: 1.12 }, { scale: 1, duration: 3, ease: 'expo.out' }, '<.3')
      .to('.edge', { opacity: 0, duration: .5 });
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); gsap.set('.lay-putz,.lay-raum', { clipPath: 'none' }); step(2)(); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'power3.inOut' })
      .from('.i-year', { y: 12, opacity: 0, duration: .8, ease: 'expo.out' }, '-=.4')
      .to('#intro', { opacity: 0, duration: .7, ease: 'power2.inOut' }, '+=.5')
      .add(heroIn, '-=.3');
  }
  if (rm) return;

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Geschichte: waagerecht auf dem Desktop */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 861px)', () => {
    const tr = $('.hist-track'), dist = () => Math.max(0, tr.scrollWidth - innerWidth);
    gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.hist-pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
      onUpdate: s => { $('.hist-bar i').style.transform = `scaleX(${s.progress})`; } } });
  });
  gsap.from('.yr .y', { yPercent: 30, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.hist-track', start: 'top 80%' } });

  /* Einblendungen */
  const y = gsap.utils.toArray('.tech-list li, .classic li, .atmo-txt > p, .atmo-txt .btn, .r, .job, .kt-list > div, .k-form');
  gsap.set(y, { y: 30, opacity: 0 });
  ScrollTrigger.batch(y, { start: 'top 94%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .06, clearProps: 'transform,opacity' }) });
  gsap.fromTo('.atmo-pic img', { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.atmo-pic', start: 'top bottom', end: 'bottom top', scrub: 1 } });
  gsap.fromTo('.atmo-pic', { clipPath: 'inset(12% 12% 12% 12%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.atmo-pic', start: 'top 90%', end: 'top 30%', scrub: 1 } });

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
