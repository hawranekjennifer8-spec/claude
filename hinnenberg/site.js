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
  const heroEl = $('.hero'); const onScroll = () => { hdr.classList.toggle('sc', scrollY > heroEl.offsetHeight - 80); const m = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const mb = $('.menu-btn'), mn = $('.mnav');
  const setMenu = o => { mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); mn.hidden = !o; o ? lenis && lenis.stop() : lenis && lenis.start(); document.documentElement.style.overflow = o ? 'hidden' : ''; };
  mb.addEventListener('click', () => setMenu(mb.getAttribute('aria-expanded') !== 'true'));
  $$('.mnav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mn.hidden) setMenu(false); });
  $$('.nav a').forEach(a => { const s = $(a.getAttribute('href')); if (s) ScrollTrigger.create({ trigger: s, start: 'top 45%', end: 'bottom 45%', onToggle: st => a.classList.toggle('on', st.isActive) }); });

  if (!RM) {
    gsap.from('.h1 .ln>span', { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: .12, delay: .1 });
    gsap.from('.hero .eyebrow, .hero .lead, .hero .cta, .hero .mini', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .4 });
    gsap.from('.room', { y: 40, opacity: 0, duration: 1.4, ease: 'expo.out', delay: .1 });
    const mob = matchMedia('(max-width: 900px)').matches;
    ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: mob ? '+=90%' : '+=120%', pin: '.hero-pin', pinSpacing: true, anticipatePin: 1,
      onUpdate: st => window.LIGHT && window.LIGHT.set(st.progress > .01 ? .58 + st.progress * .44 : 0) });
    $$('.h2').forEach(h => gsap.from(h, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 86%' } }));
    $$('.reveal-img').forEach(f => { gsap.fromTo(f, { clipPath: 'inset(100% 0 0 0 round 16px)' }, { clipPath: 'inset(0% 0 0 0 round 16px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 82%' } });
      gsap.fromTo($('img', f), { scale: 1.12 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 82%' } }); });
    gsap.from('.facts > div', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.facts', start: 'top 88%' } });
    gsap.from('.tl li', { x: -20, opacity: 0, duration: .9, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.tl', start: 'top 85%' } });
    gsap.from('.lgrid article', { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: '.lgrid', start: 'top 85%' } });
    $$('.duo, .bgal, .dl').forEach(g => gsap.from(g.children, { y: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: g, start: 'top 85%' } }));
  }
  // Kundengruppen-Tabs
  const tbs = $$('[role="tab"]');
  const sel = t => { tbs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('#' + b.getAttribute('aria-controls')).hidden = !on; });
    if (!RM) gsap.from('#' + t.getAttribute('aria-controls'), { y: 16, opacity: 0, duration: .6, ease: 'expo.out' }); ScrollTrigger.refresh(); };
  tbs.forEach((b, i) => { b.addEventListener('click', () => sel(b)); b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = tbs[(i + d + tbs.length) % tbs.length]; n.focus(); sel(n); } }); });

  // Großansicht je Galerie
  ['tour', 'betrieb'].forEach(g => { const bs = $$(`[data-g="${g}"]`), list = bs.map(b => ({ src: $('img', b).src, alt: $('img', b).alt, cap: ($('span', b) || {}).textContent || $('img', b).alt }));
    bs.forEach((b, i) => b.addEventListener('click', () => LB.open(list, i))); });

  // Anfrage → E-Mail-Programm
  const f = $('#form'), err = $('.err', f);
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.name.value.trim()) { err.textContent = 'Bitte geben Sie Ihren Namen an.'; f.name.focus(); return; }
    if (!f.tel.value.trim() && !f.mail.value.trim()) { err.textContent = 'Bitte eine Telefonnummer oder E-Mail-Adresse angeben, damit wir antworten können.'; f.tel.focus(); return; }
    err.textContent = '';
    const L = [`Leistung: ${f.thema.value}`, `Objekt: ${f.obj.value}`]; if (f.ort.value.trim()) L.push(`Ort/PLZ: ${f.ort.value.trim()}`);
    if (f.msg.value.trim()) L.push('', f.msg.value.trim());
    L.push('', `Name: ${f.name.value.trim()}`); if (f.tel.value.trim()) L.push(`Telefon: ${f.tel.value.trim()}`); if (f.mail.value.trim()) L.push(`E-Mail: ${f.mail.value.trim()}`);
    location.href = 'mailto:info@hinnenberg.de?subject=' + encodeURIComponent('Anfrage: ' + f.thema.value) + '&body=' + encodeURIComponent(L.join('\n'));
  });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
