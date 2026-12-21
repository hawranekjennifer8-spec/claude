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
/* Trockenmauer: Naturstein auf Naturstein, unregelmäßig, von unten nach oben gesetzt */
window.FX = (W, H, g) => {
  let s = 23; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, P = [], base = W > 700 ? W / 15 : W / 7; let y = H;
  while (y > -base) { const h = base * (.45 + rnd() * .45); let x = -rnd() * base; while (x < W) { const w = base * (.8 + rnd() * 1.1), j = () => (rnd() - .5) * h * .22;
      const q = [[x + j(), y - h + j()], [x + w * .5 + j(), y - h - h * .08 + j()], [x + w + j(), y - h + j()], [x + w + j() * .5, y + j() * .3], [x + j() * .5, y + j() * .3]];
      P.push({ a: q, o: Math.min(1, (H - y) / H * .88 + rnd() * .07), m: [(rnd() - .5) * w * .3, -h * 1.4, (rnd() - .5) * .5] }); x += w; } y -= h; }
  P.sort((a, b) => a.o - b.o); return LAY(g, W, H, P, { d: .16, w: 2.6, c: 'rgba(60,52,40,.65)', f: '#9a8e78' });
};
