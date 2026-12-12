(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (!RM) {
    lenis = new Lenis({ lerp: .085, anchors: { offset: -70 } }); window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const hdr = $('.hdr'), bar = $('.progress i');
  const onScroll = () => { hdr.classList.toggle('sc', scrollY > 10); const m = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const mb = $('.menu-btn'), mn = $('.mnav');
  const setMenu = o => { mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); mn.hidden = !o; o ? lenis && lenis.stop() : lenis && lenis.start(); document.documentElement.style.overflow = o ? 'hidden' : ''; };
  mb.addEventListener('click', () => setMenu(mb.getAttribute('aria-expanded') !== 'true'));
  $$('.mnav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mn.hidden) setMenu(false); });
  $$('.nav a').forEach(a => { const s = $(a.getAttribute('href')); if (s) ScrollTrigger.create({ trigger: s, start: 'top 45%', end: 'bottom 45%', onToggle: st => a.classList.toggle('on', st.isActive) }); });

  if (!RM) {
    gsap.from('.h1 .ln>span', { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: .12, delay: .1 });
    gsap.from('.hero .eyebrow, .hero-foot > *', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .4 });
    gsap.from('.stage', { y: 40, opacity: 0, duration: 1.3, ease: 'expo.out', delay: .15 });
    const mob = matchMedia('(max-width: 900px)').matches;
    ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: mob ? '+=110%' : '+=150%', pin: '.hero-pin', pinSpacing: true, anticipatePin: 1,
      onUpdate: st => window.PLAN && window.PLAN.set(.3 + st.progress * .72) });
    $$('.h2').forEach(h => gsap.from(h, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 86%' } }));
    $$('.reveal-img').forEach(f => { gsap.fromTo(f, { clipPath: 'inset(100% 0 0 0 round 16px)' }, { clipPath: 'inset(0% 0 0 0 round 16px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 82%' } });
      gsap.fromTo($('img', f), { scale: 1.12 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 82%' } }); });
    const tl = $('.tl'); const b = document.createElement('i'); b.className = 'bar'; tl.prepend(b);
    if (matchMedia('(min-width: 901px)').matches) gsap.fromTo(b, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 85%', end: 'top 45%', scrub: true } }); else b.remove();
    gsap.from('.tl li', { y: 26, opacity: 0, duration: .9, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: tl, start: 'top 85%' } });
    gsap.from('.pl', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.plans', start: 'top 85%' } });
    gsap.from('.rc', { y: 40, opacity: 0, duration: .9, ease: 'expo.out', stagger: .03, scrollTrigger: { trigger: '.rgrid', start: 'top 85%' } });
    gsap.from('.acc details, .jlist details', { y: 20, opacity: 0, duration: .8, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.acc', start: 'top 85%' } });
  }
  // Akkordeons: immer nur eins offen
  [['.acc'], ['.jlist']].forEach(([s]) => { const ds = $$(s + ' details'); ds.forEach(d => d.addEventListener('toggle', () => { if (d.open) ds.forEach(o => o !== d && (o.open = false)); ScrollTrigger.refresh(); })); });

  // Referenzen filtern
  const chips = $$('.chips-f button'), cards = $$('.rc');
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.setAttribute('aria-pressed', x === c));
    const f = c.dataset.f; cards.forEach(k => { k.hidden = !(f === 'alle' || k.dataset.c === f); });
    if (!RM) gsap.fromTo(cards.filter(k => !k.hidden), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'expo.out', stagger: .04 });
    ScrollTrigger.refresh();
  }));
  cards.forEach(k => k.addEventListener('click', () => { const vis = cards.filter(x => !x.hidden); LB.open(vis.map(x => ({ src: $('img', x).src, alt: $('img', x).alt, cap: $('span', x).textContent })), vis.indexOf(k)); }));
  const pls = $$('.pl'); pls.forEach((p, i) => p.addEventListener('click', () => LB.open(pls.map(x => ({ src: $('img', x).src, alt: $('img', x).alt, cap: $('span', x).textContent })), i)));

  // Vorher/Nachher-Regler
  $$('.cmp').forEach(c => { const r = $('.cmp-r', c), b = $('.cmp-b', c), h = $('.cmp-h', c), bi = $('img', b);
    const fit = () => { bi.style.width = c.clientWidth + 'px'; };
    const set = v => { b.style.width = v + '%'; h.style.left = v + '%'; };
    r.addEventListener('input', () => set(r.value)); fit(); addEventListener('resize', fit); set(r.value);
    if (!RM) ScrollTrigger.create({ trigger: c, start: 'top 70%', once: true, onEnter: () => { const o = { v: 85 }; gsap.fromTo(o, { v: 85 }, { v: 50, duration: 1.6, ease: 'expo.inOut', onUpdate: () => { r.value = o.v; set(o.v); } }); } });
  });

  // Anfrage → E-Mail-Programm
  const f = $('#form'), err = $('.err', f);
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.name.value.trim()) { err.textContent = 'Bitte geben Sie Ihren Namen an.'; f.name.focus(); return; }
    if (!f.tel.value.trim() && !f.mail.value.trim()) { err.textContent = 'Bitte eine Telefonnummer oder E-Mail-Adresse angeben, damit wir antworten können.'; f.tel.focus(); return; }
    err.textContent = '';
    const L = [`Anliegen: ${f.thema.value}`]; if (f.ort.value.trim()) L.push(`Ort/PLZ: ${f.ort.value.trim()}`);
    if (f.msg.value.trim()) L.push('', f.msg.value.trim());
    L.push('', `Name: ${f.name.value.trim()}`); if (f.tel.value.trim()) L.push(`Telefon: ${f.tel.value.trim()}`); if (f.mail.value.trim()) L.push(`E-Mail: ${f.mail.value.trim()}`); L.push(`Bitte kontaktieren Sie mich ${f.weg.value}.`);
    location.href = 'mailto:info@uweries.de?subject=' + encodeURIComponent('Anfrage: ' + f.thema.value) + '&body=' + encodeURIComponent(L.join('\n'));
  });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
