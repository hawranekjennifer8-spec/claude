/* Hero: Im Regen wird ein Dach Reihe für Reihe eingedeckt – Lattung, Ziegel, First, Rinne. Fortschritt = Intro + Scroll. */
(() => {
  const cv = document.querySelector('.roof-cv'); if (!cv) return;
  const ctx = cv.getContext('2d');
  const hudStep = document.querySelector('.hud-step'), hudRow = document.querySelector('.hud-row b');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ROWS = 14;
  let W = 0, H = 0, dpr = 1, G = null, tiles = [], sprites = [], drops = [], splashes = [];
  let cur = 0, target = 0, auto = 0, visible = true, lastStep = '', lastRow = -1;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const eo = t => 1 - Math.pow(1 - t, 3);
  const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(7);

  function geom() {
    const eaveY = H * 0.70, ridgeY = H * 0.17;
    const eL = W * 0.05, eR = W * 0.95, rL = W * 0.25, rR = W * 0.75;
    return { eaveY, ridgeY, eL, eR, rL, rR, rh: (eaveY - ridgeY) / ROWS,
      xl: y => eL + (rL - eL) * (eaveY - y) / (eaveY - ridgeY), xr: y => eR + (rR - eR) * (eaveY - y) / (eaveY - ridgeY) };
  }

  function makeSprites(tw, th) {
    const cols = ['#B8402E', '#C24733', '#AE3A2A', '#C9503A', '#B44530', '#A63727'];
    sprites = cols.map(c => {
      const s = document.createElement('canvas'); s.width = Math.ceil(tw * dpr); s.height = Math.ceil(th * dpr);
      const x = s.getContext('2d'); x.scale(dpr, dpr);
      const r = tw * 0.16;
      x.beginPath(); x.moveTo(0, 0); x.lineTo(tw, 0); x.lineTo(tw, th - r); x.quadraticCurveTo(tw, th, tw - r, th); x.lineTo(r, th); x.quadraticCurveTo(0, th, 0, th - r); x.closePath();
      x.fillStyle = c; x.fill();
      const g = x.createLinearGradient(0, 0, tw, 0); // Pfannen-Welle
      g.addColorStop(0, 'rgba(255,220,200,.20)'); g.addColorStop(.32, 'rgba(255,220,200,.04)'); g.addColorStop(.62, 'rgba(0,0,0,.16)'); g.addColorStop(.8, 'rgba(255,220,200,.10)'); g.addColorStop(1, 'rgba(0,0,0,.22)');
      x.fillStyle = g; x.fill();
      const v = x.createLinearGradient(0, 0, 0, th); v.addColorStop(0, 'rgba(0,0,0,.28)'); v.addColorStop(.35, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.10)');
      x.fillStyle = v; x.fill();
      x.strokeStyle = 'rgba(40,12,8,.35)'; x.lineWidth = 1; x.stroke();
      return s;
    });
  }

  function layout() {
    const r = cv.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.height; if (!W || !H) return;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    G = geom();
    const tw = Math.max(16, G.rh * 1.05), th = G.rh * 1.32;
    makeSprites(tw, th);
    tiles = [];
    for (let row = 0; row < ROWS; row++) {
      const yTop = G.eaveY - (row + 1) * G.rh;
      const xl = G.xl(G.eaveY - row * G.rh), xr = G.xr(G.eaveY - row * G.rh);
      const off = row % 2 ? tw / 2 : 0;
      const n = Math.ceil((xr - xl) / tw) + 2;
      for (let i = -1; i < n; i++) tiles.push({ row, x: xl + i * tw - off, y: yTop, tw, th, s: (rnd() * sprites.length) | 0, k: (i + 1) / n });
    }
    const N = W < 600 ? 110 : 200;
    drops = Array.from({ length: N }, () => newDrop(true));
  }

  function newDrop(any) {
    return { x: rnd() * W * 1.15 - W * 0.1, y: any ? rnd() * H : -20 - rnd() * H * 0.3, v: 7 + rnd() * 6, l: 10 + rnd() * 14, a: .18 + rnd() * .3 };
  }

  function trap(path) {
    path.beginPath(); path.moveTo(G.eL, G.eaveY); path.lineTo(G.rL, G.ridgeY); path.lineTo(G.rR, G.ridgeY); path.lineTo(G.eR, G.eaveY); path.closePath();
  }

  function state(p) {
    const outline = seg(p, 0, .08), rafters = seg(p, .02, .12), battens = seg(p, .08, .2);
    const rows = seg(p, .2, .76) * ROWS, ridge = seg(p, .76, .86), gutter = seg(p, .86, .95), dry = seg(p, .95, 1);
    return { outline, rafters, battens, rows, ridge, gutter, dry };
  }

  function draw(p, dt) {
    if (!G) return;
    const s = state(p);
    // Himmel
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, s.dry > 0 ? mix('#1E2226', '#3B4651', s.dry) : '#1E2226'); sky.addColorStop(1, '#2B3238');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    // Wand
    const wy = G.eaveY + G.rh * .35;
    ctx.fillStyle = '#E6E0D5'; ctx.fillRect(G.eL + W * .03, wy, G.eR - G.eL - W * .06, H - wy);
    ctx.fillStyle = 'rgba(30,34,38,.10)'; ctx.fillRect(G.eL + W * .03, wy, G.eR - G.eL - W * .06, G.rh * .5);
    const ww = W * .1, wh = Math.min(H - wy - 24, G.rh * 2.6);
    [.26, .5, .74].forEach(f => { const x = W * f - ww / 2, y = wy + G.rh * 1.1; if (wh > 10) { ctx.fillStyle = '#2A3037'; ctx.fillRect(x, y, ww, wh); ctx.strokeStyle = '#F4F0E9'; ctx.lineWidth = 3; ctx.strokeRect(x, y, ww, wh); ctx.beginPath(); ctx.moveTo(x + ww / 2, y); ctx.lineTo(x + ww / 2, y + wh); ctx.lineWidth = 2; ctx.stroke(); } });
    // Dachfläche (Unterspannbahn)
    ctx.save(); trap(ctx); ctx.clip();
    ctx.fillStyle = `rgba(52,58,64,${.55 * s.rafters})`; ctx.fillRect(0, 0, W, H);
    // Sparren
    ctx.strokeStyle = '#8C6B49'; ctx.lineWidth = Math.max(3, W * .006);
    const sp = (G.eR - G.eL) / 11;
    for (let i = 0; i <= 11; i++) { const x = G.eL + i * sp, len = (G.eaveY - G.ridgeY) * eo(seg(s.rafters, i / 22, i / 22 + .5)); if (len <= 0) continue; ctx.beginPath(); ctx.moveTo(x, G.eaveY); ctx.lineTo(x, G.eaveY - len); ctx.stroke(); }
    // Latten
    ctx.strokeStyle = '#C99C66'; ctx.lineWidth = Math.max(2.5, G.rh * .16);
    for (let r = 0; r <= ROWS; r++) { const t = eo(seg(s.battens, r / (ROWS * 1.6), r / (ROWS * 1.6) + .4)); if (t <= 0) continue; const y = G.eaveY - r * G.rh + G.rh * .2; ctx.beginPath(); ctx.moveTo(G.eL, y); ctx.lineTo(G.eL + (G.eR - G.eL) * t, y); ctx.stroke(); }
    // Ziegel
    const full = Math.floor(s.rows), part = s.rows - full;
    for (const t of tiles) {
      if (t.row > full) continue;
      let k = 1;
      if (t.row === full) { k = clamp((part - t.k * .7) / .3); if (k <= 0) continue; }
      const e = eo(k);
      ctx.globalAlpha = Math.min(1, e * 1.4);
      ctx.drawImage(sprites[t.s], t.x, t.y - (1 - e) * G.rh * .9, t.tw, t.th);
    }
    ctx.globalAlpha = 1;
    // Nässe-Glanz nach dem Eindecken
    if (s.rows > 0) { const gy = G.eaveY - s.rows * G.rh; const g = ctx.createLinearGradient(0, gy, 0, G.eaveY); g.addColorStop(0, 'rgba(255,255,255,.06)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, gy, W, G.eaveY - gy); }
    ctx.restore();
    // Kontur in Logo-Rot
    if (s.outline > 0) {
      ctx.strokeStyle = '#D5382F'; ctx.lineWidth = Math.max(3, W * .0065); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      const pts = [[G.eL, G.eaveY], [G.rL, G.ridgeY], [G.rR, G.ridgeY], [G.eR, G.eaveY]];
      const lens = [1, 2].map(i => Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); lens.push(Math.hypot(pts[3][0] - pts[2][0], pts[3][1] - pts[2][1]));
      const tot = lens.reduce((a, b) => a + b); let left = tot * eo(s.outline);
      ctx.beginPath(); ctx.moveTo(...pts[0]);
      for (let i = 1; i < 4 && left > 0; i++) { const f = Math.min(1, left / lens[i - 1]); ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); left -= lens[i - 1]; }
      ctx.stroke();
    }
    // First und Grate
    if (s.ridge > 0) {
      const n = Math.round((G.rR - G.rL) / (G.rh * .9)), cw = (G.rR - G.rL) / n;
      for (let i = 0; i < n; i++) { const k = eo(clamp((s.ridge - i / n * .7) / .3)); if (k <= 0) continue; ctx.globalAlpha = k; ctx.fillStyle = i % 2 ? '#9E3526' : '#A83A2A'; ctx.beginPath(); ctx.ellipse(G.rL + cw * (i + .5), G.ridgeY + 1 - (1 - k) * 12, cw * .56, G.rh * .42, 0, Math.PI, 0); ctx.fill(); }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#9E3526'; ctx.lineWidth = G.rh * .5 * eo(s.ridge); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(G.eL, G.eaveY); ctx.lineTo(G.rL, G.ridgeY); ctx.moveTo(G.eR, G.eaveY); ctx.lineTo(G.rR, G.ridgeY); ctx.stroke();
    }
    // Rinne + Fallrohr
    if (s.gutter > 0) {
      const gx = G.eL + (G.eR - G.eL) * eo(s.gutter), gy = G.eaveY + G.rh * .1, gh = G.rh * .5;
      const zg = ctx.createLinearGradient(0, gy, 0, gy + gh); zg.addColorStop(0, '#E3E8EB'); zg.addColorStop(.45, '#A9B2B8'); zg.addColorStop(1, '#6E777D');
      ctx.fillStyle = zg; ctx.beginPath(); ctx.moveTo(G.eL - 6, gy); ctx.lineTo(gx, gy); ctx.lineTo(gx, gy + gh * .4); ctx.quadraticCurveTo(gx, gy + gh, gx - gh, gy + gh); ctx.lineTo(G.eL - 6 + gh, gy + gh); ctx.quadraticCurveTo(G.eL - 6, gy + gh, G.eL - 6, gy + gh * .4); ctx.fill();
      if (s.gutter > .85) { const k = eo(seg(s.gutter, .85, 1)), px = G.eR - W * .045, pw = Math.max(8, W * .014); ctx.fillStyle = zg; ctx.fillRect(px, gy + gh * .6, pw, (H - gy) * k); }
    }
    // Regen
    const rain = RM ? 0 : 1 - s.dry * .85;
    const coverTop = G.eaveY - s.rows * G.rh;
    ctx.lineCap = 'round';
    for (const d of drops) {
      d.y += d.v * dt; d.x += d.v * .12 * dt;
      const onRoof = d.y >= Math.max(coverTop, G.ridgeY) && d.y <= G.eaveY && d.x >= G.xl(d.y) && d.x <= G.xr(d.y) && s.rows > 0.2;
      if (onRoof || d.y > H + 20 || (s.gutter > .5 && d.y > G.eaveY && d.y < G.eaveY + G.rh * .6 && d.x > G.eL && d.x < G.eR)) {
        if (onRoof && splashes.length < 160 && !RM) for (let i = 0; i < 2; i++) splashes.push({ x: d.x, y: d.y, vx: (rnd() - .5) * 2.4, vy: -1 - rnd() * 1.8, life: 1 });
        Object.assign(d, newDrop(false));
        continue;
      }
      ctx.strokeStyle = `rgba(206,214,222,${d.a * rain})`; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.l * .12, d.y - d.l); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(220,228,234,.55)';
    for (let i = splashes.length - 1; i >= 0; i--) { const q = splashes[i]; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += .25 * dt; q.life -= .05 * dt; if (q.life <= 0) { splashes.splice(i, 1); continue; } ctx.globalAlpha = q.life * rain; ctx.fillRect(q.x, q.y, 1.8, 1.8); }
    ctx.globalAlpha = 1;
    // HUD
    const step = s.dry > .5 ? 'Dicht' : s.gutter > 0 ? 'Rinne' : s.ridge > 0 ? 'First' : s.rows > 0 ? 'Eindeckung' : 'Lattung';
    if (step !== lastStep) { hudStep.textContent = step; lastStep = step; }
    const rw = Math.min(ROWS, Math.ceil(s.rows));
    if (rw !== lastRow) { hudRow.textContent = String(rw).padStart(2, '0'); lastRow = rw; }
  }

  function mix(a, b, t) { const pa = a.match(/\w\w/g).map(h => parseInt(h, 16)), pb = b.match(/\w\w/g).map(h => parseInt(h, 16)); return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join(''); }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(3, (now - last) / 16.67); last = now;
    const goal = Math.max(auto, target);
    cur += (goal - cur) * Math.min(1, .09 * dt);
    if (visible) draw(cur, dt);
    requestAnimationFrame(loop);
  }

  layout();
  addEventListener('resize', () => { const w = W; layout(); if (w !== W) lastRow = -1; });
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(cv);

  if (RM) { target = 1; cur = 1; draw(1, 0); return; }
  window.ROOF = { set(p) { target = p; } };
  // Intro: Dachstuhl, Lattung und die ersten Reihen laufen von selbst
  const t0 = performance.now();
  (function intro(n) { auto = .36 * eo(clamp((n - t0 - 300) / 3200)); if (auto < .36) requestAnimationFrame(intro); })(t0);
  requestAnimationFrame(loop);
})();
