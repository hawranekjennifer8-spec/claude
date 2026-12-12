/* Hero: echtes Foto im dunklen Raum – Schalter, Leuchtstoffröhre flackert, Licht breitet sich von der Decke aus */
(() => {
  const cv = document.querySelector('.room-cv'); if (!cv) return;
  const hero = document.querySelector('.hero'), st = document.querySelector('.hud-st'), yr = document.querySelector('.yr');
  const ctx = cv.getContext('2d'), L = document.createElement('canvas'), lx = L.getContext('2d');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, NOW = new Date().getFullYear();
  const dark = new Image(), lit = new Image(); let ready = 0, W = 0, H = 0, p = 0, shown = -1, target = 0;
  const SW = .12; // hier klickt der Schalter
  const FL = [[0, .06, 0], [.06, .12, .85], [.12, .22, .05], [.22, .26, .6], [.26, .4, .1], [.4, .44, 1], [.44, .52, .25], [.52, 1.01, 1]];
  const flick = q => { if (q < SW) return 0; const t = Math.min(1, (q - SW) / .2); for (const [a, b, v] of FL) if (t >= a && t < b) return v; return 1; };
  const ease = t => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

  function size() {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = L.width = Math.round(r.width * d); H = cv.height = L.height = Math.round(r.height * d); shown = -1; draw();
  }
  function draw() {
    if (ready < 2 || !W) return;
    if (Math.abs(shown - p) < .0005) return; shown = p;
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    const a = flick(p);
    if (p >= .97 && a === 1) { ctx.drawImage(lit, 0, 0, W, H); }
    else {
      ctx.drawImage(dark, 0, 0, W, H);
      if (a > 0) {
        const diag = Math.hypot(W, H), R = diag * (.42 + 1.1 * ease((p - SW) / .62)), cx = W * .5, cy = -H * .12;
        lx.globalCompositeOperation = 'source-over'; lx.clearRect(0, 0, W, H); lx.drawImage(lit, 0, 0, W, H);
        lx.globalCompositeOperation = 'destination-in';
        const g = lx.createRadialGradient(cx, cy, R * .5, cx, cy, R); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)');
        lx.fillStyle = g; lx.fillRect(0, 0, W, H);
        ctx.globalAlpha = a; ctx.drawImage(L, 0, 0);
        // Lichtschein der Röhre an der Decke
        ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = a * (1 - ease((p - .5) / .45)) * .55;
        const b = ctx.createRadialGradient(cx, 0, 0, cx, 0, W * .55); b.addColorStop(0, 'rgba(255,236,200,.9)'); b.addColorStop(1, 'rgba(255,236,200,0)');
        ctx.fillStyle = b; ctx.fillRect(0, 0, W, H);
      }
    }
    const on = p >= SW; hero.classList.toggle('on', on); st.textContent = on ? 'Licht an' : 'Licht aus';
    yr.textContent = Math.round(1905 + (NOW - 1905) * ease((p - .3) / .65));
  }
  function loop() { const d = target - p; if (Math.abs(d) > .0006) { p += d * .14; draw(); requestAnimationFrame(loop); } else { p = target; draw(); running = false; } }
  let running = false;
  const go = () => { if (!running) { running = true; requestAnimationFrame(loop); } };
  let intro = 0;
  window.LIGHT = { set(v) { target = Math.max(intro, Math.min(1, v)); go(); } };
  const start = () => {
    if (++ready < 2) return; size();
    if (RM) { p = target = 1; shown = -1; draw(); return; }
    // Intro: kurz dunkel, dann Schalter und Licht bis 55 %
    const o = { v: 0 }; setTimeout(() => {
      const t0 = performance.now(), dur = 2600;
      const step = now => { const k = Math.min(1, (now - t0) / dur); intro = .58 * k; if (target < intro) { target = intro; go(); } if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, 700);
  };
  dark.onload = lit.onload = start;
  dark.src = 'img/hero-licht-aus.webp'; lit.src = 'img/hero-licht.webp';
  addEventListener('resize', () => { clearTimeout(size.t); size.t = setTimeout(size, 120); });
})();
