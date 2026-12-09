(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desk = () => innerWidth >= 900;
  gsap.registerPlugin(ScrollTrigger);

  /* Sortiment – Produktnamen von oliocetowiesbaden.de (Schreibfehler korrigiert) */
  const S = [
    ['Essige', 'Beste, natürliche Zutaten – mit dem Wissen aus jahrzehntelanger Erfahrung zu einzigartigen Essigspezialitäten verarbeitet.',
      ['Aceto Balsamico di Modena I.G.P. – Gold', 'Aceto Balsamico di Modena I.G.P. – Silber', 'Aceto Balsamico di Modena I.G.P. – Bronze', 'Aceto Balsamico di Modena IGP, Fattoria Estense', 'Balsam Torro Essig, nach Sherry-Art', 'Whisky-Balsam-Essig', 'Apfel-Aperitif-Essig mit Orange', 'Dattel-Haselnuss-Essig-Creme', 'Williams-Christ-Birne-Crema', 'Zitrone & Essig']],
    ['Öle', 'Von Nuss- und Saatenölen bis hin zu Olivenöl – fantastische Begleiter für die Gourmetküche.',
      ['Natives Olivenöl extra, Riviera dei Fiori DOP', 'Natives Olivenöl extra, Il Genio IGP Montalbano', 'Olivenöl Galantino, Apulien, mittelfruchtig', 'Olivenöl aus Kalabrien', 'Olivenöl mit weißem Trüffel, Ligurien', 'Olivenöl extra nativ mit Zitrone aus Apulien', 'Olivenöl nativ extra mit Limette aus Griechenland', 'Olivenöl mit Kräutern der Provence', 'Walnussöl aus gerösteten Nüssen, Frankreich', 'Traubenkernöl, Frankreich']],
    ['Senfe & Saucen', 'Senfe und Saucen sollen nicht den Geschmack der Speise überdecken, sondern hervorzaubern und veredeln.',
      ['Wiesbadener Senf mit 9 Kräutern', 'Honig-Senf aus Deutschland', 'Hessischer Apfel trifft Senf', 'Mango-Chili-Aufstrich mit feinen Mangostücken', 'Tomaten-Aufstrich mit Basilikum und Grünkern', 'Kräuterbutter-Blend – der Grillklassiker', 'Patatas Bravas Hot Dip', 'Ghost Pepper BBQ Sauce, sehr scharf', 'Roasted Garlic Aioli']],
    ['Destillate', 'Edle Destillate für besondere Momente – mit Fachleuten der Brennergilde jedes Jahr aufs Neue verkostet und fein selektiert.',
      ['Grappa di Nebbiolo Barolo Barrique', 'Grappa di Moscato Invecchiata', 'Alter Haselnuss – Spirituose', 'Apfelbrand Gold von Frankfurter Streuobstwiesen', 'Wiesbadener Knoblauchkönig Kräuterbitter', 'Bio Dry Gin aus Wiesbaden']],
    ['Aus der Region', 'Besondere, gute Produkte aus der Region veredeln Ihr Essen oder lassen sich auch einfach gut verschenken.',
      ['Wiesbadener Hot Sauce No. 1', 'Wiesbadener Hot Sauce No. 2', 'Wiesbadener Hot Sauce No. 3', 'Wiesbadener Currysauce – extra scharf', 'Wiesbadener Salatsauce', 'Wiesbadener Weihnachtssauce', 'Wiesbadener Geschirrtuch, Neroberg weiß']]
  ];

  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }); window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const mb = $('.menu-btn'), mn = $('.mnav');
  const closeMenu = () => { if (mn.hidden) return; mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('menu-open'); lenis && lenis.start(); };
  mb.addEventListener('click', () => { if (mn.hidden) { mn.hidden = false; mb.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('menu-open'); lenis && lenis.stop(); } else closeMenu(); });
  $$('.mnav a').forEach(a => a.addEventListener('click', closeMenu));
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

  /* Sortiment-Tabs */
  const tabs = $('.tabs'), list = $('#sortList'), intro0 = $('#sortIntro');
  tabs.innerHTML = S.map((c, i) => `<button type="button" role="tab" class="tab" id="st${i}" aria-controls="sortList" aria-selected="false">${c[0]}</button>`).join('');
  list.setAttribute('role', 'tabpanel');
  const tb = $$('.tab', tabs);
  const showS = (i, anim) => { tb.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; });
    list.setAttribute('aria-labelledby', 'st' + i);
    intro0.textContent = S[i][1];
    list.innerHTML = S[i][2].map(p => `<li>${p}</li>`).join('');
    if (anim && !rm) { gsap.fromTo(intro0, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out' }); gsap.fromTo($$('li', list), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out', stagger: .035 }); }
    ScrollTrigger.refresh(); };
  tb.forEach((b, i) => { b.addEventListener('click', () => showS(i, true)); b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); const n = (i + d + tb.length) % tb.length; tb[n].focus(); showS(n, true); }); });
  showS(0, false);

  /* Großansicht */
  const figs = $$('[data-lb]').sort((a, b) => a.dataset.lb - b.dataset.lb);
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Hero: Öl läuft in die Flasche → flutet die Bühne → Blick an den echten Zapfhahn */
  const LV = { empty: 640, start: 360, full: 178 };
  gsap.set('#level', { y: rm ? LV.full : LV.empty });
  gsap.set('#sclipR', { attr: { y: -96, height: 0 } });
  let st = null;
  const makeScroll = () => {
    st && (st.kill(), st = null);
    gsap.set(['#flood', '#photo', '#photo img', '.bottle-wrap', '.hero-txt', '.stage-hint', '.glow'], { clearProps: 'opacity,transform' });
    if (rm) return;
    const d = desk();
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: d ? '.hero' : '#stage', start: 'top top', end: d ? '+=150%' : '+=110%', pin: true, scrub: .8, invalidateOnRefresh: true } });
    tl.to('.stage-hint', { opacity: 0, duration: .08 }, 0)
      .fromTo('#level', { y: LV.start }, { y: LV.full, duration: .34, ease: 'power1.inOut', immediateRender: false }, 0)
      .fromTo('#sclipR', { attr: { y: -96, height: 720 } }, { attr: { y: 624, height: 0 }, duration: .12, immediateRender: false }, .28);
    if (d) tl.to('.hero-txt', { opacity: 0, y: -40, duration: .26 }, .04);
    tl.fromTo('#flood', { yPercent: 100 }, { yPercent: 0, duration: .34, ease: 'power1.in' }, .36)
      .to('.bottle-wrap', { scale: 1.12, opacity: 0, duration: .16 }, .56)
      .to('.glow', { opacity: 0, duration: .1 }, .6)
      .set('#photo', { opacity: 1 }, .7)
      .fromTo('#photo img', { scale: 1.16 }, { scale: 1, duration: .3 }, .7)
      .to('#flood', { opacity: 0, duration: .26 }, .72);
    st = tl.scrollTrigger;
  };
  let w0 = innerWidth;
  addEventListener('resize', () => { if (Math.abs(innerWidth - w0) < 40) return; w0 = innerWidth; makeScroll(); ScrollTrigger.refresh(); });

  const heroIn = () => {
    gsap.from('.bottle-wrap', { y: 60, opacity: 0, duration: 1.4, ease: 'expo.out' });
    gsap.from('.glow', { opacity: 0, scale: .7, duration: 2, ease: 'expo.out' });
    gsap.to('#sclipR', { attr: { height: 720 }, duration: .6, ease: 'power2.in', delay: .5 });
    gsap.fromTo('#level', { y: LV.empty }, { y: LV.start, duration: 2.4, ease: 'power2.out', delay: .85 });
    gsap.from('.h1 .ln > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .3 });
    gsap.from('.hero .tag, .hero .lead, .hero .ctas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .5 });
  };
  makeScroll();
  const intro = $('#intro');
  if (rm || document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); if (!rm) heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { sessionStorage.setItem('oc-intro', '1'); } catch (e) {} } })
      .from('#intro img', { y: 24, scale: .8, opacity: 0, duration: 1.3, ease: 'expo.out' })
      .from('#intro p', { y: 20, opacity: 0, duration: .9, ease: 'expo.out' }, .5)
      .to('#intro', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, 1.7)
      .add(heroIn, 1.9);
  }

  if (!rm) {
    $$('.h2, .zapf-txt > p, .sort-body, .manuka-in p, .mgo li, .laden-txt > p, .chips li, address, .info > div').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
    $$('.zp, .laden-pic').forEach(el => gsap.from(el, { clipPath: 'inset(14% 10% 14% 10%)', opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
    gsap.to('.zp2', { y: -70, ease: 'none', scrollTrigger: { trigger: '.zapf-pics', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.timeline({ scrollTrigger: { trigger: '#ladenReveal', start: 'top 85%', end: 'top 5%', scrub: .6 } })
      .to('#ladenReveal', { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }, 0)
      .to('#ladenReveal img', { scale: 1, ease: 'none' }, 0);
    gsap.from('.manuka-pic img', { scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.manuka-pic', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.biene', { y: -14, x: 8, duration: 2.6, ease: 'sine.inOut', repeat: -1, yoyo: true });
  }
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
