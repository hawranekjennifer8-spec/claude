/* Wasser: ein Tropfen fällt, die Welle läuft aus und bringt den nächsten Garten mit */
window.FX = (W, H, g) => {
  const D = Math.hypot(W, H), io = t => 1 - Math.pow(1 - t, 3);
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); const [x, y] = [W * .5, H * .58], k = Math.max(0, (t - .08) / .92), r = io(k) * D * .62;
    if (t < .1) { const u = t / .1; g.fillStyle = 'rgba(210,235,255,.9)'; g.beginPath(); g.ellipse(x, y - H * .5 * (1 - u), 6, 9, 0, 0, 7); g.fill(); }
    if (r > 0) { g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); const z = 1 + .06 * (1 - k); g.drawImage(B, x - x * z, y - y * z, W * z, H * z); g.restore();
      for (const [f, a] of [[1, .55], [.82, .3], [.64, .16]]) { g.beginPath(); g.arc(x, y, r * f, 0, 7); g.lineWidth = 3 + 6 * (1 - k); g.strokeStyle = `rgba(235,248,255,${a * (1 - k)})`; g.stroke(); } } };
};
