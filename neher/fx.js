/* Hobel: ein Span läuft über das Brett und legt die neue Oberfläche frei */
window.FX = (W, H, g) => {
  const io = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, n = W > 700 ? 4 : 3, h = H / n;
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); const kx = B.width / W, ky = B.height / H;
    for (let i = 0; i < n; i++) { const k = Math.max(0, Math.min(1, (t - i * .12) / (1 - (n - 1) * .12))), e = io(k), x = W * e, y = i * h;
      if (x > 0) g.drawImage(B, 0, y * ky, x * kx, h * ky, 0, y, x, h);
      if (k > 0 && k < 1) { const gr = g.createLinearGradient(x - 26, 0, x + 2, 0); gr.addColorStop(0, 'rgba(236,196,150,0)'); gr.addColorStop(1, 'rgba(240,205,160,.9)'); g.fillStyle = gr; g.fillRect(x - 26, y, 28, h); g.fillStyle = 'rgba(255,250,240,.95)'; g.fillRect(x, y, 1.5, h); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, y + h - 1, x, 1); } } };
};
