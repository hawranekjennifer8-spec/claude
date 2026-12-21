/* Magnetischer Knopf: zieht leicht zur Maus, die Schrift etwas weiter. Nur mit Maus, nie bei „Bewegung reduzieren“. */
(() => {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.btn').forEach(b => {
    if (b.matches('.cf-send') || b.closest('[role=dialog]') || b.children.length) return;
    const s = document.createElement('span'); s.style.cssText = 'display:block;pointer-events:none'; s.textContent = b.textContent; b.textContent = ''; b.append(s);
    let x = 0, y = 0, vx = 0, vy = 0, zx = 0, zy = 0, id = 0, t = 0, r = null;
    const f = n => {
      const d = Math.min(.03, (n - t) / 1000); t = n;
      vx += (-170 * (x - zx) - 21 * vx) * d; vy += (-170 * (y - zy) - 21 * vy) * d; x += vx * d; y += vy * d;
      if (!zx && !zy && Math.abs(x) + Math.abs(y) < .05 && Math.abs(vx) + Math.abs(vy) < .5) { x = y = vx = vy = 0; id = 0; b.style.translate = ''; s.style.translate = ''; return; }
      b.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`; s.style.translate = `${(x * .45).toFixed(2)}px ${(y * .45).toFixed(2)}px`; id = requestAnimationFrame(f);
    };
    const los = () => { if (!id) { t = performance.now(); id = requestAnimationFrame(f); } };
    b.addEventListener('pointerenter', () => { const q = b.getBoundingClientRect(); r = { x: q.left - x + q.width / 2, y: q.top - y + q.height / 2 }; });
    b.addEventListener('pointermove', e => { if (!r) return; zx = Math.max(-14, Math.min(14, (e.clientX - r.x) * .22)); zy = Math.max(-9, Math.min(9, (e.clientY - r.y) * .3)); los(); });
    b.addEventListener('pointerleave', () => { zx = zy = 0; r = null; los(); });
  });
})();
