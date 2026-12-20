/* Pflaster im Verband: Stein für Stein liegt das nächste Projekt, von unten nach oben */
window.FX = (W, H, g) => {
  const R = W > 620 ? 9 : 7, h = H / R, w = h * 1.9, C = Math.ceil(W / w) + 1, P = []; let s = 31; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < R; r++) for (let c = 0; c <= C; c++) P.push({ x: (c - (r % 2 ? .5 : 0)) * w, y: H - (r + 1) * h, o: (r + (r % 2 ? 1 - c / C : c / C) * .9 + rnd() * .12) / (R + .1), r: (rnd() - .5) * .5 });
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H);
    for (const q of P) { const z = t * 1.2 - q.o * .84, k = Math.min(1, Math.max(0, z / .2)); if (k <= 0) continue; const e = 1 - Math.pow(1 - k, 3), m = 1 - e, f = k < 1 ? 1 : Math.max(0, 1 - (z - .2) / .14), p = 1.6 * f;
      g.save(); g.globalAlpha = Math.min(1, k * 3); g.translate(q.x + w / 2, q.y + h / 2 - m * H * .22); g.rotate(q.r * m); const c = 1 + .22 * m; g.scale(c, c); g.beginPath(); g.roundRect(-w / 2 + p - .4, -h / 2 + p - .4, w - 2 * p + .8, h - 2 * p + .8, 5 * f);
      if (m > .03) { g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 26 * m; g.shadowOffsetY = 20 * m; g.fillStyle = '#555'; g.fill(); g.shadowColor = 'transparent'; }
      g.clip(); g.drawImage(B, -q.x - w / 2, -q.y - h / 2, W, H); if (f > 0) { const l = g.createLinearGradient(0, -h / 2, 0, h / 2); l.addColorStop(0, `rgba(255,255,255,${.3 * f})`); l.addColorStop(.12, 'rgba(255,255,255,0)'); l.addColorStop(.88, 'rgba(0,0,0,0)'); l.addColorStop(1, `rgba(0,0,0,${.32 * f})`); g.fillStyle = l; g.fillRect(-w / 2, -h / 2, w, h); } g.restore(); } };
};
