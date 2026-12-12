/* Hero: Das echte Sterngewölbe (Foto Muth) wird Pinselstrich für Pinselstrich vom Rohputz zur fertigen Ausmalung. */
(() => {
  const cv = document.querySelector('.vault-cv'); if (!cv) return;
  const ctx = cv.getContext('2d'), bar = document.querySelector('.hud-bar i'), pct = document.querySelector('.hud-pct');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const raw = new Image(), col = new Image(); raw.src = 'img/hero-gewoelbe-roh.webp'; col.src = 'img/hero-gewoelbe.webp';
  const mask = document.createElement('canvas'), mx = mask.getContext('2d');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), eo = t => 1 - Math.pow(1 - t, 3);
  let W, H, dpr, cur = 0, target = 0, auto = 0, last = -1, strokes = [], total = 0, t0;
  let s = 5; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const C = [0.49, 0.47];

  // Malplan in Bildkoordinaten (0..1): Schlussstein, acht Rippen von innen nach außen, dann die Kappen in Bahnen
  function plan() { // Bahn für Bahn von oben nach unten, wie mit der Malerbürste an der Decke
    const P = [];
    for (let row = 0; row < 9; row++) { const y = .05 + row * .113, pts = [], dir = row % 2 ? -1 : 1;
      for (let i = 0; i <= 14; i++) { const x = dir > 0 ? -.04 + i * .077 : 1.04 - i * .077; pts.push([x, y + Math.sin(i * .8 + row * 1.7) * .02 + (rnd() - .5) * .006]); }
      P.push({ w: .19, pts }); }
    return P;
  }
  function prep() {
    strokes = plan().map(st => { const pts = st.pts.map(([x, y]) => [x * W, y * H]); let len = 0; const seg = [];
      for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); len += l; }
      const bristles = Array.from({ length: 26 }, (_, i) => { const o = (i / 25 - .5) + (rnd() - .5) * .03, edge = Math.abs(o) > .4; return { o, a: edge ? .35 + rnd() * .4 : 1, w: edge ? .5 + rnd() * .6 : 1.4, s: rnd() * (edge ? .1 : .03), e: 1 - rnd() * (edge ? .1 : .02) }; });
      return { pts, seg, len, w: st.w * Math.min(W, H), bristles }; });
    total = strokes.reduce((a, b) => a + b.len, 0);
  }
  function size() {
    const b = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = b.width; H = b.height;
    cv.width = mask.width = Math.round(W * dpr); cv.height = mask.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); mx.setTransform(dpr, 0, 0, dpr, 0, 0); s = 5; prep(); last = -1;
  }
  function pointAt(st, d) { let acc = 0; for (let i = 0; i < st.seg.length; i++) { if (acc + st.seg[i] >= d) { const t = (d - acc) / st.seg[i], a = st.pts[i], b = st.pts[i + 1]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, b[0] - a[0], b[1] - a[1]]; } acc += st.seg[i]; } const n = st.pts.length - 1; return [st.pts[n][0], st.pts[n][1], st.pts[n][0] - st.pts[n - 1][0], st.pts[n][1] - st.pts[n - 1][1]]; }
  function paintStroke(st, frac) { // Borsten: viele dünne, leicht versetzte Linien
    for (const b of st.bristles) {
      const f0 = b.s, f1 = Math.min(frac, b.e); if (f1 <= f0) continue;
      mx.globalAlpha = b.a; mx.lineWidth = st.w / 26 * 2 * b.w; mx.beginPath();
      const steps = Math.max(2, Math.ceil(st.len * (f1 - f0) / 12));
      for (let i = 0; i <= steps; i++) { const p = pointAt(st, st.len * (f0 + (f1 - f0) * i / steps)), l = Math.hypot(p[2], p[3]) || 1, ox = -p[3] / l * b.o * st.w, oy = p[2] / l * b.o * st.w; i ? mx.lineTo(p[0] + ox, p[1] + oy) : mx.moveTo(p[0] + ox, p[1] + oy); }
      mx.stroke();
    }
    mx.globalAlpha = 1; return pointAt(st, st.len * frac);
  }
  function draw(p) {
    if (!W || !raw.complete || !col.complete) return;
    ctx.drawImage(raw, 0, 0, W, H);
    mx.globalCompositeOperation = 'source-over'; mx.clearRect(0, 0, W, H); mx.strokeStyle = '#000'; mx.lineCap = 'round'; mx.lineJoin = 'round';
    let left = total * clamp(p / .96), tip = null;
    if (p >= .97) { mx.fillStyle = '#000'; mx.fillRect(0, 0, W, H); }
    else for (const st of strokes) { if (left <= 0) break; const f = Math.min(1, left / st.len); const e = paintStroke(st, f); if (f < 1) tip = [e, st.w]; left -= st.len; }
    mx.globalCompositeOperation = 'source-in'; mx.drawImage(col, 0, 0, W, H);
    ctx.drawImage(mask, 0, 0, W, H);
    const v = Math.round(clamp(p / .97) * 100); bar.style.transform = `scaleX(${v / 100})`; pct.textContent = v + ' %';
  }
  function loop(now) {
    if (!t0) t0 = now; auto = .3 * eo(clamp((now - t0 - 400) / 4200));
    const goal = Math.max(auto, target); cur += (goal - cur) * .07; if (Math.abs(goal - cur) < .0004) cur = goal;
    if (Math.abs(cur - last) > .0003) { draw(cur); last = cur; }
    requestAnimationFrame(loop);
  }
  let ready = 0; const go = () => { if (++ready < 2) return; size(); if (RM) { draw(1); return; } requestAnimationFrame(loop); };
  [raw, col].forEach(i => i.complete ? go() : i.addEventListener('load', go));
  addEventListener('resize', () => { if (ready >= 2) { size(); draw(cur); } });
  window.VAULT = { set(p) { target = p; } };
})();
