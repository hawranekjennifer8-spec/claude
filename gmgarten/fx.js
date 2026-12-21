/* Sichtschutz: die Lamellen eines Zauns drehen sich auf, eine nach der anderen, dahinter der nächste Garten */
window.FX = (W, H, g) => {
  const n = W > 700 ? 14 : 7, w = W / n, io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  return (t, A, B) => { g.fillStyle = '#2d3a26'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < n; i++) { const k = Math.max(0, Math.min(1, (t - i / n * .5) / .5)), e = io(k), c = Math.cos(e * Math.PI), I = c > 0 ? A : B, q = Math.max(.02, Math.abs(c)), ww = w * q, x = i * w + (w - ww) / 2, kx = I.width / W;
      g.drawImage(I, i * w * kx, 0, w * kx, I.height, x, 0, ww + .6, H); if (k > 0 && k < 1) { g.fillStyle = `rgba(0,0,0,${.45 * (1 - q)})`; g.fillRect(x, 0, ww, H); } } };
};
