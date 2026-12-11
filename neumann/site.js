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
  const sel = $('select[name=anliegen]');
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); if (a.dataset.anliegen && sel) sel.value = a.dataset.anliegen; lenis ? lenis.scrollTo(t, { offset: -10 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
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

  /* Anfrage als E-Mail */
  const form = $('#anfrage');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form), err = form.querySelector('.f-err');
    if (!d.get('anliegen') || !d.get('name') || !d.get('tel') || !d.get('ds')) { err.hidden = false; return; }
    err.hidden = true;
    const body = `Anliegen: ${d.get('anliegen')}\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nWunschtermin: ${d.get('datum') || '–'} ${d.get('zeit') || ''}\n\n${d.get('msg') || ''}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:kontakt@dachdecker-frankfurt.eu?subject=${encodeURIComponent('Anfrage: ' + d.get('anliegen'))}&body=${encodeURIComponent(body)}`;
  });

  /* Hero: Reihe um Reihe gedeckt – dann öffnet sich das Dach */
  const rows = $$('.row');
  const sizeTiles = () => { const w = $('.deck').offsetWidth; const n = Math.max(5, Math.round(w / 70)); rows.forEach(r => r.style.setProperty('--tw', (w / n) + 'px')); };
  sizeTiles(); addEventListener('resize', sizeTiles);
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .1 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .45 });
    const mob = innerWidth <= 860;
    const tl = gsap.timeline(mob ? { scrollTrigger: { trigger: '.deck', start: 'top 78%' } } : { delay: .2 });
    tl.from(rows, { yPercent: -60, opacity: 0, duration: .75, ease: 'expo.out', stagger: .2 })
      .from($$('.row b, .row span'), { x: -12, opacity: 0, duration: .6, ease: 'expo.out', stagger: .1 }, .25)
      .to(rows.slice().reverse(), { xPercent: 105, duration: 1.05, ease: 'expo.inOut', stagger: .11 }, '+=.7')
      .fromTo('.deck-photo img', { scale: 1.16 }, { scale: 1, duration: 2.6, ease: 'expo.out' }, '-=1.1')
      .to('.deck figcaption', { opacity: 1, duration: .8, ease: 'expo.out' }, '-=1.6');
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); gsap.set(rows, { xPercent: 105 }); gsap.set('.deck figcaption', { opacity: 1 }); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out' })
      .from('#intro span', { y: 10, opacity: 0, duration: .9, ease: 'expo.out' }, .3)
      .to('#intro img, #intro span', { y: -14, opacity: 0, duration: .55, ease: 'power2.in' }, 1.35)
      .to('#intro', { opacity: 0, duration: .6, ease: 'power2.inOut' }, 1.6)
      .add(heroIn, 1.5);
  }
  if (rm) return;

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Zahlen */
  $$('[data-n]').forEach(b => { const n = +b.dataset.n, o = { v: +(b.dataset.from || 0) }; gsap.to(o, { v: n, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 90%' }, onUpdate: () => b.textContent = Math.round(o.v) }); });

  /* Einblicke: Schritt für Schritt (Desktop angeheftet) */
  const sf = $$('.sf'), st = $$('.steps li'), cnt = $('.sf-count b'); let si = 0;
  const show = n => { if (n === si) return; const out = sf[si], inn = sf[n]; si = n;
    st.forEach((l, j) => l.classList.toggle('on', j === n)); cnt.textContent = String(n + 1).padStart(2, '0');
    gsap.killTweensOf([out, inn]); sf.forEach(f => { if (f !== out && f !== inn) f.classList.remove('on'); });
    inn.classList.add('on'); gsap.set(inn, { zIndex: 2 }); gsap.set(out, { zIndex: 1 });
    gsap.fromTo(inn, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .9, ease: 'expo.inOut', onComplete: () => { out.classList.remove('on'); gsap.set(inn, { clearProps: 'zIndex' }); } });
    gsap.fromTo(inn.querySelector('img'), { scale: 1.12 }, { scale: 1, duration: 1.4, ease: 'expo.out' });
  };
  const mm = gsap.matchMedia();
  mm.add('(min-width: 861px)', () => {
    ScrollTrigger.create({ trigger: '.story-in', start: 'top 100px', end: () => '+=' + innerHeight * .55 * (sf.length - 1), pin: true, pinSpacing: true,
      onUpdate: s => show(Math.min(sf.length - 1, Math.floor(s.progress * sf.length * .999))) });
  });
  mm.add('(max-width: 860px)', () => {
    sf.forEach(f => gsap.from(f, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.2, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 88%' } }));
  });

  /* Dachwartung: Prüfpunkte werden nacheinander abgehakt */
  const li = $$('.scan li');
  ScrollTrigger.create({ trigger: '.scan', start: 'top 72%', once: true, onEnter: () => {
    gsap.fromTo('.scan-line', { top: '0%', opacity: 1 }, { top: '100%', duration: 2.6, ease: 'none', repeat: -1 });
    li.forEach((l, j) => gsap.delayedCall(.35 + j * .38, () => l.classList.add('ok')));
  } });
  gsap.from('.scan', { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.scan', start: 'top 88%' } });

  /* Zitat, Chips, Generationen, Karten */
  gsap.from('.quote p', { yPercent: 18, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.quote', start: 'top 85%' } });
  gsap.from('.gens li', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .14, scrollTrigger: { trigger: '.gens', start: 'top 85%' } });
  $$('.facts-in > div, .card, .chips li, .k-list > div, .k-form, .tr-note').forEach(el => gsap.from(el, { y: 26, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
