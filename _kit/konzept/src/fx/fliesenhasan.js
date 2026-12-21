/* Großformat im Halbverband: Fliese für Fliese wird gesetzt, die Fugenkreuze verschwinden zum Schluss */
window.FX = (W, H, g) => {
  const c = W > 700 ? 5 : 3, w = W / c, h = w / 2, R = Math.ceil(H / h) + 1, P = []; let s = 5; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < R; r++) for (let i = -1; i <= c; i++) { const x = i * w + (r % 2 ? w / 2 : 0), y = H - (r + 1) * h; if (x > W || x + w < 0) continue;
    P.push({ a: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], o: Math.min(1, r / R * .85 + (x + w / 2) / W * .1 + rnd() * .03), m: [0, 0, 0], z: 1 }); }
  P.forEach(q => q.m = [0, -h * .25, 0]); P.sort((a, b) => a.o - b.o); return LAY(g, W, H, P, { d: .13, w: 3, c: 'rgba(240,238,232,.95)', f: '#d8d4cc' });
};
