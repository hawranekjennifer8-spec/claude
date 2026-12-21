/* Trockenmauer: Naturstein auf Naturstein, unregelmäßig, von unten nach oben gesetzt */
window.FX = (W, H, g) => {
  let s = 23; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, P = [], base = W > 700 ? W / 15 : W / 7; let y = H;
  while (y > -base) { const h = base * (.45 + rnd() * .45); let x = -rnd() * base; while (x < W) { const w = base * (.8 + rnd() * 1.1), j = () => (rnd() - .5) * h * .22;
      const q = [[x + j(), y - h + j()], [x + w * .5 + j(), y - h - h * .08 + j()], [x + w + j(), y - h + j()], [x + w + j() * .5, y + j() * .3], [x + j() * .5, y + j() * .3]];
      P.push({ a: q, o: Math.min(1, (H - y) / H * .88 + rnd() * .07), m: [(rnd() - .5) * w * .3, -h * 1.4, (rnd() - .5) * .5] }); x += w; } y -= h; }
  P.sort((a, b) => a.o - b.o); return LAY(g, W, H, P, { d: .16, w: 2.6, c: 'rgba(60,52,40,.65)', f: '#9a8e78' });
};
