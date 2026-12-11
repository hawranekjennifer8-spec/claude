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
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = root.scrollHeight - innerHeight; hdr.classList.toggle('up', y > 700 && y > last + 2 && !root.classList.contains('menu-open')); bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Projekte */
  const CASES = [
    { t: 'Traditionelles Dickbettverfahren', w: 'Privatbad · Bischofsheim',
      p: 'Wegen des ungünstigen Grundrisses wurde das Bad komplett neu konzipiert; die gesamte Planung lag bei uns. Alte Fliesen samt Putz und Estrich wurden entfernt, die Anschlüsse für Heizung und Armaturen auf Fugenschnitt geplant. Die Wandfliesen sitzen im Dickbett, der Putz im Duschbereich folgt der Rundung der Duschwanne, alle Bodenfliesen wurden auf Gehrung geschliffen.',
      m: [['Wand', 'Fliesen 20 × 20 cm'], ['Mosaik', '5 × 2 cm, pekanbraun'], ['Boden', 'Fliesen 30 × 30 cm, pekanbraun'], ['Naturstein', 'Granit, Multicolor rot poliert']],
      i: [['b-wanne', 'Ovale Badewanne mit gefliester Verkleidung'], ['b-rundung', 'Gerundete Verkleidung von Wanne und Waschtisch'], ['b-ablauf', 'Radial verlegter Duschboden um den Ablauf'], ['b-dusche-wand', 'Runde Dusche mit Mosaikwand'], ['b-waschtisch', 'Waschtisch mit Granitplatte'], ['b-ecke', 'Granit-Eckablage über der Badewanne'], ['b-schablone', 'Schablone für die runde Duschwanne']] },
    { t: 'Terrakotta', w: 'Privathaus · Taunus',
      p: 'Nach einem Wasserschaden an der Fußbodenheizung musste der gesamte Belag neu aufgebaut werden. Bei der Prüfung der Lieferung stellten wir Größenunterschiede von bis zu 2,5 cm fest – innerhalb weniger Tage kam eine einwandfreie Ersatzlieferung. Nach Estrich, Trocknung und Aufheizen wurde die Terrakotta im Mittelbett verlegt, die Patina nach dem Verfugen auf Wunsch seidenmatt eingestellt.',
      m: [['Belag', 'Handgeformte Terrakotta aus Italien'], ['Format', '40 × 40 × 3 cm'], ['Verlegung', 'Mittelbett, diagonal'], ['Oberfläche', 'Seidenmatt']],
      i: [['c-raum', 'Großer Raum mit Terrakottaboden'], ['c-kamin', 'Terrakottaboden vor der Kaminwand'], ['c-detail', 'Handgeformte Terrakottaplatten im Detail'], ['c-estrich', 'Der Raum vor dem Verlegen, auf dem neuen Estrich']] },
    { t: 'Feinsteinzeug und Naturstein', w: 'Hotel · Frankfurt am Main',
      p: 'In einem der renommiertesten Frankfurter Hotels wurden die WC-Anlagen der hauseigenen Bar komplett neu gestaltet. Der Natursteinbelag mit den Einlegern wurde speziell für dieses Projekt zugeschnitten, die Waschtische vor Ort aufgemessen und von unseren Monteuren eingebaut. Für die außergewöhnliche Profilkante wurde ein eigenes Werkzeug angefertigt; die polierten Kanten entstanden in unserer Werkhalle.',
      m: [['Boden', 'Nero Assoluto geschliffen, Einleger aus Marmor Crema Marfil'], ['Format', 'Sonderanfertigung 19,7 × 54,7 cm'], ['Wand', 'Feinsteinzeug Crema Marfil poliert, Granit Nero Assoluto'], ['Waschtische', 'Granit mit profilierter Kante']],
      i: [['h-boden', 'Boden aus Nero Assoluto mit hellen Marmoreinlegern'], ['h-kante', 'Profilierte Kante des Granit-Waschtisches'], ['h-becken', 'Waschbecken in der Granitplatte'], ['h-waschplatz', 'Waschplatz mit Wandverkleidung aus Granit'], ['h-wc', 'WC-Kabine mit schwarz-weißem Belag'], ['h-flur', 'Aufgearbeiteter Natursteinboden im Flur']] },
    { t: 'Naturstein und Glasmosaik', w: 'Bankhaus · Frankfurt am Main',
      p: 'Der gesamte Bodenaufbau wurde an den erhöhten Hohlraumboden der Büros angepasst; der fehlende Aufbau entstand aus Gasbetonsteinen und Estrich. Der Marmor liegt im Dickbett, Edelstahlsockel und flächenbündige Spiegel haben wir geliefert und eingebaut. Damit die genutzten Geschosse darunter ungestört blieben, begannen die Arbeiten teilweise um 5 Uhr morgens. Die Abnahme verlief mängelfrei.',
      m: [['Boden', 'Marmor Guatemala Verde, 30 × 60 × 2 cm'], ['Waschtische', 'Marmor Guatemala Verde'], ['Wand', 'Glasmosaik weiß, 2 × 2 cm'], ['Verlegung', 'Dickbett']],
      i: [['u-flur', 'Flur mit Boden aus grünem Marmor'], ['u-waschtisch', 'Waschtische aus grünem Marmor'], ['u-kueche', 'Küche mit hellem Fliesenboden']] }
  ];
  const host = $('.cases');
  CASES.forEach((c, n) => {
    const el = document.createElement('article'); el.className = 'case';
    el.innerHTML = `<div class="c-txt"><span class="c-no">0${n + 1}</span><h3 class="c-title">${c.t}</h3><p class="c-where">${c.w}</p><p class="t">${c.p}</p><dl class="c-mat">${c.m.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
      <div class="c-gal"><figure class="c-main"><img src="img/${c.i[0][0]}.webp" alt="${c.i[0][1]}" width="800" height="600" loading="lazy"><button class="zoom" type="button" aria-label="Großansicht öffnen">⤢</button></figure>
      <div class="c-bar"><div class="c-th">${c.i.map(([f, a], k) => `<button type="button" class="${k ? '' : 'on'}" aria-label="${a}"><img src="img/${f}.webp" alt="" loading="lazy"></button>`).join('')}</div><div class="c-nav"><button type="button" aria-label="Vorheriges Bild">←</button><button type="button" aria-label="Nächstes Bild">→</button></div></div></div>`;
    host.appendChild(el);
    const img = $('.c-main img', el), th = $$('.c-th button', el); let i = 0;
    const show = j => { i = (j + c.i.length) % c.i.length; const [f, a] = c.i[i]; th.forEach((b, k) => b.classList.toggle('on', k === i)); th[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
      const set = () => { img.src = `img/${f}.webp`; img.alt = a; }; rm ? set() : gsap.timeline().to(img, { opacity: 0, duration: .15 }).add(set).to(img, { opacity: 1, duration: .45 }); };
    th.forEach((b, k) => b.addEventListener('click', () => show(k)));
    const [pv, nx] = $$('.c-nav button', el); pv.addEventListener('click', () => show(i - 1)); nx.addEventListener('click', () => show(i + 1));
    const open = () => window.LB && LB.open(c.i.map(([f, a]) => ({ src: `img/${f}.webp`, alt: a, cap: a })), i); img.addEventListener('click', open); $('.zoom', el).addEventListener('click', open);
    let sx = null; const fm = $('.c-main', el); fm.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); fm.addEventListener('touchend', e => { if (sx == null) return; const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) show(i + (d < 0 ? 1 : -1)); sx = null; });
  });

  /* Referenzen-Laufband */
  const refs = $$('.ref-list li').map(l => l.textContent), mt = $('.marq-t');
  mt.innerHTML = [...refs, ...refs].map(r => `<span>${r}</span>`).join('');
  if (!rm) { const tw = gsap.to(mt, { xPercent: -50, duration: 60, ease: 'none', repeat: -1 }); ScrollTrigger.create({ trigger: '.ref', onUpdate: s => gsap.to(tw, { timeScale: 1 + Math.min(4, Math.abs(s.getVelocity()) / 400), duration: .3, overwrite: true, onComplete: () => gsap.to(tw, { timeScale: 1, duration: 1 }) }) }); }

  /* Ausstellungstermin */
  const w = $('#wiz'), err = $('.f-err', w), hint = $('.f-hint', w), day = w.elements.tag, zeit = w.elements.zeit;
  const d0 = new Date(); d0.setDate(d0.getDate() + 1); day.min = d0.toISOString().slice(0, 10);
  day.addEventListener('change', () => { const d = new Date(day.value + 'T12:00'), wd = d.getDay(); hint.hidden = true;
    if (wd === 0 || wd === 6) { hint.textContent = 'Samstags und sonntags ist geschlossen – bitte einen Tag von Montag bis Freitag wählen.'; hint.hidden = false; }
    [...zeit.options].forEach(o => o.disabled = wd === 5 && o.value === 'Nachmittag'); if (wd === 5 && zeit.value === 'Nachmittag') zeit.value = 'Mittag'; });
  w.addEventListener('submit', e => { e.preventDefault(); const d = new FormData(w), wd = d.get('tag') ? new Date(d.get('tag') + 'T12:00').getDay() : -1;
    const bad = !d.getAll('raum').length ? 'Bitte wählen Sie aus, worum es geht.' : !d.get('tag') || wd === 0 || wd === 6 ? 'Bitte einen Wunschtag von Montag bis Freitag wählen.' : !(d.get('name') && d.get('tel') && d.get('ds')) ? 'Bitte Name, Telefon und den Datenschutzhinweis ausfüllen.' : '';
    if (bad) { err.textContent = bad; err.hidden = false; return; } err.hidden = true;
    const dt = new Date(d.get('tag') + 'T12:00').toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });
    const body = `Terminwunsch für die Ausstellung\n\nThema: ${d.getAll('raum').join(', ')}\nWunschtermin: ${dt}, ${d.get('zeit')}\nNachricht: ${d.get('msg') || '–'}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nE-Mail: ${d.get('mail') || '–'}\n\nBitte rufen Sie mich zur Bestätigung an.\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:info@fliesen-conrad.de?subject=${encodeURIComponent('Terminwunsch Ausstellung: ' + d.getAll('raum').join(', '))}&body=${encodeURIComponent(body)}`; });

  /* Hero: Verlegeplan */
  const stage = $('.stage'), cv = $('.fl-cv'), photo = $('.st-photo'), nEl = $('.st-n'), ofEl = $('.st-of'), ph = $('.st-phase'), fmt = $('.st-fmt'), jt = $('.st-j');
  let auto = null;
  const view = v => { stage.dataset.view = v; $$('.st-view button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); gsap.to(photo, { clipPath: v === 'photo' ? 'inset(0 0 0 0%)' : 'inset(0 0 0 100%)', duration: rm ? 0 : 1.1, ease: 'power3.inOut' }); };
  const F = Tiles.create(cv, (n, tot, phase) => { nEl.textContent = n; ofEl.textContent = `/ ${tot}`; ph.textContent = phase === 'lay' ? 'Verlegen' : phase === 'grout' ? 'Verfugen' : 'Fertig';
    if (phase === 'done' && !rm) { clearTimeout(auto); auto = setTimeout(() => view('photo'), 1300); } });
  const run = m => { clearTimeout(auto); const p = F.set(m); fmt.textContent = p.fmt; jt.textContent = p.joint; view('plan'); if (rm) { F.finish(); nEl.textContent = p.tiles.length; ofEl.textContent = `/ ${p.tiles.length}`; ph.textContent = 'Fertig'; } else F.play(); };
  let cur = 'cotto';
  $$('.mods button').forEach(b => { const im = new Image(); im.src = `img/${b.dataset.p}.webp`;
    b.addEventListener('click', () => { $$('.mods button').forEach(x => x.classList.toggle('on', x === b)); cur = b.dataset.m; photo.src = `img/${b.dataset.p}.webp`; photo.alt = b.dataset.a; run(cur); }); });
  $$('.st-view button').forEach(b => b.addEventListener('click', () => { clearTimeout(auto); if (b.dataset.v === 'plan') { F.finish(); const n = F.info().tiles.length; nEl.textContent = n; ofEl.textContent = `/ ${n}`; ph.textContent = 'Fertig'; } view(b.dataset.v); }));
  $('.again').addEventListener('click', () => run(cur));
  F.set('cotto'); nEl.textContent = '0';

  const heroIn = () => { gsap.from('.h1 .ln > span', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .09 });
    gsap.from('.hero-head .eyebrow, .st-foot > *', { y: 18, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .3 }); gsap.delayedCall(.6, () => run('cotto')); };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); run('cotto'); }
  else if (root.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else { lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('.i-grid', { scale: 1.3, opacity: 0, duration: 1.4, ease: 'expo.out' })
      .from('.i-mark', { y: 30, opacity: 0, duration: 1, ease: 'expo.out' }, .2)
      .to('#intro', { opacity: 0, duration: .55 }, 1.5).add(heroIn, 1.45); }
  if (rm) return;

  /* Überschriften + Reveals */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const s = document.createElement('span'); s.className = 'w'; const i = document.createElement('span'); i.textContent = p; s.appendChild(i); f.appendChild(s); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });
  const y = gsap.utils.toArray('.lead, .facts li, .svc li, .case, .ber-img, .chips li, .note, .press, .tl li, .wiz, .hours div, .kt-list > div');
  gsap.set(y, { y: 30, opacity: 0 });
  ScrollTrigger.batch(y, { start: 'top 94%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .06, clearProps: 'transform,opacity' }) });
  document.fonts && document.fonts.ready.then(() => { ScrollTrigger.refresh(); F.size(); });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
