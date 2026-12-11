/* Verlegeplan: Fliesen werden Stück für Stück verlegt, danach verfugt */
window.Tiles = (() => {
  const W = 360, H = 240; // Fläche in cm
  const rnd = (a, b) => a + Math.random() * (b - a);

  function tex(kind) {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
    const speck = (n, cols, s0, s1) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.globalAlpha = rnd(.2, .7); const s = rnd(s0, s1); g.fillRect(rnd(0, 512), rnd(0, 512), s, s); } g.globalAlpha = 1; };
    const cloud = (n, cols, r0, r1, a) => { for (let i = 0; i < n; i++) { const x = rnd(0, 512), y = rnd(0, 512), r = rnd(r0, r1), gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, cols[i % cols.length]); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } g.globalAlpha = 1; };
    const veins = (n, col, w) => { g.strokeStyle = col; for (let i = 0; i < n; i++) { g.globalAlpha = rnd(.25, .75); g.lineWidth = rnd(.4, w); g.beginPath(); let x = rnd(-50, 512), y = rnd(0, 512); g.moveTo(x, y); for (let k = 0; k < 12; k++) { x += rnd(20, 60); y += rnd(-30, 30); g.lineTo(x, y); } g.stroke(); } g.globalAlpha = 1; };
    if (kind === 'cotto') { g.fillStyle = '#b9643f'; g.fillRect(0, 0, 512, 512); cloud(70, ['#d0814f', '#9c4a2c', '#c9764a', '#e0a070'], 30, 120, .35); speck(900, ['#7d3a22', '#e6b088'], .6, 2); }
    if (kind === 'nero') { g.fillStyle = '#121214'; g.fillRect(0, 0, 512, 512); speck(2600, ['#2a2a2e', '#3a3a40', '#0a0a0b', '#55555c'], .5, 1.8); }
    if (kind === 'crema') { g.fillStyle = '#e8dcc3'; g.fillRect(0, 0, 512, 512); cloud(40, ['#f3ead8', '#d9c9a7'], 40, 140, .5); veins(10, '#c8b48e', 1.4); }
    if (kind === 'verde') { g.fillStyle = '#16261f'; g.fillRect(0, 0, 512, 512); cloud(60, ['#24382d', '#0c1712', '#2f4a3b'], 30, 110, .5); veins(28, '#c9d6cc', 1.6); veins(30, '#5d7d6a', 2.2); }
    if (kind === 'rose') { g.fillStyle = '#b35f58'; g.fillRect(0, 0, 512, 512); cloud(80, ['#c77369', '#9a4a46', '#d08a7e'], 20, 90, .4); speck(1200, ['#83403c', '#e4a99c'], .5, 1.6); }
    return c;
  }

  // Muster: liefert Polygone in cm
  const rect = (x, y, w, h, m) => ({ pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], m, cx: x + w / 2, cy: y + h / 2 });
  const P = {
    cotto() { const s = 40, j = 1, o = [], c = Math.SQRT1_2, h = (s - j) / 2;
      for (let u = -12; u <= 12; u++) for (let v = -12; v <= 12; v++) { const cx = W / 2 + (u - v) * s * c, cy = H / 2 + (u + v) * s * c;
        if (cx < -s || cx > W + s || cy < -s || cy > H + s) continue;
        const pts = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => [cx + (a - b) * c, cy + (a + b) * c]); o.push({ pts, m: 'cotto', cx, cy }); }
      return { tiles: o, grout: '#cfc3ad', joint: '1 cm', fmt: '40 × 40 cm, diagonal' }; },
    nero() { const h = 19.7, j = .4, L = 54.7, I = 12, o = []; let r = 0;
      for (let y = 0; y < H; y += h + j, r++) { let x = -(r % 2 ? (L + I) / 2 : 0) - 10;
        while (x < W) { o.push(rect(x, y, L, h, 'nero')); x += L + j; o.push(rect(x, y + 3.5, I, h - 7, 'crema')); x += I + j; } }
      return { tiles: o.filter(t => t.cx > -5 && t.cx < W + 5), grout: '#2b2b2e', joint: '3 mm', fmt: '19,7 × 54,7 cm' }; },
    verde() { const w = 60, h = 30, j = .5, o = []; let r = 0; for (let y = 0; y < H; y += h, r++) for (let x = r % 2 ? -30 : 0; x < W; x += w) o.push(rect(x + j / 2, y + j / 2, w - j, h - j, 'verde')); return { tiles: o, grout: '#8f9a92', joint: '2 mm', fmt: '30 × 60 cm' }; },
    mosaik() { const o = [], cx = W / 2, cy = H / 2, R = 110, j = .8;
      o.push({ circle: [cx, cy, 14 - j], m: 'rose', cx, cy });
      for (let r = 14; r < R; r += 12) { const n = Math.max(8, Math.round(2 * Math.PI * (r + 6) / 11));
        for (let k = 0; k < n; k++) { const a0 = k / n * Math.PI * 2 + j / (r + 6) / 2, a1 = (k + 1) / n * Math.PI * 2 - j / (r + 6) / 2, r0 = r + j / 2, r1 = r + 12 - j / 2;
          const pts = []; for (let i = 0; i <= 4; i++) { const a = a0 + (a1 - a0) * i / 4; pts.push([cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]); }
          for (let i = 4; i >= 0; i--) { const a = a0 + (a1 - a0) * i / 4; pts.push([cx + Math.cos(a) * r0, cy + Math.sin(a) * r0]); }
          o.push({ pts, m: 'rose', cx: cx + Math.cos((a0 + a1) / 2) * (r + 6), cy: cy + Math.sin((a0 + a1) / 2) * (r + 6), ring: r }); } }
      const s = 30; for (let y = 0; y < H; y += s) for (let x = 0; x < W; x += s) { const d = [[x, y], [x + s, y], [x, y + s], [x + s, y + s]].map(([a, b]) => Math.hypot(a - cx, b - cy)); if (Math.max(...d) > R + 1.5) { const t = rect(x + .5, y + .5, s - 1, s - 1, 'rose'); if (Math.min(...d) <= R + 1.5) t.cut = [cx, cy, R + 1]; o.push(t); } }
      return { tiles: o, grout: '#d8cfc4', joint: '2 mm', fmt: 'Radial, Mosaik', radial: true }; }
  };

  function create(cv, onCount) {
    const g = cv.getContext('2d'), T = {}; ['cotto', 'nero', 'crema', 'verde', 'rose'].forEach(k => T[k] = tex(k));
    const screed = (() => { const c = document.createElement('canvas'); c.width = 720; c.height = 480; const s = c.getContext('2d');
      s.fillStyle = '#8b8780'; s.fillRect(0, 0, 720, 480); for (let i = 0; i < 4000; i++) { s.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.08)'; s.fillRect(rnd(0, 720), rnd(0, 480), 1.5, 1.5); }
      s.strokeStyle = 'rgba(40,36,30,.25)'; s.lineWidth = 1.2; for (let y = -500; y < 500; y += 7) { s.beginPath(); for (let x = 0; x <= 720; x += 24) s.lineTo(x, y + x * .6 + Math.sin(x / 40) * 2 + 120); s.stroke(); } return c; })();
    let plan, tiles = [], t0 = 0, raf = 0, sweep = -1, done = false, k = 1, ox = 0, oy = 0, placed = 0;
    const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = r.width * d; cv.height = r.height * d; k = Math.min(cv.width / W, cv.height / H); ox = (cv.width - W * k) / 2; oy = (cv.height - H * k) / 2; draw(); };
    function path(t) { g.beginPath(); if (t.circle) { g.arc(ox + t.circle[0] * k, oy + t.circle[1] * k, t.circle[2] * k, 0, 7); return; } t.pts.forEach(([x, y], i) => i ? g.lineTo(ox + x * k, oy + y * k) : g.moveTo(ox + x * k, oy + y * k)); g.closePath(); }
    function tile(t, p) {
      const e = 1 - Math.pow(1 - p, 3), s = 1 + (1 - e) * .35, cx = ox + t.cx * k, cy = oy + t.cy * k;
      g.save(); g.globalAlpha = Math.min(1, p * 2.2);
      g.translate(cx, cy); g.scale(s, s); g.translate(-cx, -cy - (1 - e) * 18 * (k / 3));
      if (p < 1) { g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 18 * (1 - e) + 3; g.shadowOffsetY = 10 * (1 - e) + 1; path(t); g.fillStyle = '#000'; g.fill(); g.restore(); }
      if (t.cut) { g.beginPath(); g.rect(0, 0, cv.width, cv.height); g.moveTo(ox + (t.cut[0] + t.cut[2]) * k, oy + t.cut[1] * k); g.arc(ox + t.cut[0] * k, oy + t.cut[1] * k, t.cut[2] * k, 0, Math.PI * 2, true); g.clip('evenodd'); }
      path(t); g.save(); g.clip(); g.drawImage(T[t.m], t.tx, t.ty, 256, 256, ox + (t.cx - 40) * k, oy + (t.cy - 40) * k, 80 * k, 80 * k);
      const gr = g.createLinearGradient(cx - 20 * k, cy - 20 * k, cx + 20 * k, cy + 20 * k); gr.addColorStop(0, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(0,0,0,.14)'); g.fillStyle = gr; g.fill(); g.restore();
      g.lineWidth = Math.max(.6, k * .18); g.strokeStyle = 'rgba(255,255,255,.07)'; g.stroke();
      g.restore();
    }
    function draw(now = performance.now()) {
      if (!plan) return; g.clearRect(0, 0, cv.width, cv.height);
      g.save(); g.beginPath(); g.rect(ox, oy, W * k, H * k); g.clip(); g.drawImage(screed, ox, oy, W * k, H * k);
      if (sweep > 0) { g.save(); g.beginPath(); g.rect(ox, oy, Math.min(W, sweep) * k, H * k); g.clip(); g.fillStyle = plan.grout; g.fillRect(ox, oy, W * k, H * k); g.restore(); }
      let n = 0, active = false; tiles.forEach(t => { const p = (now - t0 - t.at) / 420; if (p <= 0) { active = true; return; } if (p < 1) active = true; else n++; tile(t, Math.min(1, p)); });
      if (n !== placed) { placed = n; onCount && onCount(n, tiles.length, 'lay'); }
      if (!active && sweep < 0 && !done) { sweep = 0; onCount && onCount(n, tiles.length, 'grout'); }
      if (sweep >= 0 && sweep <= W + 30) { const x = ox + sweep * k, gr = g.createLinearGradient(x - 30 * k, 0, x, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,.22)'); g.fillStyle = gr; g.fillRect(x - 30 * k, oy, 30 * k, H * k); sweep += 3.4; active = true;
        if (sweep > W + 30) { done = true; onCount && onCount(n, tiles.length, 'done'); } }
      g.restore(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; g.strokeRect(ox, oy, W * k, H * k);
      raf = active ? requestAnimationFrame(draw) : 0;
    }
    function set(m) { plan = P[m](); const tt = plan.tiles;
      if (plan.radial) tt.sort((a, b) => ((a.ring ?? (a.circle ? 0 : 999)) - (b.ring ?? (b.circle ? 0 : 999))) || (Math.atan2(a.cy - H / 2, a.cx - W / 2) - Math.atan2(b.cy - H / 2, b.cx - W / 2)));
      else tt.sort((a, b) => (Math.round(a.cy) - Math.round(b.cy)) || (a.cx - b.cx));
      const span = Math.min(4200, tt.length * 55); tiles = tt.map((t, i) => Object.assign(t, { at: i / tt.length * span, tx: rnd(0, 256), ty: rnd(0, 256) })); return plan; }
    function play() { cancelAnimationFrame(raf); t0 = performance.now(); sweep = -1; done = false; placed = -1; raf = requestAnimationFrame(draw); }
    function finish() { t0 = -1e9; sweep = W + 31; done = true; draw(); }
    addEventListener('resize', size); size();
    return { set, play, finish, size, info: () => plan };
  }
  return { create };
})();
