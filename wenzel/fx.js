/* Fensterflügel: Sprossenfenster öffnen sich, dahinter das nächste Projekt */
window.FX = (W, H, g) => {
  const c = W > 700 ? 4 : 2, r = 2, w = W / c, h = H / r, io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  return (t, A, B) => { g.drawImage(B, 0, 0, W, H); const kx = A.width / W, ky = A.height / H;
    for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) { const d = (i + j) / (c + r - 2), k = Math.max(0, Math.min(1, (t - d * .4) / .6)), e = io(k), q = Math.cos(e * Math.PI / 2);
      if (q < .01) continue; const ww = w * q, x = i * w + (i % 2 ? w - ww : 0), y = j * h;
      g.drawImage(A, i * w * kx, y * ky, w * kx, h * ky, x, y, ww, h); g.fillStyle = `rgba(40,10,10,${.45 * (1 - q)})`; g.fillRect(x, y, ww, h);
      g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 4; g.strokeRect(x + 2, y + 2, ww - 4, h - 4); } };
};
