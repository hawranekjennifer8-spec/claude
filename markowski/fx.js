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
/* Fischgrät: Parkettstäbe schieben sich Stab für Stab ineinander und ergeben den nächsten Boden */
window.FX = (W, H, g) => {
  const L = W > 700 ? W / 6.5 : W / 3, w = L / 4, c = Math.SQRT1_2, X = W / 2, Y = H / 2, rot = (x, y) => [X + (x - y) * c, Y + (x + y) * c], P = [], M = Math.ceil((W + H) / w) ; let s = 9; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const add = (x, y, a, b) => { const q = [rot(x, y), rot(x + a, y), rot(x + a, y + b), rot(x, y + b)], mx = (q[0][0] + q[2][0]) / 2, my = (q[0][1] + q[2][1]) / 2; if (mx < -L * .6 || mx > W + L * .6 || my < -L * .6 || my > H + L * .6) return;
    const d = L * .9, v = a > b ? [-d * c, -d * c] : [d * c, -d * c]; P.push({ a: q, o: Math.min(1, Math.max(0, (H - my) / H * .72 + mx / W * .2 + rnd() * .07)), m: [v[0], v[1], 0] }); };
  for (let i = -M; i <= M; i++) for (let j = -9; j <= 9; j++) { const x = i * w + j * L, y = i * w - j * L; add(x, y, L, w); add(x, y + w, w, L); }
  P.sort((a, b) => a.o - b.o); return LAY(g, W, H, P, { d: .2, w: 1.6, c: 'rgba(40,24,12,.6)', f: '#9a7144' });
};
