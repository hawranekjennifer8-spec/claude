(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desk = () => innerWidth >= 900;
  gsap.registerPlugin(ScrollTrigger);

  /* Spezialitäten – Namen und Angaben von metzgerei-brauer.de */
  const T = [
    ['Der Alte Heinrich', 'Das Beste aus der Schweinekeule – mild gesalzen, über Buchenholz geräuchert, drei Monate gereift. Echt nur mit dem Einbrand „AH“.', 'Hausspezialität'],
    ['Delkenheimer Ländchesdom Schinken', 'Einer unserer Schinken aus eigener Herstellung – eine Spezialität, die man bei uns probiert haben muss.', ''],
    ['Kesselfrische Fleischwurst', 'Buchstäblich Gold wert: mehrfach mit der Goldmedaille der Hessischen Fleischwurst-Meisterschaft prämiert.', 'Gold · Hessische Meisterschaft'],
    ['Sportplatzbratwurst', 'Unsere beliebte Bratwurst – aus der eigenen Wurstküche in Delkenheim.', ''],
    ['Delkenheimer Weißwürstchen', 'Seit mehreren Jahren beliefern wir das Rheingau Gourmet & Wein Festival mit unseren legendären Weißwürsten.', 'Rheingau Gourmet & Wein Festival'],
    ['Salami, Leber- & Blutwurst', 'Wurst nach den alten Rezepturen der Familie – rund 90 Prozent unserer Wurstwaren stellen wir selbst her.', ''],
    ['Unser Senf', 'Gold-gelb in der Farbe, pikant würzig im Geschmack – für uns hergestellt in einer kleinen Senfmanufaktur. Passt ideal zu Schinken und Wurst.', '']
  ];
  const signs = $('#signs');
  signs.innerHTML = T.map((t, i) => `<div class="sign${i === 0 ? ' open' : ''}"><button type="button" aria-expanded="${i === 0}" aria-controls="sb${i}"><span class="no">${String(i + 1).padStart(2, '0')}</span><span class="nm">${t[0]}</span><span class="pl" aria-hidden="true"></span></button><div class="bd" id="sb${i}" role="region"><div><p>${t[1]}</p>${t[2] ? `<span class="badge">${t[2]}</span>` : ''}</div></div></div>`).join('');
  $$('.sign button').forEach(b => b.addEventListener('click', () => {
    const s = b.parentElement, o = !s.classList.contains('open');
    $$('.sign').forEach(x => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
    if (o) { s.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    setTimeout(() => ScrollTrigger.refresh(), 650);
  }));

  /* Geschäfte */
  const S = [
    { a: 'Burgweg 4<br>65205 Wiesbaden-Delkenheim', t: '06122 3739', tl: '+4961223739', q: 'Metzgerei+Brauer+Burgweg+4+65205+Wiesbaden',
      h: ['7:30–13:00 · 15:00–18:00', '7:30–13:00 · 15:00–18:00', '7:30–13:00', '7:30–13:00 · 15:00–18:00', '7:30–13:00 · 15:00–18:00', '7:00–12:30'] },
    { a: 'Oberpfortstraße 7<br>65205 Wiesbaden-Nordenstadt', t: '06122 4532', tl: '+4961224532', q: 'Metzgerei+Brauer+Oberpfortstra%C3%9Fe+65205+Wiesbaden-Nordenstadt',
      h: ['8:00–12:30 · 15:00–18:00', '8:00–12:30 · 15:00–18:00', '8:00–12:30', '8:00–12:30 · 15:00–18:00', '8:00–12:30 · 15:00–18:00', '7:30–12:30'] }
  ];
  const D = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
  const today = (new Date().getDay() + 6) % 7;
  const shopP = $('#shopP'), stabs = $$('.shops .tab');
  const showShop = (i, anim) => {
    stabs.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; });
    shopP.setAttribute('aria-labelledby', 'sh' + i);
    const s = S[i];
    shopP.innerHTML = `<div><address>${s.a}</address><a class="tel" href="tel:${s.tl}">Telefon ${s.t}</a><div class="ctas"><a class="btn" href="https://www.google.com/maps/search/?api=1&amp;query=${s.q}" target="_blank" rel="noopener">Route planen ↗</a><a class="btn btn-line" href="tel:${s.tl}">Anrufen</a></div></div>
      <table class="hours"><caption class="skip">Öffnungszeiten</caption><tbody>${D.map((d, k) => `<tr${k === today ? ' class="today"' : ''}><th scope="row">${d}</th><td>${s.h[k] || 'geschlossen'}</td></tr>`).join('')}</tbody></table>`;
    if (anim && !rm) gsap.from(shopP.children, { y: 18, opacity: 0, duration: .8, ease: 'expo.out', stagger: .06 });
  };
  stabs.forEach((b, i) => { b.addEventListener('click', () => showShop(i, true)); b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); const n = (i + d + 2) % 2; stabs[n].focus(); showShop(n, true); }); });
  showShop(0, false);

  /* Smooth Scroll, Menü, Header */
  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }); window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const mb = $('.menu-btn'), mn = $('.mnav');
  const closeMenu = () => { if (mn.hidden) return; mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('menu-open'); lenis && lenis.start(); };
  mb.addEventListener('click', () => { if (mn.hidden) { mn.hidden = false; mb.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('menu-open'); lenis && lenis.stop(); } else closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); lenis ? lenis.scrollTo(t, { offset: -20 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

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
  const figs = $$('[data-lb]').sort((a, b) => a.dataset.lb - b.dataset.lb);
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Hero: Der Einbrand – Reifeprotokoll beim Scrollen */
  const lis = $$('.steps li'), dayN = $('#dayN');
  const setStep = p => { const k = Math.min(lis.length, Math.floor(p * (lis.length + .4))); lis.forEach((l, j) => l.classList.toggle('on', j < k)); dayN.textContent = Math.round(Math.min(1, p / .82) * 90); };
  let st = null;
  const makeScroll = () => {
    st && (st.kill(), st = null);
    gsap.set(['.hero-txt', '.steps', '#shotIn', '.ring circle', '.stage-hint'], { clearProps: 'all' });
    if (rm) { gsap.set('.steps', { autoAlpha: 0 }); return; }
    const z = desk() ? 1.42 : 1.3;
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#stage', start: 'top top', end: desk() ? '+=170%' : '+=150%', pin: true, scrub: .8, invalidateOnRefresh: true,
      onUpdate: s => setStep(Math.max(0, (s.progress - .14) / .8)) } });
    tl.to('.stage-hint', { opacity: 0, duration: .06 }, 0)
      .to('.hero-txt', { autoAlpha: 0, y: -30, duration: .12 }, .02)
      .fromTo('.steps', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .12, immediateRender: false }, .1)
      .fromTo('#shotIn', { scale: 1 }, { scale: z, duration: .78, ease: 'power1.inOut', immediateRender: false }, .14)
      .fromTo('.ring circle', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .14, immediateRender: false }, .82)
      .to({}, { duration: .06 });
    st = tl.scrollTrigger;
  };
  let w0 = innerWidth;
  addEventListener('resize', () => { if (Math.abs(innerWidth - w0) < 40) return; w0 = innerWidth; makeScroll(); ScrollTrigger.refresh(); });

  const heroIn = () => {
    gsap.fromTo('#shotIn', { opacity: 0, filter: 'brightness(.15)' }, { opacity: 1, filter: 'brightness(1)', duration: 2.2, ease: 'power2.out', clearProps: 'filter' });
    gsap.from('.ember', { opacity: 0, duration: 2.6, delay: .8, ease: 'power2.out' });
    gsap.from('.sparks', { opacity: 0, duration: 1, delay: 1.4 });
    gsap.from('.h1 .ln > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .35 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas, .hero-txt .award', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .55 });
  };
  makeScroll();
  const intro = $('#intro');
  if (rm || document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); if (!rm) heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 24, scale: .86, opacity: 0, duration: 1.3, ease: 'expo.out' })
      .from('#intro p', { y: 20, opacity: 0, duration: .9, ease: 'expo.out' }, .5)
      .to('#intro', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, 1.7)
      .add(heroIn, 1.85);
  }

  if (!rm) {
    /* Zähler */
    $$('.f-grid b').forEach(b => { const n = +b.dataset.n, sfx = b.dataset.s || '', o = { v: n === 1923 ? 1800 : 0 };
      gsap.to(o, { v: n, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 90%' }, onUpdate: () => b.textContent = Math.round(o.v) + sfx }); });
    $$('.h2, .h-txt p, .f-grid div, .sign, .tl-i b, .tl-i p, .p-list li, .g-txt > p, .xmas, .shops, .j-in > div, address').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
    $$('.t-pic, .p-pic, .g-pic, .hist').forEach(el => gsap.from(el, { clipPath: 'inset(12% 10% 12% 10%)', opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
    gsap.to('.tl-line i', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.tl', start: 'top 70%', end: 'bottom 70%', scrub: .6 } });
    gsap.to('.p2', { y: -50, ease: 'none', scrollTrigger: { trigger: '.p-grid', start: 'top bottom', end: 'bottom top', scrub: .8 } });
  }
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
