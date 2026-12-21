/* Schrankfronten: Türen schwenken zu, innen liegt schon das nächste Möbel */
window.FX = (W, H, g) => {
  const n = W > 700 ? 6 : 3, w = W / n, io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  return (t, A, B) => { g.fillStyle = '#1d2330'; g.fillRect(0, 0, W, H); const kx = B.width / W;
    for (let i = 0; i < n; i++) { const k = Math.max(0, Math.min(1, (t - i / n * .45) / .55)), e = io(k), hinge = i % 2 ? i * w + w : i * w;
      const c = Math.cos(e * Math.PI), I = c > 0 ? A : B, q = Math.max(.015, Math.abs(c)), ww = w * q, x = i % 2 ? hinge - ww : hinge;
      g.drawImage(I, i * w * (I.width / W), 0, w * (I.width / W), I.height, x, 0, ww + .5, H);
      if (k > 0 && k < 1) { g.fillStyle = `rgba(20,24,34,${.5 * (1 - q)})`; g.fillRect(x, 0, ww, H); g.fillStyle = 'rgba(230,180,110,.35)'; g.fillRect(i % 2 ? x : x + ww - 2, 0, 2, H); } } };
};
