/* Fischgrät: Parkettstäbe schieben sich Stab für Stab ineinander und ergeben den nächsten Boden */
window.FX = (W, H, g) => {
  const L = W > 700 ? W / 6.5 : W / 3, w = L / 4, c = Math.SQRT1_2, X = W / 2, Y = H / 2, rot = (x, y) => [X + (x - y) * c, Y + (x + y) * c], P = [], M = Math.ceil((W + H) / w) ; let s = 9; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const add = (x, y, a, b) => { const q = [rot(x, y), rot(x + a, y), rot(x + a, y + b), rot(x, y + b)], mx = (q[0][0] + q[2][0]) / 2, my = (q[0][1] + q[2][1]) / 2; if (mx < -L * .6 || mx > W + L * .6 || my < -L * .6 || my > H + L * .6) return;
    const d = L * .9, v = a > b ? [-d * c, -d * c] : [d * c, -d * c]; P.push({ a: q, o: Math.min(1, Math.max(0, (H - my) / H * .72 + mx / W * .2 + rnd() * .07)), m: [v[0], v[1], 0] }); };
  for (let i = -M; i <= M; i++) for (let j = -9; j <= 9; j++) { const x = i * w + j * L, y = i * w - j * L; add(x, y, L, w); add(x, y + w, w, L); }
  P.sort((a, b) => a.o - b.o); return LAY(g, W, H, P, { d: .2, w: 1.6, c: 'rgba(40,24,12,.6)', f: '#9a7144' });
};
