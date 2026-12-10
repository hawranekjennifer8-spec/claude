(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* Wochenkarte 07.–11.12.2026, von herkert-catering.de */
  const W = [
    ['Mo', 'Montag', [['Gemüseeintopf mit Rindswurst und Brot', '8,95 €'], ['Kalbshacksteak mit Rahmwirsing und Püree', '11,95 €'], ['Kürbis-Kichererbsen-Curry mit Basmatireis', '8,95 €']]],
    ['Di', 'Dienstag', [['Zitronenhähnchen mit Ofenkartoffel und Schmand', '9,95 €'], ['Schweinegeschnetzeltes mit Spätzle und Karottengemüse', '10,95 €'], ['Gemüse-Nudelauflauf mit Kräutersauce', '8,95 €']]],
    ['Mi', 'Mittwoch', [['Hackfleisch-Weißkrautpfanne mit Kartoffeln', '9,95 €'], ['Putenschnitzel Jäger Art mit Kartoffelröstinchen und Blattsalat', '11,95 €'], ['Linsenbolognese mit Vollkornnudeln', '8,95 €']]],
    ['Do', 'Donnerstag', [['Asia Nudeln mit Hähnchenstreifen und Sojasprossen', '9,95 €'], ['Krustenbraten mit Semmelknödel und Wirsinggemüse', '11,95 €'], ['Gemüsefrikadelle mit Rahmsauce und Kräuterreis', '8,95 €']]],
    ['Fr', 'Freitag', [['Chickenburger mit Kartoffelwedges', '9,95 €'], ['Gebackener Seelachs mit Salzkartoffeln und Gurken-Dillsalat', '11,95 €'], ['Milchreis mit Kirschgrütze', '8,95 €']]]
  ];
  const days = $('.days'), menus = $('#menus');
  days.innerHTML = W.map((d, i) => `<button type="button" role="tab" id="wd${i}" aria-controls="menus" aria-label="${d[1]}">${d[0]}</button>`).join('');
  const db = $$('button', days);
  const showD = (i, anim) => {
    db.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; });
    menus.setAttribute('aria-labelledby', 'wd' + i);
    menus.innerHTML = W[i][2].map((m, k) => `<li><b>${k + 1}</b><span>${m[0]}</span><i>${m[1]}</i></li>`).join('');
    if (anim && !rm) gsap.from($$('li', menus), { y: 16, opacity: 0, duration: .7, ease: 'expo.out', stagger: .06 });
  };
  db.forEach((b, i) => { b.addEventListener('click', () => showD(i, true)); b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); const n = (i + d + db.length) % db.length; db[n].focus(); showD(n, true); }); });
  showD(0, false);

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

  /* Hero: drei Türen – Feinkost, Catering, Events */
  const doors = $$('.door');
  let di = 0, auto = null, held = false;
  const setDoor = n => { di = n; doors.forEach((d, k) => d.classList.toggle('on', k === n)); };
  setDoor(0);
  const cycle = () => { clearInterval(auto); if (rm) return; auto = setInterval(() => { if (!held) setDoor((di + 1) % doors.length); }, 3800); };
  doors.forEach((d, k) => {
    d.addEventListener('mouseenter', () => { held = true; setDoor(k); });
    d.addEventListener('mouseleave', () => { held = false; });
    d.addEventListener('focus', () => setDoor(k));
    d.addEventListener('click', e => { if (matchMedia('(hover:none)').matches && !d.classList.contains('on')) { e.preventDefault(); e.stopImmediatePropagation(); setDoor(k); cycle(); } }, true);
  });

  const heroIn = () => {
    gsap.fromTo('.d-img', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 18px 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 18px 18px)', duration: 1.6, ease: 'expo.inOut', stagger: .14, onComplete: () => document.documentElement.classList.add('ready') });
    gsap.fromTo('.d-img img', { scale: 1.35 }, { scale: (i, el) => el.closest('.door').classList.contains('on') ? 1.02 : 1.12, duration: 2.2, ease: 'expo.out', stagger: .14, clearProps: 'transform' });
    gsap.from('.d-lab', { y: 14, opacity: 0, duration: 1, ease: 'expo.out', stagger: .14, delay: .9 });
    gsap.from('.h1 .ln > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .3 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .6 });
    setTimeout(cycle, 2400);
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); document.documentElement.classList.add('ready'); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out' })
      .to('#intro img', { y: -16, opacity: 0, duration: .6, ease: 'power2.in' }, 1.3)
      .to('#intro', { opacity: 0, duration: .7, ease: 'power2.inOut' }, 1.6)
      .add(heroIn, 1.5);
  }

  if (rm) return;

  /* Überschriften Wort für Wort aus der Maske */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Hero beim Scrollen: Türen gleiten versetzt nach oben */
  gsap.to('.hero-txt', { y: -60, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  doors.forEach((d, k) => gsap.to(d, { y: -40 - k * 45, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } }));

  /* Zeitleiste */
  $$('.years li').forEach((li, k) => gsap.from(li, { x: -24, opacity: 0, duration: 1, ease: 'expo.out', delay: k * .06, scrollTrigger: { trigger: li, start: 'top 92%' } }));
  gsap.from('.s-pic', { clipPath: 'inset(0 0 100% 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.s-pic', start: 'top 85%' } });

  /* Bildrahmen öffnen sich, Bilder bewegen sich langsam im Rahmen */
  const frames = $$('.bento .fi, .m-pic-wrap, .c-grid figure, .e-pics figure, .sa-pic, .shop figure');
  frames.forEach(f => {
    gsap.from(f, { clipPath: 'inset(12% 10% 12% 10% round 18px)', duration: 1.5, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 90%' } });
    const im = f.querySelector('img');
    gsap.fromTo(im, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.f-lead, .f-list dl > div, .m-lead, .days, .c-lead, .chips li, .e-txt > p, .locs li, .baskets div, .sa-note, .goose, .shop h3, .shop p, .hours, .t-in p, .t-cta').forEach(el => gsap.from(el, { y: 26, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
