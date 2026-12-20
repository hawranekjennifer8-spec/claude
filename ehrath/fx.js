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
/* Biberschwanz: Dachziegel mit rundem Abschluss werden Reihe für Reihe von der Traufe zum First gedeckt */
window.FX = (W, H, g) => {
  const n = W > 700 ? 13 : 6, w = W / n, h = w * .78, R = Math.ceil(H / h) + 1, P = []; let s = 5; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r <= R; r++) for (let c = -1; c <= n; c++) { const x = c * w + (r % 2 ? w / 2 : 0), y = H - r * h + h * .35, a = [[x, y - h * 1.9], [x + w, y - h * 1.9]], e = []; if (x > W || x + w < 0) continue;
    for (let i = 0; i <= 12; i++) { const q = i / 12 * Math.PI; e.push([x + w / 2 + Math.cos(q) * w / 2, y - h * .42 + Math.sin(q) * h * .42]); }
    P.push({ a: [...a, ...e], e: [[x + w, y - h * .9], ...e, [x, y - h * .9]], o: Math.min(1, r / (R + 1) * .9 + (c + 1) / (n + 2) * .08 + rnd() * .03), m: [0, -h * 1.5, (rnd() - .5) * .16] }); }
  return LAY(g, W, H, P, { d: .2, w: 2.2, c: 'rgba(20,14,10,.5)', f: '#8d4a36' });
};
