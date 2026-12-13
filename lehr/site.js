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

  // Hero: Elementfassade – beim Scrollen wird Feld für Feld (von unten nach oben) das nächste fertige Projekt montiert
  const items = $$('.hero-data li').map(li => ({ src: li.dataset.src, w: +li.dataset.w, h: +li.dataset.h, t: li.dataset.t, b: li.dataset.b, alt: li.dataset.alt })), N = items.length;
  items.forEach(it => { const im = new Image(); im.src = it.src; });
  const fac = $('.fac'), base = $('.fac-base'), cellsEl = $('.cells'), mul = $('.mul'), C = 4, R = 3;
  const cells = [];
  for (let r = R - 1; r >= 0; r--) for (let c = 0; c < C; c++) { const d = document.createElement('div'); d.className = 'fc'; d.dataset.c = c; d.dataset.r = r; cellsEl.appendChild(d); cells.push(d); }
  let W = 0, H = 0, bgK = -1;
  const measure = () => { W = fac.clientWidth; H = fac.clientHeight; cells.forEach(d => { const c = +d.dataset.c, r = +d.dataset.r; Object.assign(d.style, { left: (c * W / C) + 'px', top: (r * H / R) + 'px', width: Math.ceil(W / C) + 'px', height: Math.ceil(H / R) + 'px' }); }); bgK = -1; };
  const setCells = k => { const it = items[k], r = it.w / it.h; let fw, fh; if (W / H > r) { fh = H; fw = H * r; } else { fw = W; fh = W / r; } const fx = (W - fw) / 2, fy = (H - fh) / 2;
    cells.forEach(d => { const cx = +d.dataset.c * W / C, cy = +d.dataset.r * H / R; d.style.backgroundImage = `url(${it.src})`; d.style.backgroundSize = `${fw}px ${fh}px`; d.style.backgroundPosition = `${fx - cx}px ${fy - cy}px`; d.style.backgroundColor = '#1d2228'; }); bgK = k; };
  let p = 0, target = 0, raf = 0, ST = null, cur = 0, baseK = 0, capK = 0;
  const prevB = $('.cv-prev'), nextB = $('.cv-next'), cnt = $('.cv-count'), hint = $('.hint'), pad = n => String(n).padStart(2, '0'), capT = $('.fc-t'), capB = $('.fc-b');
  if (matchMedia('(pointer: coarse)').matches) { document.documentElement.classList.add('touch'); $('.hint-t').innerHTML = 'Wischen oder scrollen –<br>Feld für Feld zum nächsten Projekt'; }
  const sm = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
  const render = () => {
    const pos = p * (N - 1), k = Math.min(N - 2, Math.floor(pos)), t = pos - k, done = t > .999;
    const bk = done ? k + 1 : k;
    if (bk !== baseK) { base.src = items[bk].src; baseK = bk; }
    if (!done && bgK !== k + 1) setCells(k + 1);
    cells.forEach((d, o) => {
      const s = o / cells.length * .62, f = done ? 1 : sm((t - s) / .38);
      if (done || f <= 0) { d.style.visibility = 'hidden'; return; }
      d.style.visibility = 'visible';
      d.style.transform = `translateY(${((1 - f) * -28).toFixed(2)}%)`;
      d.style.opacity = Math.min(1, f * 2.5).toFixed(3);
      d.style.setProperty('--gl', (120 - 150 * f).toFixed(1) + '%'); d.style.setProperty('--go', f < 1 ? '1' : '0');
    });
    mul.style.setProperty('--mo', (done || t <= 0 ? 0 : Math.min(1, Math.sin(Math.PI * t) * 1.6)).toFixed(3));
    cur = Math.min(N - 1, Math.round(pos));
    if (cur !== capK) { capK = cur; capT.innerHTML = items[cur].t; capB.textContent = items[cur].b; }
    cnt.textContent = pad(cur + 1) + ' / ' + pad(N); prevB.disabled = cur === 0; nextB.disabled = cur === N - 1;
  };
  const loop = () => { const d = target - p; if (Math.abs(d) > .0008) { p += d * .11; render(); raf = requestAnimationFrame(loop); } else { p = target; render(); raf = 0; } };
  const set = v => { target = Math.max(0, Math.min(1, v)); if (!raf) raf = requestAnimationFrame(loop); };
  const goTo = i => { i = Math.max(0, Math.min(N - 1, i)); hint.classList.add('off'); if (RM || !ST) { p = target = i / (N - 1); render(); return; }
    const y = ST.start + (i / (N - 1)) / 1.06 * (ST.end - ST.start) + (i ? 2 : 0);
    lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: 'smooth' }); };
  prevB.addEventListener('click', () => goTo(cur - 1)); nextB.addEventListener('click', () => goTo(cur + 1));
  const heroList = items.map(it => ({ src: it.src, alt: it.alt, cap: it.b + ' – ' + it.t.replace('&amp;', '&') }));
  fac.addEventListener('click', () => LB.open(heroList, cur));
  fac.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); LB.open(heroList, cur); } });
  let tx = 0, ty = 0;
  fac.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  fac.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) goTo(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
  measure(); render();
  let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; measure(); render(); } });
  if (!RM) {
    const mob = matchMedia('(max-width: 900px)').matches;
    ST = ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: mob ? '+=240%' : '+=300%', pin: '.hero-pin', pinSpacing: true, anticipatePin: 1,
      onUpdate: st => { if (st.progress > .04) hint.classList.add('off'); set(st.progress > .01 ? st.progress * 1.06 : 0); } });
    gsap.from('.h1 .ln>span', { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: .12, delay: .1 });
    gsap.from('.hero .eyebrow, .hero .lead, .hero .cta', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .4 });
    gsap.from('.fac-w', { y: 40, opacity: 0, duration: 1.4, ease: 'expo.out', delay: .1 });
    $$('.h2').forEach(h => gsap.from(h, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 86%' } }));
    gsap.from('.facts > div', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.facts', start: 'top 88%' } });
    gsap.from('.sc2', { y: 50, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: '.svc2', start: 'top 82%' } });
    gsap.from('.sl-grid .ph', { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: '.sl-grid', start: 'top 85%' } });
    $$('.pj').forEach(s => gsap.from($$('.pj-txt, .ph', s), { y: 36, opacity: 0, duration: 1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: s, start: 'top 80%' } }));
    gsap.from('.jobs li', { y: 16, opacity: 0, duration: .8, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: '.jobs', start: 'top 88%' } });
  }

  // Großansicht je Gruppe (bei den Arbeiten nur die sichtbaren)
  ['l', 's', 'p1', 'p2', 'p3', 'p4', 'p5', 'u'].forEach(k => { const all = $$(`[data-g="${k}"]`); all.forEach((b, i) => b.addEventListener('click', () => LB.open(all.map(x => ({ src: $('img', x).src, alt: $('img', x).alt, cap: ($('span', x) || {}).textContent || $('img', x).alt })), i))); });

  // Anfrage → E-Mail-Programm
  const f = $('#form'), err = $('.err', f);
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.name.value.trim()) { err.textContent = 'Bitte geben Sie Ihren Namen an.'; f.name.focus(); return; }
    if (!f.tel.value.trim() && !f.mail.value.trim()) { err.textContent = 'Bitte eine Telefonnummer oder E-Mail-Adresse angeben, damit wir antworten können.'; f.tel.focus(); return; }
    err.textContent = '';
    const L2 = [`Thema: ${f.thema.value}`, `Bauvorhaben: ${f.obj.value}`]; if (f.ort.value.trim()) L2.push(`Ort/PLZ: ${f.ort.value.trim()}`);
    if (f.msg.value.trim()) L2.push('', f.msg.value.trim());
    L2.push('', `Name: ${f.name.value.trim()}`); if (f.tel.value.trim()) L2.push(`Telefon: ${f.tel.value.trim()}`); if (f.mail.value.trim()) L2.push(`E-Mail: ${f.mail.value.trim()}`);
    location.href = 'mailto:info@metallbau-lehr.de?subject=' + encodeURIComponent('Anfrage: ' + f.thema.value) + '&body=' + encodeURIComponent(L2.join('\n'));
  });
  addEventListener('load', () => { measure(); render(); ScrollTrigger.refresh(); });
})();
