/* Mosaik: kleine Fliesen drehen sich in einer Welle um, auf der Rückseite liegt das nächste Bad */
window.FX = (W, H, g) => {
  const n = W > 700 ? 26 : 11, s = W / n, R = Math.ceil(H / s), P = [], ox = W * .22, oy = H * .4, mx = Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)); let z = 13; const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < R; r++) for (let c = 0; c < n; c++) { const x = c * s, y = r * s; P.push([x, y, Math.min(1, Math.hypot(x + s / 2 - ox, y + s / 2 - oy) / mx * .93 + rnd() * .07), rnd()]); }
  const io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, d = .26;
  return (t, A, B) => { const kx = A.width / W, ky = A.height / H; g.fillStyle = '#e9e6e0'; g.fillRect(0, 0, W, H);
    for (const [x, y, o, u] of P) { const k = Math.max(0, Math.min(1, (t - o * (1 - d)) / d)), e = io(k), c = Math.cos(e * Math.PI), I = c > 0 ? A : B, f = Math.sin(e * Math.PI), q = Math.max(.02, Math.abs(c)), gp = f * 1.6, hh = Math.min(s, H - y), ww = s * q - gp; if (ww <= 0) continue;
      const bl = k > 0 && k < 1 ? 0 : .5; g.drawImage(I, x * kx, y * ky, Math.min(s * kx, A.width - x * kx), hh * ky, x + (s - ww) / 2 - bl / 2, y + gp / 2, ww + bl, hh - gp + bl);
      if (f > .02) { g.fillStyle = c > 0 ? `rgba(0,0,0,${.35 * f})` : `rgba(255,240,205,${(.2 + .5 * u) * f})`; g.fillRect(x + (s - ww) / 2, y + gp / 2, ww, hh - gp); } } };
};
