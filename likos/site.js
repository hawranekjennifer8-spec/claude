(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* Lenis, Menü, Header */
  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const mb = $('.menu-btn'), mn = $('.mnav');
  const closeMenu = () => { if (mn.hidden) return; mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('menu-open'); lenis && lenis.start(); };
  mb.addEventListener('click', () => { if (mn.hidden) { mn.hidden = false; mb.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('menu-open'); lenis && lenis.stop(); } else closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu();
    lenis ? lenis.scrollTo(t, { offset: -10 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > 40); hdr.classList.toggle('up', y > 700 && y > last + 2 && !document.documentElement.classList.contains('menu-open'));
    bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure[data-lb],.stage.cmp-on,.opts label')));
  }

  /* Großansicht */
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent.trim() : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Leistungen */
  const sb = $$('.svc-list button'), si = $$('.svc-imgs img'), sa = $$('.svc-txt article');
  sb.forEach((b, i) => b.addEventListener('click', () => { sb.forEach((x, j) => { x.classList.toggle('on', i === j); x.setAttribute('aria-selected', i === j); }); si.forEach((x, j) => x.classList.toggle('on', i === j)); sa.forEach((x, j) => x.classList.toggle('on', i === j)); }));

  /* Projekt-Planer */
  const SUB = {
    'Tor / Toranlage': ['Garagentor / Sektionaltor', 'Schiebetor', 'Dreh- / Hoftor', 'Schwingtor', 'Rolltor', 'Industrietor', 'Mit elektrischem Antrieb'],
    'Geländer / Balkon': ['Edelstahlgeländer', 'Glasgeländer', 'Vorbaubalkon', 'Treppengeländer', 'Handlauf'],
    'Vordach / Überdachung': ['Vordach am Eingang', 'Carport', 'Terrassendach', 'Balkonüberdachung', 'Fahrräder / Mülltonnen'],
    'Zaun / Gitter': ['Stabzaun', 'Maschendrahtzaun', 'Metallzaun mit Tor', 'Aluminium-Sichtschutz', 'Zugangskontrolle / Schranke'],
    'Treppe / Sonderbau': ['Treppenanlage', 'Metall-Glas-Konstruktion', 'Müllplatzeinhausung', 'Brandschutztür / -tor', 'Sonderanfertigung'],
    'Reparatur / Schließtechnik': ['Tür', 'Tor', 'Fenster', 'Zaun', 'Schloss / Schließzylinder', 'Beschläge']
  };
  const w = $('#wiz'), steps = $$('.step', w), back = $('.w-back', w), next = $('.w-next', w), send = $('.w-send', w), err = $('.f-err', w), wb = $('.w-bar i', w), sub = $('#sub'); let i = 0;
  w.addEventListener('change', e => { if (e.target.name !== 'art') return; sub.innerHTML = SUB[e.target.value].map(v => `<label><input type="checkbox" name="sub" value="${v}"><span>${v}</span></label>`).join(''); });
  const br = $('[name=breite]', w), bro = $('[name=b-out]', w); const fmt = v => (+v).toFixed(1).replace('.', ','); br.addEventListener('input', () => bro.value = fmt(br.value));
  const need = [d => !!d.get('art') || 'Bitte auswählen, was wir bauen dürfen.', d => d.getAll('sub').length > 0 || 'Bitte mindestens eine Ausführung wählen.', d => !!d.get('fall') || 'Bitte Neubau, Nachrüstung oder Reparatur wählen.',
    d => !!(d.get('name') && d.get('tel') && d.get('ort') && d.get('ds')) || 'Bitte Name, Telefon, Einsatzort und den Datenschutzhinweis ausfüllen.'];
  const go = n => { steps[i].classList.remove('on'); i = n; steps[i].classList.add('on'); back.hidden = i === 0; next.hidden = i === steps.length - 1; send.hidden = i !== steps.length - 1; wb.style.width = (i / (steps.length - 1) * 100) + '%'; err.hidden = true; };
  const ok = () => { const r = need[i](new FormData(w)); if (r === true) return true; err.textContent = r; err.hidden = false; return false; };
  next.addEventListener('click', () => { if (ok()) go(i + 1); });
  back.addEventListener('click', () => go(i - 1));
  w.addEventListener('submit', e => { e.preventDefault(); if (!ok()) return; const d = new FormData(w);
    const subj = 'Projektanfrage: ' + d.get('art');
    const body = `Projektanfrage über die Website\n\nProjekt: ${d.get('art')}\nAusführung: ${d.getAll('sub').join(', ')}\nArt: ${d.get('fall')}\nBreite ca.: ${fmt(d.get('breite'))} m\nBeschreibung: ${d.get('msg') || '–'}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nE-Mail: ${d.get('mail') || '–'}\nEinsatzort: ${d.get('ort')}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:info@likos-metallbau.de?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`; });
  go(0);

  /* Hero: Naht für Naht geschweißt */
  const stage = $('.stage'), svg = $('.st-svg'), lines = $$('.st-svg .lines path'), dims = $$('.st-svg .dim path'), weld = $('.weld'), cnt = $('.st-count b'), rg = $('.st-range'), rp = $('.replay');
  const lens = lines.map(p => p.getTotalLength());
  const setP = v => { stage.style.setProperty('--p', v + '%'); rg.value = v; };
  rg.addEventListener('input', () => setP(rg.value));
  const cv = $('.sparks'), cx = cv.getContext('2d'); let parts = [], raf = 0, running = false;
  const dpr = () => Math.min(2, devicePixelRatio || 1);
  const size = () => { const r = cv.getBoundingClientRect(); cv.width = r.width * dpr(); cv.height = r.height * dpr(); cx.setTransform(dpr(), 0, 0, dpr(), 0, 0); };
  size(); addEventListener('resize', size);
  const emit = (x, y, n) => { for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.6, v = 2 + Math.random() * 6; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, d: .012 + Math.random() * .03 }); } };
  const loop = () => { const r = cv.getBoundingClientRect(); cx.clearRect(0, 0, r.width, r.height); cx.lineCap = 'round';
    parts = parts.filter(p => p.l > 0); parts.forEach(p => { const ox = p.x, oy = p.y; p.vy += .22; p.x += p.vx; p.y += p.vy; p.l -= p.d;
      cx.strokeStyle = `rgba(255,${150 + 100 * p.l | 0},${60 + 140 * p.l | 0},${p.l})`; cx.lineWidth = 1.6 * p.l + .4; cx.beginPath(); cx.moveTo(ox, oy); cx.lineTo(p.x, p.y); cx.stroke(); });
    if (running || parts.length) raf = requestAnimationFrame(loop); else raf = 0; };
  const startLoop = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const toScreen = (x, y) => { const pt = svg.createSVGPoint(); pt.x = x; pt.y = y; const m = svg.getScreenCTM(), s = pt.matrixTransform(m), r = cv.getBoundingClientRect(); return [s.x - r.left, s.y - r.top]; };
  const reset = () => { lines.forEach((p, k) => { p.style.strokeDasharray = lens[k]; p.style.strokeDashoffset = lens[k]; }); dims.forEach(p => p.style.opacity = 0); setP(100); stage.classList.remove('done', 'cmp-on', 'wipe'); rg.tabIndex = -1; cnt.textContent = '00'; rp.classList.remove('on'); gsap.set(weld, { opacity: 0 }); };
  const cmpOn = () => { stage.classList.remove('wipe'); stage.classList.add('cmp-on'); rg.tabIndex = 0; rp.classList.add('on'); const o = { v: 0 }; gsap.to(o, { v: 50, duration: 1.4, ease: 'expo.inOut', onUpdate: () => setP(o.v) }); };
  let tl;
  const build = () => {
    tl && tl.kill(); reset(); running = true; startLoop();
    tl = gsap.timeline({ onComplete: () => { running = false; } });
    lines.forEach((p, k) => {
      const o = { t: 0 }, L = lens[k], d = Math.max(.12, Math.min(.38, L / 2200));
      tl.to(o, { t: 1, duration: d, ease: 'none', onStart: () => gsap.set(weld, { opacity: 1 }), onUpdate: () => {
        p.style.strokeDashoffset = L * (1 - o.t); const q = p.getPointAtLength(L * o.t); weld.setAttribute('cx', q.x); weld.setAttribute('cy', q.y);
        const [sx, sy] = toScreen(q.x, q.y); emit(sx, sy, 3); }, onComplete: () => { cnt.textContent = String(k + 1).padStart(2, '0'); } }, k ? '+=.02' : 0);
    });
    tl.to(weld, { opacity: 0, duration: .3 })
      .to(dims, { opacity: 1, duration: .6, stagger: .15 }, '<')
      .add(() => stage.classList.add('wipe'), '+=.3')
      .to({ v: 100 }, { v: 0, duration: 1.6, ease: 'power2.inOut', onUpdate() { setP(this.targets()[0].v); } })
      .add(() => stage.classList.add('done'), '-=.4')
      .add(cmpOn, '+=.2');
    return tl;
  };
  rp.addEventListener('click', () => { build(); });
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .1, delay: .1 });
    gsap.from('.hero-head .eyebrow, .hero-side > *', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .4 });
    reset();
    gsap.timeline({ scrollTrigger: { trigger: stage, start: innerWidth > 860 ? 'top 40%' : 'top 72%' }, delay: .3 })
      .from(stage, { clipPath: 'inset(8% 6% 8% 6% round 8px)', duration: 1.3, ease: 'expo.out' })
      .add(build, '-=.5');
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); stage.classList.add('done', 'cmp-on'); rg.tabIndex = 0; setP(50); cnt.textContent = '18'; rp.remove(); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 20, opacity: 0, duration: 1, ease: 'expo.out' })
      .to('#intro img', { opacity: 0, duration: .45, ease: 'power2.in' }, 1.2)
      .to('#intro', { opacity: 0, duration: .5 }, 1.4)
      .add(heroIn, 1.3);
  }
  if (rm) return;

  /* Überschriften */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  const fl = $('.flow'); const ln = document.createElement('i'); ln.className = 'flow-line'; fl.appendChild(ln);
  gsap.to(ln, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: fl, start: 'top 85%', end: 'top 45%', scrub: .6 } });
  gsap.from('.intro-img img', { scale: 1.15, ease: 'none', scrollTrigger: { trigger: '.intro-img', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.mt-a', { yPercent: 8 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.mt', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.mt-b', { yPercent: -6, rotation: 0 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.mt', start: 'top bottom', end: 'bottom top', scrub: true } });

  const y = gsap.utils.toArray('.sos, .flow li, .svc-list button, .svc-view, .st3 li, .wiz, .r, .kt-list > div, .hours');
  gsap.set(y, { y: 30, opacity: 0 });
  ScrollTrigger.batch(y, { start: 'top 94%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .06, clearProps: 'transform,opacity' }) });

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
