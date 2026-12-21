/* Zuschnitt: das Sägeblatt fährt durch die Platte, Späne fliegen, dahinter liegt das fertige Möbel */
window.FX = (W, H, g) => {
  let s = 1820; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, S = [...Array(70)].map(() => [rnd(), rnd(), rnd()]), io = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  return (t, A, B) => { const e = io(t), x = W * e, kx = B.width / W; g.drawImage(A, 0, 0, W, H);
    if (x > 0) { g.drawImage(B, 0, 0, x * kx, B.height, 0, 0, x, H); }
    if (t > 0 && t < 1) { const gr = g.createLinearGradient(x - 18, 0, x + 4, 0); gr.addColorStop(0, 'rgba(200,30,40,0)'); gr.addColorStop(1, 'rgba(220,40,45,.85)'); g.fillStyle = gr; g.fillRect(x - 18, 0, 22, H);
      g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(x, 0, 1.5, H);
      for (const [a, b, c] of S) { const y = b * H, d = (t * 9 + a) % 1, sx = x + d * 70 * (.4 + c), sy = y - d * 30 * c; g.fillStyle = `rgba(222,190,140,${.7 * (1 - d)})`; g.fillRect(sx, sy, 2 + c * 2, 1.5 + c); } } };
};
