/* Fugbrett: ein Gummibrett zieht schräg über die Wand, dahinter liegt die fertige Fläche */
window.FX = (W, H, g) => {
  const a = -.35, ca = Math.cos(a), sa = Math.sin(a), L = W * Math.abs(ca) + H * Math.abs(sa) + H, io = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, T = Math.min(W, H) / (W > 700 ? 6 : 4);
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); const e = io(t), p = -L / 2 + L * e;
    g.save(); g.translate(W / 2, H / 2); g.rotate(a); g.beginPath(); g.rect(-L, -L, L + p, 2 * L); g.rotate(-a); g.translate(-W / 2, -H / 2); g.clip(); g.drawImage(B, 0, 0, W, H);
    const k = Math.max(0, 1 - t * 1.15); if (k) { g.strokeStyle = `rgba(255,255,255,${.35 * k})`; g.lineWidth = 1.5; g.beginPath(); for (let x = 0; x < W; x += T) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = 0; y < H; y += T) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke(); } g.restore();
    if (t < 1) { g.save(); g.translate(W / 2, H / 2); g.rotate(a); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 20; g.fillStyle = '#e7e3dc'; g.fillRect(p - 10, -L, 14, 2 * L); g.shadowColor = 'transparent'; g.fillStyle = '#2a2a2a'; g.fillRect(p - 4, -L, 6, 2 * L); g.restore(); } };
};
