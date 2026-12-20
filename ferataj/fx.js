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
/* Segmentbogen: Kleinsteinpflaster liegt in Bögen, Stein für Stein, von vorn nach hinten */
window.FX = (W, H, g) => {
  const C = W > 700 ? 5 : 2, S = W / C, n = W > 700 ? 8 : 7, R = S / 1.35, A = Math.asin(S / 2 / R), h = S / n * 1.02, rows = Math.ceil((H + R) / h) + 1, P = []; let s = 3; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < rows; r++) for (let c = 0; c < C; c++) for (let i = 0; i < n; i++) { const a0 = -A + 2 * A * i / n, a1 = -A + 2 * A * (i + 1) / n, cx = (c + .5) * S, yb = H + R * .95 - r * h, pt = (a, d) => [cx + R * Math.sin(a), yb - R * Math.cos(a) + d], z = h * .06, q = [pt(a0, 0), pt(a1, 0), pt(a1, h), pt(a0, h)]; const my = (q[0][1] + q[2][1]) / 2; if (my < -h || my > H + h) continue;
    const mx = (q[0][0] + q[2][0]) / 2, b = q.map(v => [v[0] + (mx - v[0]) * (.04 + rnd() * .07), v[1] + (my - v[1]) * (.04 + rnd() * .07)]); P.push({ a: q, e: [...b, b[0]], o: Math.min(1, Math.max(0, (H - my) / H * .84 + i / n * .05 + rnd() * .08)), m: [(rnd() - .5) * h, -h * 1.7, (rnd() - .5) * .9] }); }
  P.sort((a, b) => a.o - b.o); return LAY(g, W, H, P, { d: .16, w: 2.2, c: 'rgba(58,54,48,.6)', f: '#8b867d' });
};
