/* Rollrasen: Bahn für Bahn wird ausgerollt, vorne sitzt die Rolle */
window.FX = (W, H, g) => {
  const n = W > 700 ? 5 : 4, h = H / n, io = t => 1 - Math.pow(1 - t, 3);
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); const ky = B.height / H, kx = B.width / W;
    for (let i = 0; i < n; i++) { const k = Math.max(0, Math.min(1, (t - i / n * .6) / .4)); if (!k) continue; const e = io(k), w = W * e, y = i * h, d = i % 2 ? -1 : 1, x0 = d > 0 ? 0 : W - w;
      g.drawImage(B, x0 * kx, y * ky, w * kx, h * ky, x0, y, w, h);
      if (k < 1) { const rx = d > 0 ? w : W - w, r = h * .16 * (1 - e * .6); const gr = g.createLinearGradient(rx - r, 0, rx + r, 0); gr.addColorStop(0, 'rgba(40,70,20,.0)'); gr.addColorStop(.5, 'rgba(70,110,40,.95)'); gr.addColorStop(1, 'rgba(30,50,15,.0)');
        g.fillStyle = gr; g.fillRect(rx - r, y, r * 2, h); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x0, y + h - 3, w, 3); } } };
};
