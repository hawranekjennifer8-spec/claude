/* Grundfunktionen: ruhiges Scrollen, Menü, Galerie, Anfrage per E-Mail */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (!RM) { lenis = new Lenis({ lerp: .09, anchors: { offset: -72 } }); window.__lenis = lenis; lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  const hdr = $('.hdr'); const sc = () => hdr.classList.toggle('sc', scrollY > 10); addEventListener('scroll', sc, { passive: true }); sc();
  const mb = $('.menu-btn'), mn = $('.mnav');
  const setMenu = o => { mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); mn.hidden = !o; lenis && (o ? lenis.stop() : lenis.start()); document.documentElement.style.overflow = o ? 'hidden' : ''; };
  mb.onclick = () => setMenu(mb.getAttribute('aria-expanded') !== 'true');
  $$('a', mn).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mn.hidden) setMenu(false); });
  // Galerien
  const groups = {};
  $$('[data-g]').forEach(b => { const im = $('img', b); (groups[b.dataset.g] ||= []).push(b); b.onclick = () => LB.open(groups[b.dataset.g].map(x => ({ src: $('img', x).getAttribute('src'), alt: $('img', x).alt, cap: x.dataset.c || '' })), groups[b.dataset.g].indexOf(b)); });
  // Wischleiste
  $$('.strip').forEach(s => { const r = $('.strip-r', s), go = d => r.scrollBy({ left: d * r.clientWidth * .8, behavior: 'smooth' }); $('.st-p', s).onclick = () => go(-1); $('.st-n', s).onclick = () => go(1); });
  // Einblenden
  if (!RM) $$('[data-in]').forEach(el => gsap.from(el.dataset.in === 'k' ? el.children : el, { y: 36, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: el, start: 'top 86%' } }));
  if (!RM) gsap.from('.h1 .ln>span', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .1 });
  // Anfrage öffnet das eigene E-Mail-Programm
  const f = $('#form');
  f.addEventListener('submit', e => { e.preventDefault(); const er = $('.err', f), d = new FormData(f);
    if (!d.get('Name').trim() || !(d.get('Telefon').trim() || d.get('E-Mail').trim())) { er.textContent = 'Bitte geben Sie Ihren Namen und eine Telefonnummer oder E-Mail-Adresse an.'; return; }
    er.textContent = ''; const b = [...d].filter(([, v]) => v.trim()).map(([k, v]) => k + ': ' + v).join('\n');
    location.href = 'mailto:' + f.dataset.to + '?subject=' + encodeURIComponent('Anfrage: ' + (d.get('Thema') || 'Projekt')) + '&body=' + encodeURIComponent(b); });
})();
