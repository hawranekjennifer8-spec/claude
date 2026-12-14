(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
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

  // Hero: Beschlagener Spiegel. Warmer Dampf steigt von unten auf und beschlägt das Glas, darunter wechselt die Arbeit – dann zieht ein Abzieher Bahn für Bahn über den Spiegel, Tropfen perlen an den Kanten, und die nächste Arbeit steht gestochen scharf da.
  const items = $$('.hero-data li').map(li => ({ src: li.dataset.src, w: +li.dataset.w, h: +li.dataset.h, t: li.dataset.t, b: li.dataset.b, alt: li.dataset.alt })), N = items.length;
  items.forEach(it => { it.img = new Image(); it.img.decoding = 'async'; it.img.src = it.src; it.img.onload = () => { it.fog = null; }; });
  const hb = $('.tf'), base = $('.tf .base'), cv = $('.tf-c'), ctx = cv.getContext('2d');
  let W = 0, H = 0, DPR = 1, baseK = -1, DROPS = null, BUF = null, bx = null, ROWS = 5;
  const BG = '#DDE2E1';
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  const fit = it => { const r = it.w / it.h; let fw, fh; if (W / H > r) { fh = H; fw = H * r; } else { fw = W; fh = W / r; } return [(W - fw) / 2, (H - fh) / 2, fw, fh]; };
  const sharp = (c, it) => { c.fillStyle = BG; c.fillRect(0, 0, W, H); if (it.img.complete && it.img.naturalWidth) { const [x, y, w, h] = fit(it); c.drawImage(it.img, x, y, w, h); } };
  // Beschlag eines Bildes: stark weichgezeichnet (Verkleinern + Vergrößern, läuft auch in Safari), kühler Dunst, Tropfen
  const fogOf = it => {
    if (it.fog) return it.fog;
    const s = mk(W / 22, H / 22), sc = s.getContext('2d'); sc.scale(s.width / W, s.height / H); sharp(sc, it);
    const m = mk(W / 6, H / 6), mc = m.getContext('2d'); mc.imageSmoothingQuality = 'high'; mc.drawImage(s, 0, 0, m.width, m.height);
    const f = mk(W, H), fc = f.getContext('2d'); fc.imageSmoothingQuality = 'high'; fc.drawImage(m, 0, 0, W, H);
    const g = fc.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(238,242,243,.78)'); g.addColorStop(1, 'rgba(232,237,239,.86)'); fc.fillStyle = g; fc.fillRect(0, 0, W, H);
    fc.drawImage(DROPS, 0, 0);
    if (it.img.complete && it.img.naturalWidth) it.fog = f; return f;
  };
  const makeDrops = () => {
    DROPS = mk(W, H); const d = DROPS.getContext('2d'); let s = 11; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const n = Math.round(W * H / 90);
    for (let i = 0; i < n; i++) { const x = rnd() * W, y = rnd() * H, big = rnd() < .04, r = big ? 2.2 + rnd() * 3.2 : .5 + rnd() * 1.3;
      d.fillStyle = `rgba(70,84,92,${big ? .22 : .12})`; d.beginPath(); d.arc(x, y + r * .25, r, 0, 6.283); d.fill();
      d.fillStyle = `rgba(255,255,255,${big ? .75 : .45})`; d.beginPath(); d.arc(x - r * .3, y - r * .3, r * .45, 0, 6.283); d.fill(); }
  };
  const measure = () => { W = hb.clientWidth; H = hb.clientHeight; DPR = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    ROWS = H > 520 ? 5 : 4; makeDrops(); BUF = mk(W * DPR, H * DPR); bx = BUF.getContext('2d'); items.forEach(it => it.fog = null); };
  // Weg des Abziehers: Bahnen im Wechsel links→rechts / rechts→links, von oben nach unten
  const pathPts = () => { const rh = H / ROWS, P = []; for (let i = 0; i < ROWS; i++) { const y = rh * (i + .5), l = -rh * .3, r = W + rh * .3; if (i % 2 === 0) P.push([l, y], [r, y]); else P.push([r, y], [l, y]); } return P; };
  const strokeTo = (c, P, len) => { c.beginPath(); c.moveTo(P[0][0], P[0][1]); let left = len, pt = P[0];
    for (let i = 1; i < P.length && left > 0; i++) { const q = P[i], d = Math.hypot(q[0] - pt[0], q[1] - pt[1]); if (d <= left) { c.lineTo(q[0], q[1]); left -= d; pt = q; } else { const u = left / d; pt = [pt[0] + (q[0] - pt[0]) * u, pt[1] + (q[1] - pt[1]) * u]; c.lineTo(pt[0], pt[1]); left = 0; } }
    c.stroke(); return pt; };
  const plen = P => { let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; };
  const paint = (k, t) => {
    const cur = items[k], nx = items[k + 1];
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); bx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const T1 = .34, T2 = .44, T3 = .93;
    if (t < T1) { // Dampf steigt auf
      sharp(ctx, cur); const f = sm(t / T1), edge = H * (1.12 - f * 1.3);
      bx.globalCompositeOperation = 'source-over'; bx.clearRect(0, 0, W, H); bx.drawImage(fogOf(cur), 0, 0);
      const g = bx.createLinearGradient(0, edge - H * .22, 0, edge + H * .06); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
      bx.globalCompositeOperation = 'destination-in'; bx.fillStyle = g; bx.fillRect(0, 0, W, H); bx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = .35 + .65 * f; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(BUF, 0, 0); ctx.globalAlpha = 1; return; }
    if (t < T2) { // voll beschlagen – darunter wechselt das Bild
      const x = sm((t - T1) / (T2 - T1)); ctx.drawImage(fogOf(cur), 0, 0, W, H); ctx.globalAlpha = x; ctx.drawImage(fogOf(nx), 0, 0, W, H); ctx.globalAlpha = 1; return; }
    // Abzieher legt Bahn für Bahn frei
    sharp(ctx, nx);
    const P = pathPts(), L = plen(P), w = sm((t - T2) / (T3 - T2)), A = 1 - sm((t - T3) / (1 - T3)), rh = H / ROWS, lw = rh * 1.04;
    bx.globalCompositeOperation = 'source-over'; bx.clearRect(0, 0, W, H); bx.drawImage(fogOf(nx), 0, 0, W, H);
    bx.globalCompositeOperation = 'destination-out'; bx.lineCap = 'round'; bx.lineJoin = 'round';
    bx.strokeStyle = 'rgba(0,0,0,.35)'; bx.lineWidth = lw + 22; strokeTo(bx, P, w * L);
    bx.strokeStyle = 'rgba(0,0,0,1)'; bx.lineWidth = lw; const tip = strokeTo(bx, P, w * L);
    bx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = A; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(BUF, 0, 0); ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    // Perlen an der Unterkante fertiger Bahnen rutschen ein Stück nach unten
    const done = w * L, segL = W + rh * .6; let acc = 0;
    for (let i = 0; i < ROWS - 1; i++) { acc += segL + rh; const age = (done - acc + rh) / L; if (age <= 0) break; const yb = rh * (i + .5) + lw / 2 + 2;
      for (let x = rh * .35 + (i % 2) * 29; x < W - rh * .2; x += 61) { const v = ((x * 7 + i * 13) % 10) / 10, run = Math.min(rh * .3, age * rh * 2.4 * (.4 + v)), r = 1.8 + v * 2.2;
        ctx.fillStyle = `rgba(55,68,76,${.22 * A})`; ctx.beginPath(); ctx.ellipse(x, yb + run, r * .9, r * 1.15, 0, 0, 6.283); ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${.8 * A})`; ctx.beginPath(); ctx.arc(x - r * .3, yb + run - r * .4, r * .38, 0, 6.283); ctx.fill(); } }
    // Glanzkante des Abziehers
    if (w > 0 && w < 1) { const gx = tip[0], gy = tip[1]; ctx.save(); ctx.translate(gx, gy); ctx.scale(.28, 1); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, lw * .62); g.addColorStop(0, `rgba(255,255,255,${.6 * A})`); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, lw * .62, 0, 6.283); ctx.fill(); ctx.restore(); }
  };
  let p = 0, target = 0, raf = 0, ST = null, cur = 0, capK = -1;
  const prevB = $('.cv-prev'), nextB = $('.cv-next'), cnt = $('.cv-count'), hint = $('.hint'), pad = n => String(n).padStart(2, '0'), capT = $('.fc-t'), capB = $('.fc-b');
  if (matchMedia('(pointer: coarse)').matches) { document.documentElement.classList.add('touch'); $('.hint-t').innerHTML = 'Wischen –<br>der Spiegel wird klar'; }
  const render = () => {
    const pos = p * (N - 1), k = Math.min(N - 2, Math.floor(pos)), t = clamp((pos - k - .06) / .88), moving = t > .0005 && t < .999;
    const bk = moving ? k : (t >= .999 ? k + 1 : k);
    if (bk !== baseK) { base.src = items[bk].src; baseK = bk; }
    if (moving) { paint(k, t); cv.style.visibility = 'visible'; } else cv.style.visibility = 'hidden';
    cur = moving ? Math.min(N - 1, Math.round(k + t)) : bk;
    if (cur !== capK) { capK = cur; capT.textContent = items[cur].t; capB.textContent = items[cur].b; }
    cnt.textContent = pad(cur + 1) + ' / ' + pad(N); prevB.disabled = cur === 0; nextB.disabled = cur === N - 1;
  };
  const loop = () => { const d = target - p; if (Math.abs(d) > .0006) { p += d * .1; render(); raf = requestAnimationFrame(loop); } else { p = target; render(); raf = 0; } };
  const set = v => { target = clamp(v); if (!raf) raf = requestAnimationFrame(loop); };
  const goTo = i => { i = Math.max(0, Math.min(N - 1, i)); hint.classList.add('off'); if (RM || !ST) { p = target = i / (N - 1); render(); return; }
    const y = ST.start + (i / (N - 1)) / 1.06 * (ST.end - ST.start) + (i ? 2 : 0);
    lenis ? lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: 'smooth' }); };
  prevB.addEventListener('click', () => goTo(cur - 1)); nextB.addEventListener('click', () => goTo(cur + 1));
  const heroList = items.map(it => ({ src: it.src, alt: it.alt, cap: it.t + ': ' + it.b }));
  hb.addEventListener('click', () => LB.open(heroList, cur));
  hb.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); LB.open(heroList, cur); } });
  let tx = 0, ty = 0;
  hb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  hb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) goTo(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
  measure(); render();
  let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; measure(); render(); masonry(); } });

  if (!RM) {
    const mob = matchMedia('(max-width: 900px)').matches;
    ST = ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: mob ? '+=260%' : '+=320%', pin: '.hero-pin', pinSpacing: true, anticipatePin: 1, refreshPriority: 1,
      onUpdate: st => { if (st.progress > .04) hint.classList.add('off'); set(st.progress > .01 ? st.progress * 1.06 : 0); } });
    gsap.from('.h1 .ln>span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .12, delay: .1 });
    gsap.from('.hero .eyebrow, .hero .lead, .hero .cta', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .45 });
    gsap.fromTo('.tf', { clipPath: 'inset(50% 50% 50% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.7, ease: 'expo.inOut', delay: .05, clearProps: 'clipPath' });
    // Zahlen zählen hoch
    $$('.cnt').forEach(el => { const to = +el.dataset.to, from = +(el.dataset.from || 0), o = { v: from }, fmt = v => el.dataset.sep ? Math.round(v).toLocaleString('de-DE') : Math.round(v); el.textContent = fmt(from);
      gsap.to(o, { v: to, duration: to > 100 ? 2.2 : 1.4, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => el.textContent = fmt(o.v) }); });
    gsap.from('.facts div', { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.facts', start: 'top 90%' } });
    // Überschriften Wort für Wort
    $$('.h2.sw').forEach(h => { const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(t)); return; } const s = document.createElement('span'); s.className = 'w'; s.innerHTML = '<i>' + t + '</i>'; f.appendChild(s); }); c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'SPAN') walk(c); }); walk(h);
      gsap.from($$('.w>i', h), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: h, start: 'top 86%' } }); });
    $$('.intro').forEach(el => gsap.from(el, { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    // Bilder: von unten aufgedeckt
    $$('.rv').forEach(b => { const im = $('img', b); gsap.fromTo(b, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 88%' } }); gsap.fromTo(im, { scale: 1.12 }, { scale: 1, duration: 1.9, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 88%' } }); });
    gsap.from('.sc', { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.svc4', start: 'top 85%' } });
    // Ablauf: Linie füllt sich, Schritte leuchten nacheinander auf
    const stp = $('#steps'), sts = stp ? $$('li', stp) : [];
    if (stp) ScrollTrigger.create({ trigger: stp, start: 'top 75%', end: 'bottom 55%', scrub: true, onUpdate: st => { stp.style.setProperty('--p', st.progress.toFixed(3)); sts.forEach((li, i) => li.classList.toggle('on', st.progress >= i / sts.length - .001)); } });
    gsap.from('.acc details', { y: 20, opacity: 0, duration: .9, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.acc', start: 'top 85%' } });
    // Aussage: Wort für Wort heller beim Scrollen
    const big = $('#big'); big.innerHTML = big.textContent.split(' ').map(w => `<span class="wd${/^persönlich,?$|^Fuge\.?$|^Team$/.test(w) ? ' hl' : ''}">${w}</span>`).join(' ');
    const wds = $$('.wd', big);
    ScrollTrigger.create({ trigger: big, start: 'top 80%', end: 'bottom 45%', scrub: true, onUpdate: st => { const n = Math.round(st.progress * wds.length); wds.forEach((w, i) => w.classList.toggle('on', i < n)); } });
    gsap.from('.form', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '#kontakt', start: 'top 70%' } });
    // Buttons folgen sanft dem Mauszeiger
    if (matchMedia('(hover: hover)').matches) $$('.btn').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .5, ease: 'power3.out' }); }); b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' })); });
  }

  // Materialien: Laufband, beim Scrollen schneller
  const mt = $('.mat-t'); let mx = 0, mw = 0, vel = 0, lastY = scrollY; const mm = () => mw = mt.scrollWidth / 2; mm(); addEventListener('resize', mm);
  if (!RM) gsap.ticker.add(() => { const y = scrollY, d = Math.abs(y - lastY); lastY = y; vel += (Math.min(40, d) - vel) * .1; mx -= .5 + vel * .3; if (mx <= -mw) mx += mw; mt.style.transform = `translate3d(${mx.toFixed(1)}px,0,0)`; });
  // Arbeiten: Spalten-Masonry per Skript (in jedem Browser gleich, kein Bild wird beschnitten) + Filter
  const mas = $('#mas'), gItems = $$('.gi', mas);
  function masonry() {
    const n = innerWidth < 1000 ? 2 : 3;
    mas.querySelectorAll('.col').forEach(c => c.remove());
    const cols = Array.from({ length: n }, () => { const d = document.createElement('div'); d.className = 'col'; mas.appendChild(d); return d; }), h = Array(n).fill(0);
    gItems.forEach(it => { if (it.hidden) { cols[0].appendChild(it); return; } const im = $('img', it), r = +im.getAttribute('height') / +im.getAttribute('width'); const k = h.indexOf(Math.min(...h)); cols[k].appendChild(it); h[k] += r + .1; });
    ScrollTrigger.refresh();
  }
  masonry();
  const chips = $$('.chips button');
  chips.forEach(c => c.addEventListener('click', () => { const k = c.dataset.f; chips.forEach(x => x.setAttribute('aria-pressed', x === c)); gItems.forEach(it => it.hidden = !(k === '*' || it.dataset.c === k)); masonry();
    if (!RM) gsap.fromTo(gItems.filter(i => !i.hidden), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out', stagger: .025 }); }));
  if (!RM) gsap.from(gItems, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .02, scrollTrigger: { trigger: mas, start: 'top 88%' } });
  $$('[data-g="d"]').forEach(b => b.addEventListener('click', () => { const vis = gItems.filter(i => !i.hidden).map(i => $('.ph', i)); LB.open(vis.map(x => ({ src: $('img', x).src, alt: $('img', x).alt, cap: $('img', x).alt })), vis.indexOf(b)); }));

  // Anfrage → E-Mail-Programm
  const f = $('#form'), err = $('.err', f);
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.name.value.trim()) { err.textContent = 'Bitte geben Sie Ihren Namen an.'; f.name.focus(); return; }
    if (!f.tel.value.trim() && !f.mail.value.trim()) { err.textContent = 'Bitte eine Telefonnummer oder E-Mail-Adresse angeben, damit wir antworten können.'; f.tel.focus(); return; }
    err.textContent = '';
    const L2 = [`Vorhaben: ${f.thema.value}`]; if (f.ort.value.trim()) L2.push(`Ort/PLZ: ${f.ort.value.trim()}`);
    if (f.msg.value.trim()) L2.push('', f.msg.value.trim());
    L2.push('', `Name: ${f.name.value.trim()}`); if (f.tel.value.trim()) L2.push(`Telefon: ${f.tel.value.trim()}`); if (f.mail.value.trim()) L2.push(`E-Mail: ${f.mail.value.trim()}`);
    location.href = 'mailto:office@fliesensturm.de?subject=' + encodeURIComponent('Anfrage über die Website: ' + f.thema.value) + '&body=' + encodeURIComponent(L2.join('\n'));
  });
  addEventListener('load', () => { measure(); render(); ScrollTrigger.refresh(); });
})();
