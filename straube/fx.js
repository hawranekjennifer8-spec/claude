/* Das S aus dem Logo: ein Band läuft in Kehren von oben nach unten und legt das nächste Holzhaus frei */
window.FX = (W, H, g) => {
  const n = W > 700 ? 5 : 6, h = H / n, u = Math.max(8, h * .085), O = '#F9A60A', io = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  return (t, A, B) => { g.drawImage(A, 0, 0, W, H); const j = Math.max(0, Math.min(1, (1 - t) / .14)), z = 1.9, T = t * (n + z) / .97;
    for (let r = 0; r < n; r++) { const k = Math.min(1, Math.max(0, (T - r) / z)); if (!k) continue; const e = io(k), L = r % 2 === 0, w = W * e, y = r * h; g.save(); g.beginPath(); g.rect(L ? 0 : W - w, y, w, h + .6); g.clip(); g.drawImage(B, (L ? -1 : 1) * (1 - e) * W * .07, 0, W, H); g.restore();
      g.globalAlpha = j; g.fillStyle = O; const x = L ? w : W - w; if (k < 1) g.fillRect(x - u / 2, y, u, h); if (r < n - 1) g.fillRect(L ? 0 : W - w, y + h - u / 2, w, u); if (r < n - 1 && k >= 1) g.fillRect(L ? W - u : 0, y + h - u / 2, u, u); g.globalAlpha = 1; } };
};
