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

  // Hero: ein Zollstock (10 Glieder à 20 cm) klappt Glied für Glied auf und misst das Regal – das Foto erscheint im gemessenen Bereich
  const NS = 'http://www.w3.org/2000/svg', N = 10;
  const svg = $('.rule'), stage = $('.mstage'), frame = $('.frame'), photo = $('.frame img');
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e; };
  let G = [], L = 0, W = 0;
  const build = () => {
    svg.textContent = '';
    const s = stage.getBoundingClientRect(), f = frame.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${s.width} ${s.height}`);
    L = f.height / N; W = Math.max(15, Math.min(28, L * .3));
    const x0 = f.left - s.left - W - 16, y0 = f.bottom - s.top;
    let parent = el('g', { transform: `translate(${x0} ${y0})` }, svg);
    G = [];
    for (let i = 0; i < N; i++) {
      const g = i === 0 ? parent : el('g', {}, parent);
      el('rect', { x: 0, y: -L, width: W, height: L, rx: 1.5, fill: '#F2C10A', stroke: '#B88A00', 'stroke-width': .6 }, g);
      for (let c = 1; c < 20; c++) { const y = -c * L / 20, t = c % 10 === 0 ? .55 : c % 5 === 0 ? .4 : .24; el('line', { x1: 0, y1: y, x2: W * t, y2: y, stroke: '#1d1d1b', 'stroke-width': .7 }, g); }
      [10, 20].forEach(c => { const y = -c * L / 20 + (c === 20 ? 3 : 0); const tx = el('text', { x: W * .82, y, 'font-size': Math.max(7, W * .36), 'font-family': 'Hanken Grotesk, sans-serif', 'font-weight': 700, fill: '#1d1d1b', 'text-anchor': 'middle', transform: `rotate(-90 ${W * .82} ${y})` }, g); tx.textContent = i * 20 + c; });
      if (i > 0) el('circle', { cx: (i - 1) % 2 === 0 ? W - 3 : 3, cy: 0, r: 1.8, fill: '#8a6a00' }, g);
      G.push(g); parent = g;
    }
  };
  const sm = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
  let p = 0, target = 0, intro = 0, raf = 0;
  const render = () => {
    const t = p * (N - 1);
    for (let i = 1; i < N; i++) {
      const fold = 1 - sm(t - (i - 1)), px = (i - 1) % 2 === 0 ? W : 0, sgn = (i - 1) % 2 === 0 ? 1 : -1;
      G[i].setAttribute('transform', `translate(${px} ${-L}) rotate(${sgn * 180 * fold}) translate(${-px} 0)`);
    }
    // gemessene Höhe: alles unterhalb der Spitze, an der das zusammengeklappte Paket hängt; im letzten Glied bis ganz oben
    const open = Math.min(N, t + Math.max(0, t - (N - 2)));
    photo.style.clipPath = `inset(${(100 - open / N * 100).toFixed(2)}% 0 0 0 round 6px)`;
  };
  const loop = () => { const d = target - p; if (Math.abs(d) > .0006) { p += d * .1; render(); raf = requestAnimationFrame(loop); } else { p = target; render(); raf = 0; } };
  const set = v => { target = Math.max(intro, Math.min(1, v)); if (!raf) raf = requestAnimationFrame(loop); };
  build(); render();
  let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; build(); render(); } });
  const hint = $('.hint');
  if (matchMedia('(pointer: coarse)').matches) { document.documentElement.classList.add('touch'); $('.hint-t').textContent = 'Nach oben wischen – der Zollstock misst nach'; }
  photo.style.cursor = 'zoom-in'; photo.addEventListener('click', () => LB.open([{ src: photo.src, alt: photo.alt, cap: 'Bücherregal in Weiß mit integrierter Beleuchtung' }], 0));
  if (RM) { p = target = 1; render(); }
  else {
    setTimeout(() => { gsap.to({ v: 0 }, { v: 2 / (N - 1), duration: 1.8, ease: 'power2.inOut', onUpdate() { intro = this.targets()[0].v; set(target); } }); }, 700);
    const mob = matchMedia('(max-width: 900px)').matches;
    ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: mob ? '+=160%' : '+=210%', pin: '.hero-pin', pinSpacing: true, anticipatePin: 1,
      onUpdate: st => { if (st.progress > .05) hint.classList.add('off'); set(st.progress > .01 ? st.progress * 1.08 : 0); } });
    gsap.from('.h1 .ln>span', { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: .12, delay: .1 });
    gsap.from('.hero .eyebrow, .hero .lead, .hero .cta', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .4 });
    gsap.from('.measure', { y: 40, opacity: 0, duration: 1.4, ease: 'expo.out', delay: .1 });
    $$('.h2').forEach(h => gsap.from(h, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 86%' } }));
    gsap.from('.facts > div', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.facts', start: 'top 88%' } });
    gsap.from('.lc', { y: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: '.lgrid', start: 'top 85%' } });
    gsap.from('.more li', { y: 24, opacity: 0, duration: .9, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: '.more', start: 'top 88%' } });
    $$('.story').forEach(s => gsap.from($$('.st-txt, .ph', s), { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: s, start: 'top 80%' } }));
    gsap.from('.hw .ph', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.hw', start: 'top 80%' } });
    gsap.from('.gi', { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: '.wgrid', start: 'top 85%' } });
    gsap.from('.tl li', { x: -20, opacity: 0, duration: .9, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.tl', start: 'top 85%' } });
  }

  // Großansicht je Gruppe
  ['w', 'h', 'a'].forEach(k => { const all = $$(`[data-g="${k}"]`); all.forEach((b, i) => b.addEventListener('click', () => LB.open(all.map(x => ({ src: $('img', x).src, alt: $('img', x).alt, cap: ($('span', x) || {}).textContent || $('img', x).alt })), i))); });

  // Anfrage → E-Mail-Programm
  const f = $('#form'), err = $('.err', f);
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.name.value.trim()) { err.textContent = 'Bitte geben Sie Ihren Namen an.'; f.name.focus(); return; }
    if (!f.tel.value.trim() && !f.mail.value.trim()) { err.textContent = 'Bitte eine Telefonnummer oder E-Mail-Adresse angeben, damit wir antworten können.'; f.tel.focus(); return; }
    err.textContent = '';
    const L2 = [`Thema: ${f.thema.value}`, `Für: ${f.obj.value}`]; if (f.ort.value.trim()) L2.push(`Ort/PLZ: ${f.ort.value.trim()}`);
    if (f.msg.value.trim()) L2.push('', f.msg.value.trim());
    L2.push('', `Name: ${f.name.value.trim()}`); if (f.tel.value.trim()) L2.push(`Telefon: ${f.tel.value.trim()}`); if (f.mail.value.trim()) L2.push(`E-Mail: ${f.mail.value.trim()}`);
    location.href = 'mailto:info@tischlerei-lang.de?subject=' + encodeURIComponent('Anfrage: ' + f.thema.value) + '&body=' + encodeURIComponent(L2.join('\n'));
  });
  addEventListener('load', () => { build(); render(); ScrollTrigger.refresh(); });
})();
