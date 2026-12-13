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

  // Hero: vier echte Fotos, jedes Bild schiebt sich gerade von unten auf den Stapel
  const cards = $$('.card'), steps = $$('.steps li'), rail = $('.rail i'), N = cards.length;
  let p = 0, target = 0, intro = 0, raf = 0, ST = null, cur = 0;
  const prevB = $('.cv-prev'), nextB = $('.cv-next'), cnt = $('.cv-count'), hint = $('.hint'), pad = n => String(n).padStart(2, '0');
  if (matchMedia('(pointer: coarse)').matches) { document.documentElement.classList.add('touch'); $('.hint-t').innerHTML = 'Wischen oder scrollen<br>für die nächsten Schritte'; }
  const ease = t => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
  const render = () => {
    const pos = p * (N - 1); // 0 … 3
    cards.forEach((c, i) => {
      const k = ease(pos - i + 1); // 0 unten (unsichtbar) → 1 liegt oben
      const over = Math.max(0, Math.min(1, pos - i)); // wie weit die nächste Karte darüber liegt
      const y = i === 0 ? 0 : (1 - k) * 110;
      c.style.transform = `translate3d(0,${y}%,0) scale(${1 - over * .06})`;
      c.style.opacity = i === 0 ? 1 - over * .55 : Math.min(1, k * 1.4) * (1 - over * .55);
      c.style.zIndex = i;
    });
    cur = Math.min(N - 1, Math.round(pos));
    cnt.textContent = pad(cur + 1) + ' / ' + pad(N); prevB.disabled = cur <= Math.round(intro * (N - 1)); nextB.disabled = cur === N - 1;
    steps.forEach((s, i) => s.classList.toggle('on', i <= cur));
    rail.style.transform = `scaleX(${p})`;
  };
  const loop = () => { const d = target - p; if (Math.abs(d) > .0008) { p += d * .12; render(); raf = requestAnimationFrame(loop); } else { p = target; render(); raf = 0; } };
  const set = v => { target = Math.max(intro, Math.min(1, v)); if (!raf) raf = requestAnimationFrame(loop); };
  const goTo = i => { i = Math.max(0, Math.min(N - 1, i)); hint.classList.add('off'); if (RM || !ST) { p = target = i / (N - 1); render(); return; }
    const y = ST.start + (i / (N - 1)) * (ST.end - ST.start) + (i ? 2 : 0);
    lenis ? lenis.scrollTo(y, { duration: 1.1 }) : scrollTo({ top: y, behavior: 'smooth' }); };
  prevB.addEventListener('click', () => goTo(cur - 1)); nextB.addEventListener('click', () => goTo(cur + 1));
  const heroList = cards.map(c => { const im = $('img', c); return { src: im.src, alt: im.alt, cap: im.alt }; });
  cards.forEach((c, i) => { c.style.cursor = 'zoom-in'; c.addEventListener('click', () => LB.open(heroList, cur)); });
  let tx = 0, ty = 0; const stg = $('.stage');
  stg.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  stg.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) goTo(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
  render();
  if (RM) { p = target = 1; render(); }
  else {
    // Intro: Skizze → Werkstatt, damit sofort klar ist, dass ein Fenster entsteht
    setTimeout(() => { gsap.to({ v: 0 }, { v: 1 / (N - 1), duration: 1.6, ease: 'power2.inOut', onUpdate() { intro = this.targets()[0].v; set(target); } }); }, 900);
    const mob = matchMedia('(max-width: 900px)').matches;
    ST = ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: mob ? '+=170%' : '+=230%', pin: '.hero-pin', pinSpacing: true, anticipatePin: 1,
      onUpdate: st => { if (st.progress > .05) hint.classList.add('off'); set(st.progress > .01 ? st.progress : 0); } });
    gsap.from('.h1 .ln>span', { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: .12, delay: .1 });
    gsap.from('.hero .eyebrow, .hero .lead, .hero .cta', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .4 });
    gsap.from('.stack', { y: 40, opacity: 0, duration: 1.4, ease: 'expo.out', delay: .1 });
    $$('.h2').forEach(h => gsap.from(h, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 86%' } }));
    gsap.from('.facts > div', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.facts', start: 'top 88%' } });
    gsap.from('.lc', { y: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: '.lgrid', start: 'top 85%' } });
    $$('.story').forEach(s => gsap.from($$('.st-txt, .ph', s), { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: s, start: 'top 80%' } }));
    gsap.from('.tl li', { x: -20, opacity: 0, duration: .9, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.tl', start: 'top 85%' } });
  }

  // Filter der Arbeiten
  const chips = $$('.chips button'), items = $$('.gi');
  const filt = k => { chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.f === k)); items.forEach(it => it.hidden = !(k === 'all' || it.dataset.k === k)); ScrollTrigger.refresh();
    if (!RM) gsap.fromTo(items.filter(i => !i.hidden), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out', stagger: .03 }); };
  chips.forEach(c => c.addEventListener('click', () => filt(c.dataset.f)));
  $$('.lc[data-k]').forEach(a => a.addEventListener('click', () => filt(a.dataset.k)));

  // Großansicht: Denkmal-Geschichten und Arbeiten (nur sichtbare)
  $$('[data-g="denk"]').forEach((b, i, all) => b.addEventListener('click', () => LB.open(all.map(x => ({ src: $('img', x).src, alt: $('img', x).alt, cap: $('img', x).alt })), i)));
  $$('[data-g="werk"]').forEach(b => b.addEventListener('click', () => { const vis = $$('.gi:not([hidden]) [data-g="werk"]'); LB.open(vis.map(x => ({ src: $('img', x).src, alt: $('img', x).alt, cap: ($('span', x) || {}).textContent })), vis.indexOf(b)); }));

  // Anfrage → E-Mail-Programm
  const f = $('#form'), err = $('.err', f);
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.name.value.trim()) { err.textContent = 'Bitte geben Sie Ihren Namen an.'; f.name.focus(); return; }
    if (!f.tel.value.trim() && !f.mail.value.trim()) { err.textContent = 'Bitte eine Telefonnummer oder E-Mail-Adresse angeben, damit wir antworten können.'; f.tel.focus(); return; }
    err.textContent = '';
    const L = [`Thema: ${f.thema.value}`, `Objekt: ${f.obj.value}`]; if (f.ort.value.trim()) L.push(`Ort/PLZ: ${f.ort.value.trim()}`);
    if (f.msg.value.trim()) L.push('', f.msg.value.trim());
    L.push('', `Name: ${f.name.value.trim()}`); if (f.tel.value.trim()) L.push(`Telefon: ${f.tel.value.trim()}`); if (f.mail.value.trim()) L.push(`E-Mail: ${f.mail.value.trim()}`);
    location.href = 'mailto:info@hanke-gmbh.de?subject=' + encodeURIComponent('Anfrage: ' + f.thema.value) + '&body=' + encodeURIComponent(L.join('\n'));
  });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
