/* Hero: ein echtes Foto ruht im Rahmen, beim Scrollen zeichnet FX() den Übergang zum nächsten */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = s => document.querySelector(s);
  const st = $('.stage'), base = $('.stage-img'), cv = $('.stage canvas'), g = cv.getContext('2d');
  const items = JSON.parse($('#hero-data').textContent), N = items.length;
  const MB = innerWidth < 700; document.querySelectorAll('.stage source').forEach(s => s.remove());
  items.forEach(it => { if (MB) it.s = it.m; it.im = new Image(); it.im.src = it.s; }); base.src = items[0].s;
  // Foto füllt die volle Breite: einmal passend zuschneiden, danach nur noch zeichnen
  const cov = it => { if (it.cv) return it.cv; const c = document.createElement('canvas'), q = it.im, r = Math.max(W / q.naturalWidth, H / q.naturalHeight), w = q.naturalWidth * r, h = q.naturalHeight * r, y = MB ? .5 : it.y, x0 = (W - w) / 2, y0 = (H - h) * y; c.width = W * D; c.height = H * D; const k = c.getContext('2d'); k.scale(D, D); k.imageSmoothingQuality = 'high'; k.drawImage(q, x0, y0, w, h); if (it.c) { const z = MB ? it.c[1] : it.c[0]; c.fp = [x0 + z[0] * w, y0 + z[1] * h]; } return it.cv = c; };
  let W = 0, H = 0, D = 1, fx = null, p = 0, target = 0, raf = 0, ST = null, cur = -1, bk = -1;
  const pad = n => String(n).padStart(2, '0'), cnt = $('.cv-count'), pb = $('.cv-prev'), nb = $('.cv-next'), hint = $('.hint'), ct = $('.cap-t'), cb = $('.cap-b');
  if (matchMedia('(pointer: coarse)').matches) { document.documentElement.classList.add('touch'); $('.hint-t').textContent = 'Wischen oder scrollen'; }
  const size = () => { W = st.clientWidth; H = st.clientHeight; D = Math.min(2, devicePixelRatio || 1, Math.sqrt(3.4e6 / (W * H))); items.forEach(i => i.cv = null); cv.width = W * D; cv.height = H * D; g.setTransform(D, 0, 0, D, 0, 0); fx = window.FX(W, H, g); };
  const render = () => {
    const pos = p * (N - 1), k = Math.min(N - 2, Math.floor(pos)), t = Math.min(1, Math.max(0, (pos - k - .12) / .76));
    const rest = t <= 0 ? k : t >= 1 ? k + 1 : -1;
    if (rest >= 0) { if (bk !== rest) { base.src = items[rest].s; base.alt = items[rest].a; base.style.objectPosition = MB ? '50% 50%' : '50% ' + items[rest].y * 100 + '%'; bk = rest; } cv.style.opacity = 0; }
    else { const A = items[k].im, B = items[k + 1].im; if (A.complete && B.complete && B.naturalWidth) { g.clearRect(0, 0, W, H); g.save(); fx(t, cov(items[k]), cov(items[k + 1])); g.restore(); cv.style.opacity = 1; } }
    const c = Math.round(pos); if (c !== cur) { cur = c; ct.textContent = items[c].t; cb.textContent = items[c].b; cnt.textContent = pad(c + 1) + ' / ' + pad(N); pb.disabled = !c; nb.disabled = c === N - 1; }
  };
  const loop = () => { const d = target - p; if (Math.abs(d) > .0006) { p += d * .12; render(); raf = requestAnimationFrame(loop); } else { p = target; render(); raf = 0; } };
  const set = v => { target = Math.max(0, Math.min(1, v)); if (!raf) raf = requestAnimationFrame(loop); };
  const goTo = i => { i = Math.max(0, Math.min(N - 1, i)); hint.classList.add('off'); if (RM || !ST) { p = target = i / (N - 1); render(); return; }
    const y = ST.start + i / (N - 1) / 1.06 * (ST.end - ST.start) + (i ? 2 : 0); window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.5 }) : scrollTo(0, y); };
  pb.onclick = () => goTo(cur - 1); nb.onclick = () => goTo(cur + 1);
  const open = () => LB.open(items.map(i => ({ src: i.f, alt: i.a, cap: i.b })), cur);
  st.onclick = open; st.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
  let x0 = 0, y0 = 0; st.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  st.addEventListener('touchend', e => { const x = e.changedTouches[0].clientX - x0, y = e.changedTouches[0].clientY - y0; if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) { e.preventDefault(); goTo(cur + (x < 0 ? 1 : -1)); } });
  size(); render(); new ResizeObserver(() => { size(); render(); }).observe(st);
  if (!RM) ST = ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: () => '+=' + innerHeight * (N - 1) * 1.05, pin: '.hero-pin', anticipatePin: 1, onUpdate: s => { set(s.progress * 1.06); if (s.progress > .05) hint.classList.add('off'); } });
  window.__hero = { goTo, get p() { return p; } };
})();
