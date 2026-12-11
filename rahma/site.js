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
    if (h === '#reparatur') { showTab(1); const c = $('#konfigurator'); lenis ? lenis.scrollTo(c, { offset: -10 }) : c.scrollIntoView({ behavior: 'smooth' }); return; }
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
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure[data-lb],.cmp-box,.opts label')));
  }

  /* Großansicht */
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent.trim() : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Vorher / Nachher */
  $$('.cmp').forEach(c => { const inp = c.querySelector('input'); inp.addEventListener('input', () => c.style.setProperty('--p', inp.value + '%'));
    if (!rm) { const o = { v: 90 }; c.style.setProperty('--p', '90%'); inp.value = 90;
      gsap.to(o, { v: 50, duration: 1.8, ease: 'expo.inOut', scrollTrigger: { trigger: c, start: 'top 78%' }, onUpdate: () => { c.style.setProperty('--p', o.v + '%'); inp.value = Math.round(o.v); } }); } });

  /* Konfigurator & Reparaturanfrage */
  const tabs = $$('.tabs button'), wizs = [$('#w-san'), $('#w-rep')];
  function showTab(n) { tabs.forEach((b, j) => { b.classList.toggle('on', j === n); b.setAttribute('aria-selected', j === n); }); wizs.forEach((w, j) => { w.classList.toggle('on', j === n); w.hidden = j !== n; }); }
  tabs.forEach((b, i) => b.addEventListener('click', () => showTab(i)));
  const we = $('#w-san [name=we]'), weo = $('#w-san [name=we-out]');
  $$('#w-san .num button').forEach(b => b.addEventListener('click', () => { const v = Math.max(1, Math.min(40, +we.value + +b.dataset.d)); we.value = v; weo.value = v; }));
  const qm = $('#w-san [name=qm]'), qmo = $('#w-san [name=qm-out]'); qm.addEventListener('input', () => qmo.value = qm.value);
  const need = {
    'w-san': [d => d.get('haustyp') || 'Bitte einen Haustyp wählen.', () => true, d => d.get('dachform') || 'Bitte eine Dachform wählen.', d => d.get('konzept') || 'Bitte ein Konzept wählen.', () => true, d => d.get('fenster') || 'Bitte wählen, ob Sie Dachfenster möchten.',
      d => (d.get('name') && d.get('tel') && d.get('ort') && d.get('ds')) || 'Bitte Name, Telefon, PLZ/Ort und den Datenschutzhinweis ausfüllen.'],
    'w-rep': [d => d.get('kunde') || 'Bitte Ja oder Nein wählen.', d => (d.getAll('was').length || d.get('msg')) || 'Bitte auswählen oder kurz beschreiben, was passiert ist.',
      d => (d.get('name') && d.get('tel') && d.get('str') && d.get('ort') && d.get('ds')) || 'Bitte alle Pflichtfelder und den Datenschutzhinweis ausfüllen.']
  };
  wizs.forEach(w => {
    const steps = $$('.step', w), back = $('.w-back', w), next = $('.w-next', w), send = $('.w-send', w), err = $('.f-err', w), wb = $('.w-bar i', w); let i = 0;
    const go = n => { steps[i].classList.remove('on'); i = n; steps[i].classList.add('on'); back.hidden = i === 0; next.hidden = i === steps.length - 1; send.hidden = i !== steps.length - 1; wb.style.width = (i / (steps.length - 1) * 100) + '%'; err.hidden = true; };
    const ok = () => { const r = need[w.id][i](new FormData(w)); if (r === true || (typeof r === 'string' && !/^Bitte/.test(r)) || (r && typeof r !== 'string')) return true; err.textContent = r; err.hidden = false; return false; };
    next.addEventListener('click', () => { if (ok()) go(i + 1); });
    back.addEventListener('click', () => go(i - 1));
    w.addEventListener('submit', e => { e.preventDefault(); if (!ok()) return; const d = new FormData(w); let subj, body;
      if (w.id === 'w-san') { subj = 'Dachsanierung-Konfigurator: ' + d.get('haustyp') + ', ' + d.get('dachform');
        body = `Dachsanierung – Anfrage für ein kostenloses Angebot\n\nHaustyp: ${d.get('haustyp')}\nWohneinheiten: ${d.get('we')}\nDachform: ${d.get('dachform')}\nSanierungskonzept: ${d.get('konzept')}\nDachfläche ca.: ${d.get('qm')} m²\nDachfenster: ${d.get('fenster')}${d.get('fgroesse') ? ' (' + d.get('fgroesse') + ')' : ''}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nAdresse: ${d.get('str') || '–'}, ${d.get('ort')}\n\nDatenschutzerklärung zur Kenntnis genommen.`; }
      else { subj = 'Reparaturanfrage: ' + (d.getAll('was').join(', ') || 'Dach');
        body = `Reparaturanfrage\n\nBereits Kunde: ${d.get('kunde')}\nWas ist passiert: ${d.getAll('was').join(', ') || '–'}\nBeschreibung: ${d.get('msg') || '–'}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nAdresse: ${d.get('str')}, ${d.get('ort')}\n\nDatenschutzerklärung zur Kenntnis genommen.`; }
      location.href = `mailto:info@rahma-bedachung.de?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`; });
    go(0);
  });

  /* Hero: Reihe für Reihe neu eingedeckt */
  const stage = $('.stage'), rowsEl = $('.st-rows'), N = 14, cnt = $('.st-count b');
  for (let k = 0; k < N; k++) { const r = document.createElement('div'); r.className = 'st-row'; r.style.top = (k * 100 / N) + '%'; r.style.height = (100 / N + .3) + '%';
    const im = document.createElement('img'); im.src = 'img/ziegeldach.webp'; im.alt = ''; im.style.top = (-k * 100) + '%'; im.style.height = (N * 100) + '%'; im.style.objectFit = 'cover'; im.style.objectPosition = '50% 62%'; r.appendChild(im); rowsEl.appendChild(r); }
  const rows = $$('.st-row').reverse();
  const cv = $('.rain'), cx = cv.getContext('2d'); let drops = [], rainOn = !rm, rainAmt = 1, raf;
  const size = () => { const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); cv.width = r.width * dpr; cv.height = r.height * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const W = () => cv.width / Math.min(2, devicePixelRatio || 1), H = () => cv.height / Math.min(2, devicePixelRatio || 1);
  for (let k = 0; k < 140; k++) drops.push({ x: Math.random() * 1400, y: Math.random() * 800, v: 9 + Math.random() * 8, l: 10 + Math.random() * 16 });
  const tick = () => { cx.clearRect(0, 0, W(), H()); if (rainAmt > 0.01) { cx.strokeStyle = `rgba(220,228,240,${.38 * rainAmt})`; cx.lineWidth = 1.1; cx.beginPath();
      drops.forEach((d, j) => { if (j > drops.length * rainAmt) return; d.y += d.v; d.x -= d.v * .18; if (d.y > H()) { d.y = -20; d.x = Math.random() * (W() + 200); } cx.moveTo(d.x, d.y); cx.lineTo(d.x + d.l * .18, d.y - d.l); }); cx.stroke(); }
    if (rainOn) raf = requestAnimationFrame(tick); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && rainOn) { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); } else cancelAnimationFrame(raf); }));
  if (!rm) io.observe(stage);
  const rg = $('.st-range');
  const setP = v => { stage.style.setProperty('--p', v + '%'); rg.value = v; };
  rg.addEventListener('input', () => setP(rg.value));
  const cmpOn = () => { stage.classList.add('cmp-on'); rg.tabIndex = 0; const o = { v: 0 }; gsap.to(o, { v: 50, duration: 1.6, ease: 'expo.inOut', onUpdate: () => setP(o.v) }); };
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .1, delay: .1 });
    gsap.from('.hero-head .eyebrow, .hero-side > *', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .4 });
    const st = { n: 0 };
    gsap.timeline({ scrollTrigger: { trigger: stage, start: innerWidth > 860 ? 'top 70%' : 'top 65%' }, delay: .3 })
      .from(stage, { clipPath: 'inset(8% 6% 8% 6% round 10px)', duration: 1.4, ease: 'expo.out' })
      .to({}, { duration: .6 })
      .fromTo(rows, { scaleY: 0, yPercent: -40 }, { scaleY: 1, yPercent: 0, duration: .5, ease: 'back.out(1.6)', stagger: .16 })
      .to(st, { n: N, duration: .16 * N, ease: 'none', onUpdate: () => { cnt.textContent = String(Math.round(st.n)).padStart(2, '0'); rainAmt = 1 - st.n / N * .95; } }, '<')
      .add(() => { stage.classList.add('done'); }, '-=.2')
      .to({ a: 0 }, { a: 1, duration: 1, onUpdate() { rainAmt = .05 * (1 - this.progress()); }, onComplete: () => { rainOn = false; cx.clearRect(0, 0, W(), H()); } })
      .add(cmpOn, '-=.4');
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); gsap.set(rows, { scaleY: 1 }); stage.classList.add('done', 'cmp-on'); rg.tabIndex = 0; setP(50); cnt.textContent = N; }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { scale: .8, opacity: 0, rotation: 0, duration: 1, ease: 'expo.out' })
      .to('#intro img', { scale: 1.06, opacity: 0, duration: .5, ease: 'power2.in' }, 1.2)
      .to('#intro', { opacity: 0, duration: .5 }, 1.45)
      .add(heroIn, 1.35);
  }
  if (rm) return;

  /* Überschriften */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  const y = gsap.utils.toArray('.vals li, .storm, .card, .cmp, .tabs, .wiz, .r, .kt-list > div, .kt-seal');
  gsap.set(y, { y: 30, opacity: 0 });
  ScrollTrigger.batch(y, { start: 'top 94%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .06, clearProps: 'transform,opacity' }) });

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
