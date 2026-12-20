/* Abkleben, abziehen, fertig: Malerkrepp läuft über die Fläche und gibt beim Abziehen das Nachher frei */
window.FX = (W, H, g) => {
  const n = W > 620 ? 9 : 6, w = W / n, T = document.createElement('canvas'), c = T.getContext('2d'); T.width = 220; T.height = 900; c.fillStyle = '#e4cf9c'; c.fillRect(0, 0, 220, 900); let s = 5; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 900; i += 3) { c.strokeStyle = `rgba(${rnd() > .5 ? '255,246,214' : '140,108,52'},${.1 + rnd() * .22})`; c.lineWidth = 1 + rnd() * 1.6; c.beginPath(); c.moveTo(0, i); c.bezierCurveTo(60, i + rnd() * 7 - 3, 150, i + rnd() * 7 - 3, 220, i + rnd() * 4); c.stroke(); }
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); for (let i = 0; i < n; i++) { const o = i / n * .3, a = Math.min(1, Math.max(0, (t - o) / .3)), b = Math.min(1, Math.max(0, (t - .38 - o) / .32)), x = i * w; if (a <= 0) continue; const ya = H * a;
      if (b > 0) { g.save(); g.beginPath(); g.rect(x - .5, H * (1 - b), w + 1, H); g.clip(); g.drawImage(B, 0, 0, W, H); g.restore(); }
      const y1 = b > 0 ? H * (1 - b) : ya; if (y1 > 0 && b < 1) { g.drawImage(T, 0, 0, 220, 900 * y1 / H, x, 0, w + .5, y1); g.fillStyle = 'rgba(80,50,10,.16)'; g.fillRect(x + w - 2, 0, 2, y1); }
      if ((a < 1 || b > 0) && b < 1) { const r = Math.min(34, w * .3), y = y1, q = g.createLinearGradient(0, y - r, 0, y + r); q.addColorStop(0, '#a98b4e'); q.addColorStop(.35, '#fff3cf'); q.addColorStop(.7, '#d8bf86'); q.addColorStop(1, '#8c6f38'); g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 16; g.shadowOffsetY = 9; g.fillStyle = q; g.fillRect(x - 2, y - r, w + 4, r * 2); g.restore(); } } };
};
