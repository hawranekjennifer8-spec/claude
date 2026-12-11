(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  gsap.registerPlugin(ScrollTrigger);

  /* Lenis, Menü, Header */
  let lenis = null;
  if (!rm && window.Lenis) { lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  const mb = $('.menu-btn'), mn = $('.mnav');
  const closeMenu = () => { if (mn.hidden) return; mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); root.classList.remove('menu-open'); lenis && lenis.start(); };
  mb.addEventListener('click', () => { if (mn.hidden) { mn.hidden = false; mb.setAttribute('aria-expanded', 'true'); root.classList.add('menu-open'); lenis && lenis.stop(); } else closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); if (a.dataset.tab) showTab(a.dataset.tab); lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = root.scrollHeight - innerHeight; hdr.classList.toggle('up', y > 700 && y > last + 2 && !root.classList.contains('menu-open')); bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Projekte: Galerie mit Tabs – aktives Bild immer ganz sichtbar */
  const G = {
    treppen: ['Massivholz, passgenau gefertigt – von klassisch bis modern.', [
      ['t-wendeltreppe-weiss', 1500, 1500, 'Halbgewendelte Holztreppe mit weißem Geländer'], ['t-spindel-weiss', 1142, 1907, 'Gewendelte Treppe mit Holzstufen und weißen Wangen'], ['t-treppe-gelaender', 1536, 2048, 'Holztreppe mit weißen Geländerstäben von oben'], ['t-stufen-eiche-oben', 2400, 2399, 'Massivholzstufen mit weißem Geländer'], ['t-stufen-gewendelt', 1536, 1536, 'Gewendelte Stufen aus Massivholz'], ['t-aussentreppe-rot', 1200, 1200, 'Außentreppe an einer Holzterrasse'], ['t-werkstatt-wangen', 2400, 1799, 'Treppenwangen in der Werkstatt']]],
    gauben: ['Mehr Raum und Licht – passgenaue Gauben in Holzbauweise.', [
      ['g-gaube-schiefer', 2048, 1536, 'Fertige Gaube mit Schieferverkleidung'], ['g-gaube-rohbau', 2400, 2400, 'Gaube im Rohbau'], ['g-gaube-geruest', 1800, 2400, 'Gaube im Rohbau mit Gerüst'], ['g-gaube-innen', 1600, 1200, 'Gaube von innen mit neuem Fenster'], ['g-gaube-dachraum', 1503, 1128, 'Dachraum mit neuer Holzkonstruktion']]],
    terrassen: ['Witterungsbeständig, maßgeschneidert und hochwertig verarbeitet.', [
      ['te-terrasse-rot', 2400, 1352, 'Holzterrasse vor einer großen Fensterfront'], ['te-balkon-lang', 1352, 2400, 'Langer Balkon mit Holzdielen'], ['te-laubengang', 876, 1555, 'Laubengang mit Holzbelag'], ['te-hof-verlegen', 1600, 1200, 'Terrasse im Innenhof während der Verlegung'], ['te-dielen-verlegen', 1200, 1600, 'Terrassendielen beim Verlegen']]],
    carports: ['Langlebig, passgenau und stilsicher.', [
      ['c-abbund-geruest', 1600, 1200, 'Holzkonstruktion beim Aufrichten'], ['c-ueberdachung-tor', 1500, 1200, 'Überdachung aus Holz über einem Gartentor'], ['c-sichtschutz', 1029, 2048, 'Sichtschutzzaun aus Holz'], ['c-zaun-weiss', 1603, 1284, 'Weißer Holzzaun im Garten']]],
    sanierungen: ['Ausgewählte Sanierungsarbeiten aus unserem Betrieb.', [
      ['s-fachwerk', 1536, 1536, 'Freigelegtes Fachwerk'], ['s-balken-neu', 2400, 2399, 'Neue Balken an einem Balkon'], ['s-balken-unterzug', 1919, 2400, 'Neuer Balken auf altem Untergrund'], ['s-schwelle', 2400, 1919, 'Neue Schwelle im Altbau'], ['s-anschluss', 1211, 1692, 'Neue Holzverbindung an einer bestehenden Konstruktion']]]
  };
  const vm = $('.v-main img'), vc = $('.v-main figcaption'), vd = $('.v-desc'), vi = $('.v-i'), vt = $('.v-t'), th = $('.thumbs'); let tab = 'treppen', idx = 0;
  const pad = n => String(n).padStart(2, '0');
  const show = (i, anim = true) => { const L = G[tab][1]; idx = (i + L.length) % L.length; const [f, w, h, a] = L[idx];
    const set = () => { vm.src = `img/${f}.webp`; vm.width = w; vm.height = h; vm.alt = a; vc.textContent = a; };
    if (anim && !rm) gsap.timeline().to(vm, { opacity: 0, duration: .18 }).add(set).to(vm, { opacity: 1, duration: .45 }); else set();
    vi.textContent = pad(idx + 1); $$('button', th).forEach((b, k) => b.classList.toggle('on', k === idx)); };
  function showTab(t) { tab = t; $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t)); vd.textContent = G[t][0]; vt.textContent = pad(G[t][1].length);
    th.innerHTML = ''; G[t][1].forEach(([f, , , a], k) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', a); b.innerHTML = `<img src="img/${f}.webp" alt="" loading="lazy">`; b.addEventListener('click', () => show(k)); th.appendChild(b); });
    show(0, false); }
  $$('.tabs button').forEach(b => b.addEventListener('click', () => showTab(b.dataset.t)));
  $('.v-prev').addEventListener('click', () => show(idx - 1)); $('.v-next').addEventListener('click', () => show(idx + 1));
  const openLb = () => window.LB && LB.open(G[tab][1].map(([f, , , a]) => ({ src: `img/${f}.webp`, alt: a, cap: a })), idx);
  vm.addEventListener('click', openLb); $('.v-zoom').addEventListener('click', openLb);
  let sx = null; const vmain = $('.v-main');
  vmain.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  vmain.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1)); sx = null; });
  showTab('treppen');

  /* Vorher / Nachher */
  const ba = $('.ba'), bl = $('.ba-l');
  const setBA = s => { ba.dataset.s = s; bl.textContent = s === '1' ? 'Nachher' : 'Vorher'; $$('.ba-sw button').forEach(b => b.classList.toggle('on', b.dataset.s === s)); };
  $$('.ba-sw button').forEach(b => b.addEventListener('click', () => setBA(b.dataset.s)));
  ba.addEventListener('click', () => setBA(ba.dataset.s === '1' ? '0' : '1'));
  if (!rm) ScrollTrigger.create({ trigger: ba, start: 'top 60%', once: true, onEnter: () => setTimeout(() => setBA('1'), 900) });

  /* Termin-Anfrage */
  const w = $('#wiz'), steps = $$('.step', w), back = $('.w-back', w), next = $('.w-next', w), send = $('.w-send', w), err = $('.f-err', w), wb = $('.w-bar i', w); let si = 0;
  const need = [d => d.getAll('leistung').length > 0 || 'Bitte mindestens eine Leistung wählen.', d => !!d.get('ort') || 'Bitte PLZ und Ort angeben.', d => !!(d.get('name') && d.get('tel') && d.get('ds')) || 'Bitte Name, Telefon und den Datenschutzhinweis ausfüllen.'];
  const go = n => { steps[si].classList.remove('on'); si = n; steps[si].classList.add('on'); back.hidden = si === 0; next.hidden = si === steps.length - 1; send.hidden = si !== steps.length - 1; wb.style.width = (si / (steps.length - 1) * 100) + '%'; err.hidden = true; };
  const ok = () => { const r = need[si](new FormData(w)); if (r === true) return true; err.textContent = r; err.hidden = false; return false; };
  next.addEventListener('click', () => { if (ok()) go(si + 1); }); back.addEventListener('click', () => go(si - 1));
  w.addEventListener('submit', e => { e.preventDefault(); if (!ok()) return; const d = new FormData(w);
    const body = `Terminanfrage über die Website\n\nLeistung: ${d.getAll('leistung').join(', ')}\nArt: ${d.get('art')}\nStart: ${d.get('wann')}\nMaße: ${d.get('mass') || '–'}\nPLZ/Ort: ${d.get('ort')}\nBeschreibung: ${d.get('msg') || '–'}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nE-Mail: ${d.get('mail') || '–'}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:reusch-holzbau@alice.de?subject=${encodeURIComponent('Terminanfrage: ' + d.getAll('leistung').join(', '))}&body=${encodeURIComponent(body)}`; });
  go(0);

  /* Hero: Abbund in 3D */
  const stage = $('.stage'), c3 = $('.st-3d'), fxc = $('.st-fx'), fx = fxc.getContext('2d'), photo = $('.st-photo'), nEl = $('.st-n'), ofEl = $('.st-of');
  let dust = [], raf = 0;
  const size = () => { const r = fxc.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); fxc.width = r.width * d; fxc.height = r.height * d; fx.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  const loop = () => { const r = fxc.getBoundingClientRect(); fx.clearRect(0, 0, r.width, r.height); dust = dust.filter(p => p.l > 0);
    dust.forEach(p => { p.vy += .05; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.l -= p.d; fx.globalAlpha = Math.max(0, p.l); fx.fillStyle = p.c; fx.fillRect(p.x, p.y, p.s, p.s * .6); });
    fx.globalAlpha = 1; raf = dust.length ? requestAnimationFrame(loop) : 0; };
  const chips = (pt, k) => { if (k === 'wall') return; const n = k === 'deck' || k === 'board' ? 10 : 6; for (let i = 0; i < n; i++) dust.push({ x: pt.x, y: pt.y, vx: (Math.random() - .5) * 3, vy: -Math.random() * 2.2, l: 1, d: .015 + Math.random() * .02, s: 1.2 + Math.random() * 2.2, c: Math.random() < .5 ? '#e9c896' : '#c8955c' }); if (!raf) raf = requestAnimationFrame(loop); };
  let F = null; try { F = Frame.create(c3, chips); } catch (e) { stage.dataset.view = 'photo'; gsap.set(photo, { clipPath: 'inset(0 0 0 0%)' }); }
  let model = 'pergola', tl = null, auto = null;
  const view = v => { stage.dataset.view = v; $$('.st-view button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
    gsap.to(photo, { clipPath: v === 'photo' ? 'inset(0 0 0 0%)' : 'inset(0 0 0 100%)', duration: rm ? 0 : 1.1, ease: 'power3.inOut' }); };
  const build = () => { if (!F) return; clearTimeout(auto); view('model'); ofEl.textContent = `/ ${F.count()} Bauteile`; nEl.textContent = '0';
    tl = F.play(n => { nEl.textContent = n; }); if (rm) { tl.progress(1); return; }
    tl.eventCallback('onComplete', () => { auto = setTimeout(() => view('photo'), 1400); }); };
  const pick = b => { $$('.mods button').forEach(x => x.classList.toggle('on', x === b)); model = b.dataset.m;
    photo.src = `img/${b.dataset.p}.webp`; photo.alt = b.dataset.a; photo.width = +b.dataset.w; photo.height = +b.dataset.h; if (F) { F.set(model); build(); } };
  $$('.mods button').forEach(b => { b.addEventListener('click', () => pick(b)); const im = new Image(); im.src = `img/${b.dataset.p}.webp`; });
  $$('.st-view button').forEach(b => b.addEventListener('click', () => { clearTimeout(auto); if (b.dataset.v === 'model' && tl) tl.progress(1); view(b.dataset.v); }));
  $('.again').addEventListener('click', build);
  c3.addEventListener('pointerdown', () => clearTimeout(auto));
  if (F) F.set('pergola');

  const heroIn = () => { gsap.from('.h1 .ln > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .1 });
    gsap.from('.hero-head .eyebrow, .st-foot > *', { y: 18, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .3 }); gsap.delayedCall(.5, build); };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); build(); }
  else if (root.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else { lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } }).from('#intro img', { opacity: 0, scale: .92, rotate: -8, duration: 1.1, ease: 'expo.out' }).to('#intro', { opacity: 0, duration: .5 }, 1.3).add(heroIn, 1.25); }
  if (rm) return;

  /* Überschriften + Reveals */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const s = document.createElement('span'); s.className = 'w'; const i = document.createElement('span'); i.textContent = p; s.appendChild(i); f.appendChild(s); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });
  const y = gsap.utils.toArray('.svc li, .tabs, .viewer, .ba, .b, .wiz, .kt-list > div');
  gsap.set(y, { y: 30, opacity: 0 });
  ScrollTrigger.batch(y, { start: 'top 94%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .06, clearProps: 'transform,opacity' }) });
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
