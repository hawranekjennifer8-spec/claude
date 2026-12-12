/* Hero: Der echte Gartenplan erscheint als Bleistiftskizze, dann wächst die Farbe vom Haus aus in den Garten. */
(() => {
  const cv = document.querySelector('.plan-cv'); if (!cv) return;
  const ctx = cv.getContext('2d');
  const hud = document.querySelectorAll('.hud b');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sk = new Image(), co = new Image();
  sk.src = 'img/plan-skizze.webp'; co.src = 'img/plan-farbe.webp';
  const mask = document.createElement('canvas'), mx = mask.getContext('2d');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const eo = t => 1 - Math.pow(1 - t, 3);
  let W = 0, H = 0, dpr = 1, draw = 0, grow = 0, target = 0, auto = 0, last = '', seeds = [];
  const HOUSE = [0.555, 0.33];

  // Pflanzpunkte: Raster mit Zufall, Startzeit nach Abstand zum Haus
  (() => { let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    seeds.push({ x: HOUSE[0], y: HOUSE[1], t: 0, r: .2 });
    for (let gy = 0; gy < 7; gy++) for (let gx = 0; gx < 13; gx++) {
      const x = (gx + .5 + (r() - .5) * .8) / 13, y = (gy + .5 + (r() - .5) * .8) / 7;
      const d = Math.hypot((x - HOUSE[0]) * 2, y - HOUSE[1]);
      seeds.push({ x, y, t: .04 + .62 * clamp(d / 1.25) + r() * .06, r: .075 + r() * .05 });
    }
  })();

  function size() {
    const b = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = b.width; H = b.height;
    cv.width = mask.width = Math.round(W * dpr); cv.height = mask.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); mx.setTransform(dpr, 0, 0, dpr, 0, 0); last = '';
  }
  // Bildausschnitt: füllend; auf schmalen Bildschirmen wandert die Kamera mit dem Wachstum von links nach rechts
  function view(p) {
    const iw = co.naturalWidth, ih = co.naturalHeight, s = Math.max(W / iw, H / ih);
    const vw = W / s, vh = H / s, pan = clamp((p - .1) / .8);
    return { s, sx: (iw - vw) * (iw - vw > 1 ? pan : .5), sy: (ih - vh) / 2, vw, vh, iw, ih };
  }
  function render() {
    if (!co.complete || !sk.complete || !W) return;
    const key = draw.toFixed(3) + '|' + grow.toFixed(4) + '|' + W;
    if (key === last) return; last = key;
    const v = view(grow);
    ctx.clearRect(0, 0, W, H);
    // Skizze zeichnet sich von links nach rechts
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * eo(draw), H); ctx.clip();
    ctx.drawImage(sk, v.sx, v.sy, v.vw, v.vh, 0, 0, W, H); ctx.restore();
    if (draw < 1) { ctx.fillStyle = 'rgba(86,90,26,.55)'; ctx.fillRect(W * eo(draw) - 1, 0, 2, H); }
    // Farbe wächst
    if (grow > 0) {
      mx.globalCompositeOperation = 'source-over'; mx.clearRect(0, 0, W, H);
      for (const p of seeds) {
        const k = eo(clamp((grow - p.t) / .3)); if (k <= 0) continue;
        const x = (p.x * v.iw - v.sx) * v.s, y = (p.y * v.ih - v.sy) * v.s, R = p.r * v.iw * v.s * k * (1 + .5 * k);
        if (x < -R || x > W + R) continue;
        const g = mx.createRadialGradient(x, y, R * .55, x, y, R);
        g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        mx.fillStyle = g; mx.beginPath(); mx.arc(x, y, R, 0, 7); mx.fill();
      }
      if (grow >= .99) { mx.fillStyle = '#000'; mx.fillRect(0, 0, W, H); }
      mx.globalCompositeOperation = 'source-in';
      mx.drawImage(co, v.sx, v.sy, v.vw, v.vh, 0, 0, W, H);
      ctx.drawImage(mask, 0, 0, W, H);
    }
    hud[0].textContent = Math.round(eo(draw) * 100);
    hud[1].textContent = Math.round(clamp(grow / .99) * 100);
  }
  let t0 = 0;
  function loop(now) {
    if (!t0) t0 = now;
    draw = clamp((now - t0 - 250) / 1500);
    auto = .3 * eo(clamp((now - t0 - 1500) / 2600));
    const goal = Math.max(auto, target);
    grow += (goal - grow) * .08;
    if (Math.abs(goal - grow) < .0005) grow = goal;
    render(); requestAnimationFrame(loop);
  }
  size(); addEventListener('resize', size);
  let ready = 0; const go = () => { if (++ready < 2) return; if (RM) { draw = 1; grow = 1; render(); } else requestAnimationFrame(loop); };
  [sk, co].forEach(i => i.complete ? go() : i.addEventListener('load', go));
  window.PLAN = { set(p) { target = p; } };
})();
