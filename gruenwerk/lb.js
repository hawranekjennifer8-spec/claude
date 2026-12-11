/* Großansicht (Lightbox) mit Wischen, Pfeilen und Tastatur */
(() => {
  const el = document.createElement('div');
  el.className = 'lb'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Bildansicht');
  el.innerHTML = '<button class="lb-x" type="button" aria-label="Schließen">×</button><button class="lb-p" type="button" aria-label="Vorheriges Bild">‹</button><figure class="lb-f"><img alt=""><figcaption></figcaption></figure><button class="lb-n" type="button" aria-label="Nächstes Bild">›</button>';
  document.body.appendChild(el);
  const img = el.querySelector('img'), cap = el.querySelector('figcaption');
  let list = [], i = 0, last = null;
  const show = () => { const it = list[i]; img.src = it.src; img.alt = it.alt || ''; cap.textContent = (it.cap ? it.cap + ' · ' : '') + (i + 1) + ' / ' + list.length;
    img.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' }); };
  const go = d => { i = (i + d + list.length) % list.length; show(); };
  const close = () => { el.hidden = true; document.documentElement.classList.remove('lb-open'); window.__lenis && window.__lenis.start(); last && last.focus(); };
  window.LB = { open(l, k) { list = l; i = k || 0; last = document.activeElement; el.hidden = false; document.documentElement.classList.add('lb-open'); window.__lenis && window.__lenis.stop(); show(); el.querySelector('.lb-x').focus(); } };
  el.querySelector('.lb-x').onclick = close; el.querySelector('.lb-p').onclick = () => go(-1); el.querySelector('.lb-n').onclick = () => go(1);
  el.addEventListener('click', e => { if (e.target === el) close(); });
  addEventListener('keydown', e => { if (el.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
  let x0 = null; el.addEventListener('pointerdown', e => x0 = e.clientX); el.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); });
})();
