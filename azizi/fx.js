/* Polygonalplatten: unregelmäßige Natursteine werden Stück für Stück verlegt */
window.FX = (W, H, g) => {
  const C = W > 620 ? 9 : 6, R = Math.round(C * H / W), P = []; let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const V = [...Array(R + 1)].map((_, r) => [...Array(C + 1)].map((_, c) => [(c + (c && c < C ? (rnd() - .5) * .62 : 0)) * W / C, (r + (r && r < R ? (rnd() - .5) * .62 : 0)) * H / R]));
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const q = [V[r][c], V[r][c + 1], V[r + 1][c + 1], V[r + 1][c]]; const z = rnd(); const add = a => { const x = a.reduce((m, v) => m + v[0], 0) / a.length, y = a.reduce((m, v) => m + v[1], 0) / a.length; P.push({ a, x, y, o: ((W - x) / W * .45 + y / H * .55) * .85 + rnd() * .15, r: (rnd() - .5) * .7 }); };
    z < .22 ? (add([q[0], q[1], q[2]]), add([q[0], q[2], q[3]])) : add(q); }
  P.sort((a, b) => b.o - a.o); P.forEach((x, i) => x.o = i / P.length);
  const ez = t => 1 - Math.pow(1 - t, 3);
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); 
    for (const q of P) { const k = Math.min(1, Math.max(0, (t * 1.02 - q.o * .74) / .26)); if (k <= 0) continue; const e = ez(k), sc = 1.35 - .35 * e;
      g.save(); g.globalAlpha = Math.min(1, k * 3); g.translate(q.x, q.y - (1 - e) * H * .16); g.rotate(q.r * (1 - e)); g.scale(sc, sc); g.beginPath(); q.a.forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](v[0] - q.x, v[1] - q.y)); g.closePath();
      if (e < .98) { g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 26 * (1 - e); g.shadowOffsetY = 18 * (1 - e); g.fillStyle = '#777'; g.fill(); g.shadowColor = 'transparent'; }
      g.save(); g.clip(); g.drawImage(B, -q.x, -q.y, W, H); if (e < 1) { g.fillStyle = `rgba(255,255,255,${.22 * (1 - e)})`; g.fillRect(-W, -H, 2 * W, 2 * H); } g.restore();
      const j = k < 1 ? 1 : Math.max(0, 1 - (t * 1.02 - q.o * .74 - .26) / .14); g.lineWidth = 3.2 * j; g.strokeStyle = `rgba(226,219,204,${.95 * j})`; g.lineJoin = 'round'; if (j > 0) g.stroke(); g.restore(); } };
};
