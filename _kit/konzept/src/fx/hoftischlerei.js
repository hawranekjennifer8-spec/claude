/* Zinkenverbindung: das nächste Möbelstück schiebt sich mit Schwalbenschwanz-Zinken ins Bild und rastet ein */
window.FX = (W, H, g) => {
  const n = W > 700 ? 6 : 5, d = Math.min(W, H) * .07, io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const edge = x => { const s = H / n, p = []; for (let i = 0; i < n; i++) { const y = i * s; p.push([x, y], [x, y + s * .18], [x - d, y + s * .08], [x - d, y + s * .92], [x, y + s * .82], [x, y + s]); } return p; };
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); const e = io(Math.min(1, t / .92)), x = W + d - (W + 2 * d) * e;
    g.save(); g.beginPath(); edge(x).forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](...v)); g.lineTo(W + d * 3, H); g.lineTo(W + d * 3, 0); g.closePath();
    g.shadowColor = `rgba(20,12,4,${.55 * (1 - e * .7)})`; g.shadowBlur = 26; g.shadowOffsetX = -8; g.fillStyle = '#6b4a2a'; g.fill(); g.shadowColor = 'transparent'; g.clip();
    g.drawImage(B, (1 - e) * W * .05, 0, W, H); g.restore();
    if (e < 1) { g.save(); g.beginPath(); edge(x).forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](...v)); g.lineWidth = 2; g.strokeStyle = `rgba(250,236,200,${.7 * (1 - e)})`; g.stroke(); g.restore(); } };
};
