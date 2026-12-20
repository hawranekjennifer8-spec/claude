/* Segmentbogen: Kleinsteinpflaster liegt in Bögen, Stein für Stein, von vorn nach hinten */
window.FX = (W, H, g) => {
  const C = W > 700 ? 5 : 2, S = W / C, n = W > 700 ? 8 : 7, R = S / 1.35, A = Math.asin(S / 2 / R), h = S / n * 1.02, rows = Math.ceil((H + R) / h) + 1, P = []; let s = 3; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < rows; r++) for (let c = 0; c < C; c++) for (let i = 0; i < n; i++) { const a0 = -A + 2 * A * i / n, a1 = -A + 2 * A * (i + 1) / n, cx = (c + .5) * S, yb = H + R * .95 - r * h, pt = (a, d) => [cx + R * Math.sin(a), yb - R * Math.cos(a) + d], z = h * .06, q = [pt(a0, 0), pt(a1, 0), pt(a1, h), pt(a0, h)]; const my = (q[0][1] + q[2][1]) / 2; if (my < -h || my > H + h) continue;
    const mx = (q[0][0] + q[2][0]) / 2, b = q.map(v => [v[0] + (mx - v[0]) * (.04 + rnd() * .07), v[1] + (my - v[1]) * (.04 + rnd() * .07)]); P.push({ a: q, e: [...b, b[0]], o: Math.min(1, Math.max(0, (H - my) / H * .84 + i / n * .05 + rnd() * .08)), m: [(rnd() - .5) * h, -h * 1.7, (rnd() - .5) * .9] }); }
  P.sort((a, b) => a.o - b.o); return LAY(g, W, H, P, { d: .16, w: 2.2, c: 'rgba(58,54,48,.6)', f: '#8b867d' });
};
