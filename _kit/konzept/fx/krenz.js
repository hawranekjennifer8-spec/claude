/* Meißel: von der Schlagstelle aus springen Steinsplitter ab und legen das nächste Werk frei */
window.FX = (W, H, g) => {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, P = [], c = W > 700 ? W / 16 : W / 7, cx = W * .55, cy = H * .45, D = Math.hypot(W, H) * .62;
  for (let y = -c; y < H + c; y += c) for (let x = -c; x < W + c; x += c) { const j = () => (rnd() - .5) * c * .5, a = [x + j(), y + j()], b = [x + c + j(), y + j()], d = [x + c + j(), y + c + j()], e = [x + j(), y + c + j()];
    for (const q of [[a, b, d], [a, d, e]]) { const mx = (q[0][0] + q[1][0] + q[2][0]) / 3, my = (q[0][1] + q[1][1] + q[2][1]) / 3, r = Math.hypot(mx - cx, my - cy);
      P.push({ a: q, o: Math.min(1, r / D * .9 + rnd() * .08), m: [(mx - cx) * .12 + (rnd() - .5) * c, (my - cy) * .12 - c * .4, (rnd() - .5) * .9] }); } }
  P.sort((a, b) => a.o - b.o); return LAY(g, W, H, P, { d: .14, w: 1, c: 'rgba(235,228,214,.4)', f: '#d8d0c2' });
};
