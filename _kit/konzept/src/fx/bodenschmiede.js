/* Landhausdielen: Diele für Diele wird verlegt, Reihe um Reihe, mit versetzten Stößen */
window.FX = (W, H, g) => {
  const rows = W > 700 ? 9 : 7, h = H / rows, P = []; let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < rows; r++) { let x = -rnd() * W * .35; const y = r * h; while (x < W) { const L = W * (W > 700 ? .28 : .55) * (.7 + rnd() * .6), x1 = x + L;
      P.push({ a: [[x, y], [x1, y], [x1, y + h], [x, y + h]], o: Math.min(1, r / rows * .86 + Math.max(0, x) / W * .1 + rnd() * .03), m: [-L * .55, 0, 0] }); x = x1; } }
  P.sort((a, b) => a.o - b.o); return LAY(g, W, H, P, { d: .14, w: 1.4, c: 'rgba(40,26,14,.55)', f: '#a07a4e' });
};
