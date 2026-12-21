/* Verlegen: Teile (Vielecke) kommen einzeln an und liegen danach fest. Liegende Teile werden in einem Zug gezeichnet */
window.LAY = (g, W, H, P, o) => { const ez = t => 1 - Math.pow(1 - t, 3), tr = (c, a, x = 0, y = 0) => { a.forEach((v, i) => c[i ? 'lineTo' : 'moveTo'](v[0] - x, v[1] - y)); };
  P.forEach((q, i) => { const n = q.a.length; q.x = q.a.reduce((s, v) => s + v[0], 0) / n; q.y = q.a.reduce((s, v) => s + v[1], 0) / n; q.e ||= [...q.a, q.a[0]]; });
  return (t, A, B, T) => { T ||= f => f(); g.drawImage(A, 0, 0, W, H); const fr = [], mv = []; for (const q of P) { const k = (t * 1.02 - q.o * (1 - o.d)) / o.d; k >= 1 ? fr.push(q) : k > 0 && mv.push([q, k]); }
    const j = Math.max(0, Math.min(1, (1 - t) / .16));
    if (fr.length) { g.save(); T(() => { g.beginPath(); for (const q of fr) { tr(g, q.a); g.closePath(); } }); g.clip(); g.drawImage(B, 0, 0, W, H); g.restore();
      g.save(); T(() => { g.beginPath(); for (const q of fr) tr(g, q.e); }); g.lineWidth = o.w * j; g.strokeStyle = o.c; g.globalAlpha = j; g.lineJoin = 'round'; if (j > 0) g.stroke(); g.restore(); }
    for (const [q, k] of mv) { const e = ez(k), [dx, dy, r] = q.m; g.save(); T(() => { g.translate(dx * (1 - e), dy * (1 - e)); g.translate(q.x, q.y); g.rotate(r * (1 - e)); g.translate(-q.x, -q.y); }); g.globalAlpha = Math.min(1, k * 3.2); g.beginPath(); tr(g, q.a); g.closePath();
      g.shadowColor = `rgba(0,0,0,${.5 * (1 - e) + .08})`; g.shadowBlur = 22 * (1 - e) + 3; g.shadowOffsetY = 16 * (1 - e) + 1; g.fillStyle = o.f || '#777'; g.fill(); g.shadowColor = 'transparent'; g.clip();
      o.inv ? o.inv(g, B) : g.drawImage(B, 0, 0, W, H); g.fillStyle = `rgba(255,255,255,${.16 * (1 - e)})`; g.fillRect(q.x - W, q.y - H, 2 * W, 2 * H); g.restore(); g.save(); T(() => { g.translate(dx * (1 - e), dy * (1 - e)); g.translate(q.x, q.y); g.rotate(r * (1 - e)); g.translate(-q.x, -q.y); }); g.globalAlpha = Math.min(1, k * 3.2) * j; g.beginPath(); tr(g, q.e); g.lineWidth = o.w; g.strokeStyle = o.c; g.stroke(); g.restore(); } };
};
/* Meißel: von der Schlagstelle aus springen Steinsplitter ab und legen das nächste Werk frei */
window.FX = (W, H, g) => {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, P = [], c = W > 700 ? W / 16 : W / 7, cx = W * .55, cy = H * .45, D = Math.hypot(W, H) * .62;
  for (let y = -c; y < H + c; y += c) for (let x = -c; x < W + c; x += c) { const j = () => (rnd() - .5) * c * .5, a = [x + j(), y + j()], b = [x + c + j(), y + j()], d = [x + c + j(), y + c + j()], e = [x + j(), y + c + j()];
    for (const q of [[a, b, d], [a, d, e]]) { const mx = (q[0][0] + q[1][0] + q[2][0]) / 3, my = (q[0][1] + q[1][1] + q[2][1]) / 3, r = Math.hypot(mx - cx, my - cy);
      P.push({ a: q, o: Math.min(1, r / D * .9 + rnd() * .08), m: [(mx - cx) * .12 + (rnd() - .5) * c, (my - cy) * .12 - c * .4, (rnd() - .5) * .9] }); } }
  P.sort((a, b) => a.o - b.o); return LAY(g, W, H, P, { d: .14, w: 1, c: 'rgba(235,228,214,.4)', f: '#d8d0c2' });
};
