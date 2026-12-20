/* Blätterdach: das nächste Projekt wächst in Blättern ins Bild */
window.FX = (W, H, g) => {
  const n = W > 620 ? 30 : 20, L = []; let s = 23; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, col = ['#2E2683', '#0B9A4B', '#E30613', '#F5C400'];
  for (let i = 0; i < n; i++) { const x = (i + .5) / n * W + (rnd() - .5) * W * .05; for (const up of [0, 1]) L.push({ x, y: up ? H * (1.04 - rnd() * .25) : H * (-.04 + rnd() * .25), a: (up ? -Math.PI / 2 : Math.PI / 2) + (rnd() - .5) * 1.1, l: H * (.62 + rnd() * .45), o: rnd() * .5, c: col[i % 4] }); }
  const leaf = (q, e, P) => { const l = q.l * e, w = l * .42, c = Math.cos(q.a), k = Math.sin(q.a), f = (u, v) => [q.x + c * u - k * v, q.y + k * u + c * v]; const [a, b] = f(l, 0), [c1, d1] = f(l * .3, -w * 1.25), [c2, d2] = f(l * .75, -w), [c3, d3] = f(l * .75, w), [c4, d4] = f(l * .3, w * 1.25); P.moveTo(q.x, q.y); P.bezierCurveTo(c1, d1, c2, d2, a, b); P.bezierCurveTo(c3, d3, c4, d4, q.x, q.y); return [a, b]; };
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); const P = new Path2D(), V = []; for (const q of L) { const k = Math.min(1, Math.max(0, (t * 1.1 - q.o) / .55)); if (k <= 0) continue; const e = 1 - Math.pow(1 - k, 2.4); const tip = leaf(q, e, P); V.push([q, tip, k]); }
    g.save(); g.shadowColor = 'rgba(10,25,10,.45)'; g.shadowBlur = 16; g.fillStyle = '#234'; g.fill(P); g.restore();
    g.save(); g.clip(P); g.drawImage(B, 0, 0, W, H); g.restore();
    g.lineCap = 'round'; for (const [q, tip, k] of V) { const v = Math.max(0, 1 - k * 1.25); if (!v) continue; g.beginPath(); leaf(q, Math.hypot(tip[0] - q.x, tip[1] - q.y) / q.l, g); g.strokeStyle = q.c; g.globalAlpha = .9 * v; g.lineWidth = 3.5; g.stroke(); g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(tip[0], tip[1]); g.globalAlpha = .35 * v; g.lineWidth = 1.4; g.strokeStyle = '#fff'; g.stroke(); }
    if (t > .72) { g.globalAlpha = (t - .72) / .28; g.drawImage(B, 0, 0, W, H); } };
};
