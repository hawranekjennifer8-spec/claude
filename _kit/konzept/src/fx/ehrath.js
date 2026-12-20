/* Biberschwanz: Dachziegel mit rundem Abschluss werden Reihe für Reihe von der Traufe zum First gedeckt */
window.FX = (W, H, g) => {
  const n = W > 700 ? 13 : 6, w = W / n, h = w * .78, R = Math.ceil(H / h) + 1, P = []; let s = 5; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r <= R; r++) for (let c = -1; c <= n; c++) { const x = c * w + (r % 2 ? w / 2 : 0), y = H - r * h + h * .35, a = [[x, y - h * 1.9], [x + w, y - h * 1.9]], e = []; if (x > W || x + w < 0) continue;
    for (let i = 0; i <= 12; i++) { const q = i / 12 * Math.PI; e.push([x + w / 2 + Math.cos(q) * w / 2, y - h * .42 + Math.sin(q) * h * .42]); }
    P.push({ a: [...a, ...e], e: [[x + w, y - h * .9], ...e, [x, y - h * .9]], o: Math.min(1, r / (R + 1) * .9 + (c + 1) / (n + 2) * .08 + rnd() * .03), m: [0, -h * 1.5, (rnd() - .5) * .16] }); }
  return LAY(g, W, H, P, { d: .2, w: 2.2, c: 'rgba(20,14,10,.5)', f: '#8d4a36' });
};
