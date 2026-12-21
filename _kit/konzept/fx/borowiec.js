/* Flügeltür: beide Türflügel öffnen sich zur Mitte hin, dahinter das nächste Stück aus der Werkstatt */
window.FX = (W, H, g) => {
  const io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, h = W / 2;
  return (t, A, B) => { const e = io(t), z = 1.06 - .06 * e; g.drawImage(B, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z);
    const c = Math.cos(e * Math.PI / 2), w = h * c, kx = A.width / W;
    if (w > .5) { g.drawImage(A, 0, 0, h * kx, A.height, 0, 0, w, H); g.drawImage(A, h * kx, 0, h * kx, A.height, W - w, 0, w, H);
      g.fillStyle = `rgba(40,20,10,${.55 * (1 - c)})`; g.fillRect(0, 0, w, H); g.fillRect(W - w, 0, w, H);
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(w - 2, 0, 2, H); g.fillRect(W - w, 0, 2, H); } };
};
