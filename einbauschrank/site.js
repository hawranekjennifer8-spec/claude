(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* Lenis, Menü, Header */
  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    window.__lenis = lenis;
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
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure[data-lb]')));
  }

  /* Großansicht */
  $$('.rm-b').forEach(b => b.addEventListener('click', () => window.LB && LB.open(JSON.parse(b.dataset.set), 0)));
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Anfrage als E-Mail */
  const form = $('#anfrage');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form), err = form.querySelector('.f-err');
    if (!d.get('raum') || !d.get('name') || !d.get('tel') || !d.get('ort') || !d.get('ds')) { err.hidden = false; return; }
    err.hidden = true;
    const body = `Raum: ${d.get('raum')}\nOrt: ${d.get('ort')}\nUngefähre Breite: ${d.get('meter') || '–'} lfm\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nE-Mail: ${d.get('mail') || '–'}\nInteresse an Erstberatung vor Ort: ${d.get('erst') ? 'ja' : 'nein'}\n\n${d.get('msg') || ''}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:info@der-einbauschrank.de?subject=${encodeURIComponent('Anfrage Einbauschrank: ' + d.get('raum'))}&body=${encodeURIComponent(body)}`;
  });

  /* Innenleben: Schrank öffnet sich Schritt für Schritt */
  const sq = $$('.in-stage .sq'), tags = $$('.in-list li'), ibar = $('.in-bar i'); let si = 0;
  const showSq = n => { if (n === si) return; sq[si].classList.remove('on'); sq[n].classList.add('on'); si = n;
    tags.forEach((t, j) => t.classList.toggle('on', j === n)); };

  /* Hero */
  const draft = $('.draft');
  const dimPaths = $$('.dr-dim path');
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .1 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas, .hero-txt .areas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .4 });
    const mob = innerWidth <= 860;
    gsap.timeline(mob ? { scrollTrigger: { trigger: '.draft', start: 'top 75%' } } : { delay: .2 })
      .from('.dr-frame', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' })
      .from('.dr-e img', { scale: 1.08, duration: 2, ease: 'expo.out' }, '<.3')
      .from(dimPaths.filter(p => !p.classList.contains('gold')), { opacity: 0, duration: .9, ease: 'power2.out', stagger: .2 }, '-=1')
      .from('.dr-dim .gold', { opacity: 0, duration: .6 }, '-=.3')
      .set('.dr-scan', { opacity: 1, top: '0%' }, '+=.5')
      .to('.dr-scan', { top: '100%', duration: 1.8, ease: 'power2.inOut' })
      .fromTo('.dr-e', { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.8, ease: 'power2.inOut', onComplete: () => draft.classList.add('done') }, '<')
      .fromTo('.dr-f img', { scale: 1.06 }, { scale: 1, duration: 2.4, ease: 'expo.out' }, '<')
      .to('.dr-scan', { opacity: 0, duration: .3 })
      .to('.dr-dim .gold', { opacity: 0, duration: .8 }, '<');
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); draft.classList.add('done'); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 24, opacity: 0, scale: .94, duration: 1.1, ease: 'expo.out' })
      .to('#intro img', { y: -14, opacity: 0, duration: .55, ease: 'power2.in' }, 1.3)
      .to('#intro', { opacity: 0, duration: .6, ease: 'power2.inOut' }, 1.55)
      .add(heroIn, 1.45);
  }
  if (rm) return;

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Innenleben: Desktop angeheftet, Handy durch Scrollen */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 861px)', () => {
    ScrollTrigger.create({ trigger: '.innen-in', start: 'center center', end: () => '+=' + innerHeight * 1.6, pin: true, pinSpacing: true,
      onUpdate: s => { showSq(Math.min(sq.length - 1, Math.floor(s.progress * sq.length * .999))); ibar.style.transform = `scaleX(${s.progress})`; } });
  });
  mm.add('(max-width: 860px)', () => {
    ScrollTrigger.create({ trigger: '.in-stage', start: 'top 70%', end: () => '+=' + innerHeight * 1.1,
      onUpdate: s => { showSq(Math.min(sq.length - 1, Math.floor(s.progress * sq.length * .999))); ibar.style.transform = `scaleX(${s.progress})`; } });
  });

  /* Raumlinien zeichnen sich */
  const rl = $$('.rl-svg path');
  gsap.from(rl, { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 1.4, ease: 'expo.out', stagger: .15, scrollTrigger: { trigger: '.rl-m', start: 'top 70%' } });
  gsap.from('.gb-bar i', { scaleX: 0, transformOrigin: '0 50%', duration: 1.2, ease: 'expo.out', stagger: .2, scrollTrigger: { trigger: '.gold-box', start: 'top 85%' } });

  /* Karten, Details, Preise */
  gsap.set('.rm', { y: 40, opacity: 0 });
  ScrollTrigger.batch('.rm', { start: 'top 94%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .08, clearProps: 'transform,opacity' }) });
  gsap.set('.dt', { y: 30, opacity: 0 });
  ScrollTrigger.batch('.dt', { start: 'top 95%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .06, clearProps: 'transform,opacity' }) });
  $$('.steps li, .pc, .q, .ab-pics figure, .k-list > div, .k-form, .bio-in > *').forEach(el => gsap.from(el, { y: 26, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
