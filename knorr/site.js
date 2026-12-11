(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* Steinoberflächen (prozedural): poliertes Hartgestein mit Körnung */
  function granite(w, h, base, spots, seed = 1) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < w * h / 9; i++) { const [col, a] = spots[(rnd() * spots.length) | 0]; g.fillStyle = col; g.globalAlpha = a * rnd(); const r = rnd() * 1.6 + .3; g.fillRect(rnd() * w, rnd() * h, r, r); }
    g.globalAlpha = 1; return c;
  }
  const PAL = { d: ['#161514', [['#3a3734', .9], ['#000', .8], ['#5b5650', .5], ['#24211f', .9]]], g: ['#77736c', [['#4a4744', .9], ['#a8a49c', .8], ['#2f2d2b', .5], ['#8f8a82', .9]]], h: ['#d9d2c5', [['#b8ae9e', .9], ['#efe9df', .8], ['#8d8576', .4], ['#c9c0b1', .9]]] };
  const root = document.documentElement;
  Object.entries(PAL).forEach(([k, [b, sp]], i) => root.style.setProperty('--g-' + k, `url(${granite(360, 360, b, sp, i + 7).toDataURL('image/jpeg', .85)}) center/360px`));

  /* Lenis, Menü, Header */
  let lenis = null;
  if (!rm && window.Lenis) { lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  const mb = $('.menu-btn'), mn = $('.mnav');
  const closeMenu = () => { if (mn.hidden) return; mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); root.classList.remove('menu-open'); lenis && lenis.start(); };
  mb.addEventListener('click', () => { if (mn.hidden) { mn.hidden = false; mb.setAttribute('aria-expanded', 'true'); root.classList.add('menu-open'); lenis && lenis.stop(); } else closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); lenis ? lenis.scrollTo(t, { offset: -10 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = root.scrollHeight - innerHeight; hdr.classList.toggle('solid', y > innerHeight * .8); hdr.classList.toggle('up', y > 900 && y > last + 2 && !root.classList.contains('menu-open')); bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure[data-lb],.opts label')));
  }

  /* Großansicht */
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent.trim() : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Inschrift-Vorschau */
  const f = $('#ins'), pv = $('.prev'), pn = $('.pv-name'), pd = $('.pv-dat'), ps = $('.pv-sp');
  const upd = () => { const d = new FormData(f); pn.textContent = d.get('name') || 'Name'; pd.textContent = d.get('dat') || 'Geburtsjahr – Sterbejahr'; ps.textContent = d.get('sp') || '';
    pv.dataset.shape = d.get('shape'); pv.dataset.stone = d.get('stone'); pv.dataset.font = d.get('font'); pv.dataset.fin = d.get('fin'); };
  f.addEventListener('input', upd); f.addEventListener('change', upd); upd();
  f.addEventListener('submit', e => { e.preventDefault(); const d = new FormData(f), err = $('.f-err', f);
    if (!(d.get('kname') && d.get('tel') && d.get('ds'))) { err.textContent = 'Bitte Ihren Namen, Ihre Telefonnummer und den Datenschutzhinweis ausfüllen.'; err.hidden = false; return; }
    err.hidden = true; const L = { bogen: 'Bogen', gerade: 'Gerade', welle: 'Welle', dunkel: 'dunkel', grau: 'grau', hell: 'hell', antiqua: 'Antiqua', kursiv: 'Kursiv', grotesk: 'Grotesk', tief: 'vertieft', gold: 'vergoldet' };
    const body = `Beratungsanfrage Grabmal\n\nInschrift (Entwurf):\n${d.get('name') || '–'}\n${d.get('dat') || '–'}\n${d.get('sp') || ''}\n\nForm: ${L[d.get('shape')]}\nStein: ${L[d.get('stone')]}\nSchrift: ${L[d.get('font')]}\nAusführung: ${L[d.get('fin')]}\n\nName: ${d.get('kname')}\nTelefon: ${d.get('tel')}\nE-Mail: ${d.get('mail') || '–'}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:beratung@knorr-grabdenkmale.de?subject=${encodeURIComponent('Beratungsanfrage Grabmal')}&body=${encodeURIComponent(body)}`; });

  /* Hero: Buchstabe für Buchstabe in den Stein */
  const stone = $('.stone'), gc = $('.granite'), dc = $('.dust'), dx = dc.getContext('2d'), rp = $('.replay');
  const paintGranite = () => { const r = stone.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); gc.width = r.width * dpr; gc.height = r.height * dpr; const g = gc.getContext('2d');
    const t = granite(512, 512, PAL.d[0], PAL.d[1], 3); g.fillStyle = g.createPattern(t, 'repeat'); g.fillRect(0, 0, gc.width, gc.height);
    const v = g.createRadialGradient(gc.width / 2, gc.height * .45, gc.height * .1, gc.width / 2, gc.height / 2, gc.width * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = v; g.fillRect(0, 0, gc.width, gc.height);
    dc.width = r.width * dpr; dc.height = r.height * dpr; dx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  paintGranite(); addEventListener('resize', paintGranite);
  stone.addEventListener('pointermove', e => { const r = stone.getBoundingClientRect(); stone.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); stone.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%'); });
  $$('.el').forEach(el => { const t = el.textContent; el.textContent = ''; el.setAttribute('aria-hidden', 'true'); [...t].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c === ' ' ? ' ' : c; el.appendChild(s); }); });
  $('.engr').setAttribute('aria-label', 'Schönheit für die Ewigkeit');
  const chars = $$('.ch'); let parts = [], raf = 0;
  const loop = () => { const r = dc.getBoundingClientRect(); dx.clearRect(0, 0, r.width, r.height);
    parts = parts.filter(p => p.l > 0); parts.forEach(p => { p.vy += .12; p.x += p.vx; p.y += p.vy; p.l -= p.d; dx.globalAlpha = Math.max(0, p.l); dx.fillStyle = p.c; dx.fillRect(p.x, p.y, p.s, p.s); });
    dx.globalAlpha = 1; raf = parts.length ? requestAnimationFrame(loop) : 0; };
  const burst = el => { const a = el.getBoundingClientRect(), b = dc.getBoundingClientRect(), x = a.right - b.left, y = a.top - b.top + a.height * .55;
    for (let i = 0; i < 16; i++) parts.push({ x, y: y + (Math.random() - .5) * a.height * .5, vx: (Math.random() - .2) * 2.4, vy: -Math.random() * 2.2, l: 1, d: .015 + Math.random() * .025, s: Math.random() * 2.2 + .6, c: Math.random() < .6 ? '#bdb6aa' : '#f3efe7' });
    if (!raf) raf = requestAnimationFrame(loop); };
  let tl;
  const setFin = v => { $$('.fin button').forEach(x => x.classList.toggle('on', x.dataset.f === v)); stone.classList.toggle('gold', v === 'gold'); };
  const engrave = () => { tl && tl.kill(); rp.classList.remove('on'); setFin('tief'); chars.forEach(c => c.classList.remove('cut'));
    tl = gsap.timeline({ onComplete: () => { rp.classList.add('on'); if (!stone.dataset.touched) setFin('gold'); } });
    chars.forEach((c, i) => tl.add(() => { c.classList.add('cut'); if (c.textContent.trim()) burst(c); }, i * .085));
    tl.to({}, { duration: .4 }); return tl; };
  $$('.fin button').forEach(b => b.addEventListener('click', () => { stone.dataset.touched = 1; setFin(b.dataset.f); }));
  rp.addEventListener('click', () => { delete stone.dataset.touched; engrave(); });

  const heroIn = () => { gsap.from('.stone-sub, .stone-ui, .hero-foot > *', { y: 18, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: chars.length * .085 + .2 }); gsap.delayedCall(.35, engrave); };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); chars.forEach(c => c.classList.add('cut')); rp.remove(); }
  else if (root.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else { lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { opacity: 0, y: 16, duration: 1, ease: 'expo.out' }).to('#intro img', { opacity: 0, duration: .45 }, 1.2).to('#intro', { opacity: 0, duration: .5 }, 1.4).add(heroIn, 1.3); }
  if (rm) return;

  /* Hof-Foto öffnet sich */
  gsap.to('.hof-in', { clipPath: 'inset(0 0% 0 0%)', ease: 'none', scrollTrigger: { trigger: '.hof', start: 'top 85%', end: 'top 10%', scrub: true } });
  gsap.to('.hof-in img', { scale: 1, ease: 'none', scrollTrigger: { trigger: '.hof', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* Zahlen */
  $$('.facts b').forEach(b => { const n = +b.dataset.n, o = { v: n > 1000 ? 1850 : 0 }; b.textContent = o.v;
    gsap.to(o, { v: n, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 90%' }, onUpdate: () => b.textContent = Math.round(o.v) }); });

  /* Ausstellung horizontal */
  gsap.matchMedia().add('(min-width: 861px)', () => { const tr = $('.aus-track');
    const tw = gsap.to(tr, { x: () => -(tr.scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: '.aus-pin', start: 'top top', end: () => '+=' + (tr.scrollWidth - innerWidth), pin: true, scrub: .6, invalidateOnRefresh: true } });
    return () => tw.kill(); });

  /* Überschriften */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const fr = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { fr.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); fr.appendChild(w); }); c.replaceWith(fr); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });
  const y = gsap.utils.toArray('.intro-txt p, .facts li, .card, .svc, .prev-wrap, .ins-f > *, .w, .r, .kt-list > div, .hours');
  gsap.set(y, { y: 30, opacity: 0 });
  ScrollTrigger.batch(y, { start: 'top 94%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .06, clearProps: 'transform,opacity' }) });
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
