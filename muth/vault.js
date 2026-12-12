/* Hero: Ein Sterngewölbe wird ausgemalt – Rippen, Kalkanstrich, Begleitstriche, Schlussstein. Fortschritt = Intro + Scroll. */
(() => {
  const cv = document.querySelector('.vault-cv'); if (!cv) return;
  const ctx = cv.getContext('2d'), hud = document.querySelector('.hud-step');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), seg = (p, a, b) => clamp((p - a) / (b - a)), eo = t => 1 - Math.pow(1 - t, 3);
  let W, H, dpr, cx, cy, R, cur = 0, target = 0, auto = 0, last = -1, lastStep = '', tex;
  const N = 8, ang = k => -Math.PI / 2 + k * Math.PI / 4;

  function texture() { // Kalkputz-Struktur, einmal gerechnet
    const s = 256, c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'), d = x.createImageData(s, s);
    let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < s * s; i++) { const v = 236 + rnd() * 16 - 8; d.data[i * 4] = v + 4; d.data[i * 4 + 1] = v; d.data[i * 4 + 2] = v - 10; d.data[i * 4 + 3] = 255; }
    x.putImageData(d, 0, 0); return ctx.createPattern(c, 'repeat');
  }
  function size() {
    const b = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = b.width; H = b.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = W / 2; cy = H / 2; R = Math.min(W, H) * .44; tex = texture(); last = -1;
  }
  const C = k => [cx + R * Math.cos(ang(k) + Math.PI / 8), cy + R * Math.sin(ang(k) + Math.PI / 8)]; // Gewölbeecken
  const S = k => [cx + R * .52 * Math.cos(ang(k)), cy + R * .52 * Math.sin(ang(k))];                     // Sternpunkte
  function ribs() { // Liste aller Rippen in Malreihenfolge: von innen nach außen
    const L = [];
    for (let k = 0; k < N; k++) L.push([[cx, cy], S(k)]);
    for (let k = 0; k < N; k++) { L.push([S(k), C(k)]); L.push([S((k + 1) % N), C(k)]); }
    for (let k = 0; k < N; k++) L.push([S(k), C((k + N - 1) % N)]);
    return L;
  }
  function line(a, b, t) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); ctx.stroke(); }
  function octagon() { ctx.beginPath(); for (let k = 0; k < N; k++) { const p = C(k); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.closePath(); }

  function draw(p) {
    const ribT = seg(p, 0, .3), wash = seg(p, .22, .7), beg = seg(p, .68, .86), boss = seg(p, .84, 1);
    // Raum
    const bg = ctx.createRadialGradient(cx, cy, R * .2, cx, cy, Math.max(W, H) * .75);
    bg.addColorStop(0, '#232B5C'); bg.addColorStop(1, '#0E1330'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    // Gewölbefläche: ungestrichen (Rohputz) …
    octagon(); ctx.fillStyle = 'rgba(150,140,125,.22)'; ctx.fill();
    // … und Kalkanstrich, der rundum eingestrichen wird
    if (wash > 0) {
      ctx.save(); octagon(); ctx.clip();
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R * 1.2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * eo(wash)); ctx.closePath(); ctx.clip();
      ctx.fillStyle = tex; ctx.fillRect(0, 0, W, H);
      const sh = ctx.createRadialGradient(cx, cy, R * .1, cx, cy, R); sh.addColorStop(0, 'rgba(255,250,240,.0)'); sh.addColorStop(1, 'rgba(60,50,40,.28)');
      ctx.fillStyle = sh; ctx.fillRect(0, 0, W, H); ctx.restore();
    }
    // Gewölbekante
    ctx.lineWidth = Math.max(2, R * .012); ctx.strokeStyle = 'rgba(200,150,62,.35)'; octagon(); ctx.stroke();
    // Rippen
    const L = ribs(), n = L.length;
    ctx.lineCap = 'round';
    L.forEach((r, i) => { const t = eo(clamp((ribT * (n + 6) - i) / 6)); if (t <= 0) return;
      ctx.strokeStyle = 'rgba(40,24,10,.35)'; ctx.lineWidth = R * .05; line([r[0][0] + 2, r[0][1] + 3], [r[1][0] + 2, r[1][1] + 3], t);
      ctx.strokeStyle = '#C8963E'; ctx.lineWidth = R * .042; line(r[0], r[1], t);
      ctx.strokeStyle = 'rgba(255,232,170,.55)'; ctx.lineWidth = R * .01; line(r[0], r[1], t); });
    // Begleitstriche: feine rote Linien beidseits der Rippen
    if (beg > 0) {
      ctx.strokeStyle = '#B5482E'; ctx.lineWidth = Math.max(1, R * .0075);
      L.forEach((r, i) => { const t = eo(clamp(beg * 1.4 - i / n * .4)); if (t <= 0) return;
        const dx = r[1][0] - r[0][0], dy = r[1][1] - r[0][1], l = Math.hypot(dx, dy), ox = -dy / l * R * .042, oy = dx / l * R * .042;
        line([r[0][0] + ox, r[0][1] + oy], [r[1][0] + ox, r[1][1] + oy], t); line([r[0][0] - ox, r[0][1] - oy], [r[1][0] - ox, r[1][1] - oy], t); });
      // Strahlenkränze an den Knoten
      for (let k = 0; k < N; k++) { const t = eo(clamp(beg * 1.6 - k / N * .5)); if (t <= 0) continue; const s = S(k);
        ctx.strokeStyle = 'rgba(214,170,80,.9)'; ctx.lineWidth = Math.max(1, R * .008);
        for (let j = 0; j < 12; j++) { const a = j * Math.PI / 6; ctx.beginPath(); ctx.moveTo(s[0] + Math.cos(a) * R * .03, s[1] + Math.sin(a) * R * .03); ctx.lineTo(s[0] + Math.cos(a) * R * (.03 + .05 * t), s[1] + Math.sin(a) * R * (.03 + .05 * t)); ctx.stroke(); }
        ctx.fillStyle = '#C8963E'; ctx.beginPath(); ctx.arc(s[0], s[1], R * .03 * t, 0, 7); ctx.fill(); }
    }
    // Schlussstein
    if (boss > 0) {
      const r = R * .095 * eo(boss);
      ctx.fillStyle = '#1F2F8F'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
      ctx.strokeStyle = '#C8963E'; ctx.lineWidth = R * .014; ctx.stroke();
      ctx.strokeStyle = '#B5482E'; ctx.lineWidth = R * .008; ctx.beginPath(); ctx.arc(cx, cy, r * .62, 0, 7); ctx.stroke();
      ctx.fillStyle = '#E9C77A'; ctx.beginPath(); ctx.arc(cx, cy, r * .28, 0, 7); ctx.fill();
    }
    const step = boss > 0 ? 'Schlussstein' : beg > 0 ? 'Begleitstriche' : wash > 0 ? 'Kalkanstrich' : 'Rippen';
    if (step !== lastStep) { hud.textContent = step; lastStep = step; }
  }
  function loop(now) {
    auto = .42 * eo(clamp((now - t0 - 200) / 3600));
    const goal = Math.max(auto, target); cur += (goal - cur) * .08; if (Math.abs(goal - cur) < .0005) cur = goal;
    if (Math.abs(cur - last) > .0002) { draw(cur); last = cur; }
    requestAnimationFrame(loop);
  }
  let t0 = performance.now();
  size(); addEventListener('resize', () => { size(); draw(cur); });
  if (RM) { draw(1); return; }
  window.VAULT = { set(p) { target = p; } };
  requestAnimationFrame(loop);
})();
