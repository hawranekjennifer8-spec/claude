/* Glasdach: Scheibe für Scheibe wird von oben eingeschoben, ein Lichtreflex läuft mit */
window.FX = (W, H, g) => {
  const n = W > 700 ? 7 : 4, w = W / n, io = t => 1 - Math.pow(1 - t, 3);
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); const kx = B.width / W, ky = B.height / H;
    for (let i = 0; i < n; i++) { const k = Math.max(0, Math.min(1, (t - i / n * .55) / .45)); if (!k) continue; const e = io(k), y = -H * (1 - e), x = i * w;
      g.drawImage(B, x * kx, 0, w * kx, B.height, x, y, w, H);
      if (k < 1) { const gr = g.createLinearGradient(x, y + H * .2, x + w, y + H * .6); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, `rgba(255,255,255,${.35 * (1 - e)})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x, y, w, H); }
      g.fillStyle = 'rgba(55,60,64,.9)'; g.fillRect(x + w - 3, y, 3, H); } g.fillStyle = 'rgba(55,60,64,.9)'; g.fillRect(0, 0, W, 6); };
};
