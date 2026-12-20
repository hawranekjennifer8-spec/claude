/* Stufe für Stufe: eine Treppe wächst durchs Bild, auf jeder Stufe liegt Eiche, darunter erscheint das nächste Treppenhaus */
window.FX = (W, H, g) => {
  const n = W > 420 ? 9 : 7, w = W / n, th = Math.max(10, H * .022), ez = v => 1 - Math.pow(1 - v, 3);
  const T = document.createElement('canvas'); T.width = 260; T.height = 30; const c = T.getContext('2d'); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; c.fillStyle = '#b9854c'; c.fillRect(0, 0, 260, 30); for (let i = 0; i < 46; i++) { c.strokeStyle = `rgba(${rnd() > .5 ? '238,196,138' : '104,62,24'},${.18 + rnd() * .3})`; c.lineWidth = .6 + rnd() * 1.3; const y = rnd() * 30; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(80, y + rnd() * 6 - 3, 170, y + rnd() * 6 - 3, 260, y + rnd() * 4 - 2); c.stroke(); }
  const hi = (i, t) => { const v = Math.min(1, Math.max(0, t * 2.02 - (n - 1 - i) / (n - 1) * 1)); return v; };
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); const Y = []; for (let i = 0; i < n; i++) { const v = hi(i, t), y = H + th - (H + th * 2 + 4) * v; Y.push([v, y]); }
    g.save(); g.beginPath(); Y.forEach(([v, y], i) => v > 0 && g.rect(i * w - .5, y, w + 1, H - y + 2)); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 26; g.fillStyle = '#222'; g.fill(); g.restore();
    g.save(); g.beginPath(); Y.forEach(([v, y], i) => v > 0 && g.rect(i * w - .5, y, w + 1, H - y + 2)); g.clip(); g.drawImage(B, 0, 0, W, H); g.restore();
    const up = H * .2; g.lineCap = 'round'; const on = Y.map(([v, y], i) => [i * w + w / 2, y, v]).filter(q => q[2] > 0 && q[2] < 1);
    for (const [x, y] of on) { g.strokeStyle = '#23272a'; g.lineWidth = Math.max(2.5, W * .006); g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - up); g.stroke(); }
    if (on.length > 1) { g.beginPath(); on.forEach(([x, y], i) => i ? g.lineTo(x, y - up) : g.moveTo(x, y - up)); g.strokeStyle = '#15181a'; g.lineWidth = Math.max(7, W * .018); g.lineJoin = 'round'; g.stroke(); g.strokeStyle = '#c08d54'; g.lineWidth = Math.max(4, W * .011); g.stroke(); }
    Y.forEach(([v, y], i) => { if (v <= 0 || v >= 1) return; const x = i * w - w * .07; g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 14; g.shadowOffsetY = 7; g.drawImage(T, x, y, w * 1.09, th); g.restore(); g.fillStyle = 'rgba(255,240,214,.5)'; g.fillRect(x, y, w * 1.09, 1.5); g.fillStyle = 'rgba(50,26,6,.45)'; g.fillRect(x, y + th - 2, w * 1.09, 2); }); };
};
