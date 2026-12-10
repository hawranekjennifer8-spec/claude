(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desk = () => innerWidth >= 900;
  gsap.registerPlugin(ScrollTrigger);

  /* Spezialitäten im Jahreslauf – Texte von les-deux-messieurs.de */
  const Y = [
    ['Januar', 'Galette des Rois', 'Traditioneller Kuchen zum Dreikönigstag in Frankreich.', '22 cm Durchmesser · ca. 550 g'],
    ['Frühjahr', 'Tartelette aux fraises', 'Frische Erdbeeren auf Frangipane und Vanillecrème – ein Genuss à la française.', ''],
    ['Ganzjährig', 'Canelés de Bordeaux', 'In Bordeaux gibt es sie in jeder Pâtisserie, und sie schmecken verführerisch – eine Spezialität mit einem Hauch Rum.', ''],
    ['November', 'Beaujolais Primeur', 'Traditionell am dritten Donnerstag im November begrüßen wir den neuen Beaujolais. Dazu passt ein Zwiebelkuchen oder ein Flammkuchen.', ''],
    ['Winter', 'Tarte Tatin vom Apfel', 'Ein Apfelküchlein, das anders herum gebacken wird. Warm serviert mit feinem Vanilleeis und Beeren der Saison.', '']
  ];
  /* Macaron-Sorten */
  const M = [['Caramel beurre salé', 'caramel', '#C98A4B'], ['Chocolat', 'chocolat', '#5A3424'], ['Himbeere', 'himbeer', '#E4507A'], ['Pistache', 'pistache', '#A9C27A'], ['Vanille', 'vanille', '#F1E2B8'], ['Citron', 'citron', '#F2D23C']];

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

  /* Jahreslauf */
  const yt = $('.yr-tabs'), yp = $('#yrPanel');
  yt.innerHTML = Y.map((y, i) => `<button type="button" role="tab" class="yr-tab" id="yt${i}" aria-controls="yrPanel" aria-selected="false">${y[0]}</button>`).join('');
  const ytb = $$('.yr-tab', yt);
  const showY = (i, anim) => { ytb.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; }); yp.setAttribute('aria-labelledby', 'yt' + i);
    const y = Y[i]; yp.innerHTML = `<b>${y[1]}</b><p>${y[2]}</p>${y[3] ? `<small>${y[3]}</small>` : ''}`;
    if (anim && !rm) gsap.fromTo(yp.children, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out', stagger: .06 }); };
  ytb.forEach((b, i) => { b.addEventListener('click', () => showY(i, true)); b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); const n = (i + d + ytb.length) % ytb.length; ytb[n].focus(); showY(n, true); }); });
  showY(0, false);

  /* Macarons */
  const fl = $('.flav'), mp = $('#macPic img'), mc = $('#macCap');
  fl.innerHTML = M.map((m, i) => `<button type="button" role="radio" class="fl" aria-checked="${i === 0}" style="--c:${m[2]}"><i></i>${m[0]}</button>`).join('');
  M.forEach(m => { const im = new Image(); im.src = `img/mac-${m[1]}.webp`; });
  const fb = $$('.fl', fl);
  fb.forEach((b, i) => b.addEventListener('click', () => { fb.forEach((x, j) => x.setAttribute('aria-checked', i === j));
    const go = () => { mp.src = `img/mac-${M[i][1]}.webp`; mp.alt = 'Macarons ' + M[i][0]; mc.textContent = M[i][0]; };
    if (rm) return go();
    gsap.to(mp, { opacity: 0, scale: 1.03, duration: .25, ease: 'power2.in', onComplete: () => { go(); gsap.fromTo(mp, { opacity: 0, scale: 1.03 }, { opacity: 1, scale: 1, duration: .6, ease: 'expo.out' }); } });
    gsap.fromTo(mc, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'expo.out', delay: .2 }); }));

  /* Großansicht */
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption b') || f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent : im.alt }; });
  figs.forEach((f, i) => { f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', lbList[i].cap + ' – groß ansehen');
    f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Hero: Vorhang auf → gedeckter Tisch → Vorhang zu: „Venez savourer.“ */
  const stage = $('#stage'), table = $('#table');
  const fit = () => { table.style.width = Math.max(stage.clientWidth, stage.clientHeight * 1.499) + 'px'; };
  fit();
  let st = null;
  const makeScroll = () => {
    st && (st.kill(), st = null);
    gsap.set(['#table', '.card', '.stage-hint', '.motto', '.cur'], { clearProps: 'all' });
    if (rm) { gsap.set('.cur', { display: 'none' }); return; }
    gsap.set('.cur.l', { xPercent: -100, scaleX: .55 }); gsap.set('.cur.r', { xPercent: 100, scaleX: .55 });
    const d = desk();
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: d ? '.hero' : '#stage', start: 'top top', end: d ? '+=140%' : '+=110%', pin: true, scrub: .8, invalidateOnRefresh: true } });
    tl.to('.stage-hint', { opacity: 0, duration: .06 }, 0)
      .to('#table', { scale: 1.12, duration: .7, ease: 'power1.inOut' }, 0);
    if (d) tl.to('.card', { y: -60, opacity: 0, duration: .3, ease: 'power1.in' }, .12);
    tl.to('.cur.l', { xPercent: 0, scaleX: 1, duration: .38, ease: 'power2.inOut' }, .5)
      .to('.cur.r', { xPercent: 0, scaleX: 1, duration: .38, ease: 'power2.inOut' }, .5)
      .fromTo('.motto', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .16 }, .84);
    st = tl.scrollTrigger;
  };
  let w0 = innerWidth;
  addEventListener('resize', () => { fit(); if (Math.abs(innerWidth - w0) < 40) return; w0 = innerWidth; makeScroll(); boulScroll(); ScrollTrigger.refresh(); });

  /* Boulangerie: Regal fährt seitlich vorbei (Desktop) */
  let bst = null;
  const boulScroll = () => {
    bst && (bst.kill(), bst = null); gsap.set('#rail', { clearProps: 'transform' });
    if (rm || !desk()) return;
    const rail = $('#rail');
    const tw = gsap.to(rail, { x: () => -(rail.scrollWidth - innerWidth + 40), ease: 'none', scrollTrigger: { trigger: '.boul', start: 'top top', end: () => '+=' + (rail.scrollWidth - innerWidth + 40), pin: '.boul-pin', scrub: .6, invalidateOnRefresh: true } });
    bst = tw.scrollTrigger;
  };

  const heroIn = () => {
    const tl = gsap.timeline();
    tl.fromTo('.cur.l', { xPercent: 0, scaleX: 1 }, { xPercent: -100, scaleX: .55, duration: 1.9, ease: 'power3.inOut' }, .2)
      .fromTo('.cur.r', { xPercent: 0, scaleX: 1 }, { xPercent: 100, scaleX: .55, duration: 1.9, ease: 'power3.inOut' }, .2)
      .from('#table', { scale: 1.08, duration: 2.4, ease: 'expo.out' }, .2)
      .from('.card', { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out' }, 1.2)
      .from('.h1 .ln > span', { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: .1 }, 1.35)
      .from('.card .tag, .card .lead, .card .ctas, .stage-hint', { y: 18, opacity: 0, duration: 1, ease: 'expo.out', stagger: .07 }, 1.5);
  };
  makeScroll(); boulScroll();
  const intro = $('#intro');
  if (rm || document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); if (!rm) { gsap.set(['.cur.l', '.cur.r'], { xPercent: 0, scaleX: 1 }); heroIn(); } }
  else {
    gsap.set(['.cur.l', '.cur.r'], { xPercent: 0, scaleX: 1 });
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { 0; } catch (e) {} } })
      .from('#intro img', { y: 20, scale: .8, opacity: 0, duration: 1.1, ease: 'expo.out' })
      .from('#intro p', { y: 20, opacity: 0, duration: .9, ease: 'expo.out' }, .4)
      .to('#intro', { opacity: 0, duration: .6, ease: 'power2.inOut' }, 1.5)
      .add(heroIn, 1.6);
  }

  if (!rm) {
    $$('.h2, .pat-head p, .bistro-txt > p, .day li, .mac-txt > p, .mac-facts li, .cafe-txt > p, .chips li, .mehrweg, address, .info > div, .year').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
    $$('.pg, .bp, .cafe-pics figure, .mac-pic').forEach(el => gsap.from(el, { clipPath: 'inset(12% 10% 12% 10% round 4px)', opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
    gsap.timeline({ scrollTrigger: { trigger: '#cafeHero', start: 'top 85%', end: 'top 8%', scrub: .6 } })
      .to('#cafeHero', { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' }, 0)
      .to('#cafeHero img', { scale: 1, ease: 'none' }, 0);
  }
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();

/* Mobil: Punkte-Navigation für Wisch-Leisten */
(() => { ['.rail'].forEach(sel => document.querySelectorAll(sel).forEach(rail => {
  const items = [...rail.children]; if (items.length < 2) return;
  const nav = document.createElement('div'); nav.className = 'rdots'; nav.setAttribute('aria-hidden', 'true');
  items.forEach((it, i) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.addEventListener('click', () => rail.scrollTo({ left: it.offsetLeft - items[0].offsetLeft, behavior: 'smooth' })); nav.appendChild(b); });
  rail.after(nav); const bs = [...nav.children];
  const upd = () => { const x = rail.scrollLeft; let k = 0, d = 1e9; items.forEach((it, i) => { const dd = Math.abs(it.offsetLeft - items[0].offsetLeft - x); if (dd < d) { d = dd; k = i; } }); bs.forEach((b, i) => b.classList.toggle('on', i === k)); };
  rail.addEventListener('scroll', upd, { passive: true }); upd();
})); })();
