/* Furnier: dünne Holzblätter gleiten abwechselnd von links und rechts herein und legen das nächste Möbel frei */
window.FX = (W, H, g) => {
  let s = 52; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, R = [], io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let y = 0; while (y < H) { const h = H * (.05 + rnd() * .07); R.push([y, Math.min(h, H - y)]); y += h; }
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); const n = R.length;
    R.forEach(([y, h], i) => { const k = Math.max(0, Math.min(1, (t - i / n * .55) / .45)); if (!k) return; const e = io(k), d = i % 2 ? 1 : -1, x = d * W * (1 - e), ky = B.height / H;
      g.drawImage(B, 0, y * ky, B.width, h * ky, x, y, W, h); if (k < 1) { g.fillStyle = `rgba(120,70,30,${.28 * (1 - e)})`; g.fillRect(x, y, W, h); g.fillStyle = `rgba(255,236,200,${.5 * (1 - e)})`; g.fillRect(d > 0 ? x : x + W - 2, y, 2, h); } }); };
};
