/* Wasserfilm: Wasser läuft über die Scheibe, dahinter bleibt klare Sicht */
window.FX = (W, H, g) => {
  const off = document.createElement('canvas'), o = off.getContext('2d'); const w = off.width = Math.round(W), h = off.height = Math.round(H), st = 3;
  const n = (x, a) => Math.sin(x * 4.2 / W + a) * .62 + Math.sin(x * 9.5 / W + a * 2.1) * .38;
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); o.drawImage(B, 0, 0, w, h); const band = H * .3, Y = -band * .4 + t * (H + band * 1.7);
    for (let x = 0; x < w; x += st) { const f = Y + n(x, 1.3) * H * .13 + Math.max(0, n(x * 1.6, 4)) * H * .12, top = f - band; // klar darüber
      if (top > 0) g.drawImage(off, x, 0, st, Math.min(h, top), x, 0, st + .5, Math.min(H, top));
      const y0 = Math.max(0, top), y1 = Math.min(h, f); if (y1 <= y0) continue; const seg = 9; for (let i = 0; i < seg; i++) { const a = y0 + (y1 - y0) * i / seg, b = y0 + (y1 - y0) * (i + 1) / seg, q = (a - top) / band, dx = Math.sin(a * .05 + x * .02 + t * 14) * 16 * q, sy = Math.max(0, Math.min(h - (b - a), a - 22 * q)); g.drawImage(off, Math.max(0, Math.min(w - st, x + dx)), sy, st, b - a, x, a, st + .5, b - a + .6); } }
    g.globalCompositeOperation = 'screen'; for (let k = 0; k < 3; k++) { g.beginPath(); for (let x = 0; x <= w; x += 6) { const f = Y + n(x, 1.3) * H * .13 + Math.max(0, n(x * 1.6, 4)) * H * .12 - k * band * .22 + Math.sin(x * 7 / W + k * 2 + t * 10) * 6; g[x ? 'lineTo' : 'moveTo'](x, f); } g.strokeStyle = `rgba(215,243,255,${.55 - k * .2})`; g.lineWidth = 7 - k * 2; g.stroke(); }
    const gr = g.createLinearGradient(0, Y - band, 0, Y + H * .05); gr.addColorStop(0, 'rgba(120,205,245,0)'); gr.addColorStop(.8, 'rgba(120,205,245,.28)'); gr.addColorStop(1, 'rgba(120,205,245,0)'); g.fillStyle = gr; g.fillRect(0, Y - band, W, band + H * .05); };
};
