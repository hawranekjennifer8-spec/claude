(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }); window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const mb = $('.menu-btn'), mn = $('.mnav');
  const closeMenu = () => { if (mn.hidden) return; mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('menu-open'); lenis && lenis.start(); };
  mb.addEventListener('click', () => { if (mn.hidden) { mn.hidden = false; mb.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('menu-open'); lenis && lenis.stop(); } else closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); lenis ? lenis.scrollTo(t, { offset: -20 }) : t.scrollIntoView({ behavior: 'smooth' }); }));

  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > 60); hdr.classList.toggle('up', y > 700 && y > last + 2 && !document.documentElement.classList.contains('menu-open'));
    if (bar) bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure,.panel')));
  }

  /* Hero-Triptychon: antippen öffnet, erneut antippen = groß; wischen wechselt */
  const panels = $$('.panel'); let k = 0, auto = null;
  panels.forEach(p => { const v = p.querySelector('.p-lab').cloneNode(true); v.className = 'p-vert'; v.setAttribute('aria-hidden', 'true'); p.appendChild(v); });
  const triList = panels.map(p => { const im = p.querySelector('img'); return { src: im.getAttribute('src'), alt: im.alt, cap: p.querySelector('.p-lab').lastChild.textContent.trim() }; });
  const setP = i => { k = (i + panels.length) % panels.length; panels.forEach((p, j) => { p.classList.toggle('on', j === k); p.setAttribute('aria-expanded', j === k); }); };
  const stop = () => { clearInterval(auto); auto = null; };
  panels.forEach((p, i) => p.addEventListener('click', () => { if (moved) return; stop(); if (i === k) window.LB && LB.open(triList, i); else setP(i); }));
  let x0 = null, moved = false; const tri = $('#tri');
  tri.addEventListener('pointerdown', e => { x0 = e.clientX; moved = false; });
  tri.addEventListener('pointermove', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 10) moved = true; });
  tri.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) { stop(); setP(k + (dx < 0 ? 1 : -1)); } setTimeout(() => moved = false, 0); });
  tri.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { stop(); setP(k + 1); panels[k].focus(); } if (e.key === 'ArrowLeft') { stop(); setP(k - 1); panels[k].focus(); } });
  if (!rm) auto = setInterval(() => { if (!document.hidden) setP(k + 1); }, 4500);

  /* Karte: Tabs */
  const tabs = $$('.tab');
  const showTab = t => { tabs.forEach(x => { const on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
    if (!rm) gsap.fromTo('#' + t.getAttribute('aria-controls') + ' .menu > div', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'expo.out', stagger: .05 }); ScrollTrigger.refresh(); };
  tabs.forEach((t, i) => { t.addEventListener('click', () => showTab(t)); t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; n.focus(); showTab(n); } }); });
  tabs.forEach((t, i) => t.tabIndex = i ? -1 : 0);

  /* Feinkost-Leiste */
  const strip = $('#fkStrip');
  let down = false, xs = 0, s0 = 0, mv = false;
  strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; mv = false; xs = e.clientX; s0 = strip.scrollLeft; strip.classList.add('drag'); });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - xs; if (Math.abs(dx) > 6) mv = true; strip.scrollLeft = s0 - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; strip.classList.remove('drag'); setTimeout(() => mv = false, 0); });
  strip.addEventListener('click', e => { if (mv) { e.preventDefault(); e.stopPropagation(); } }, true);
  const step = () => (strip.querySelector('figure')?.offsetWidth || 300) + 20;
  $('#fkPrev').onclick = () => strip.scrollBy({ left: -step(), behavior: 'smooth' });
  $('#fkNext').onclick = () => strip.scrollBy({ left: step(), behavior: 'smooth' });

  /* Galerien: antippen = Großansicht */
  const gal = sel => { const fs = $$(sel); if (!fs.length) return; const list = fs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent : im.alt }; });
    fs.forEach((f, i) => { f.style.cursor = 'zoom-in'; f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', (list[i].cap || 'Bild') + ' – groß ansehen');
      f.addEventListener('click', () => window.LB && LB.open(list, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); }); };
  gal('.strip figure'); gal('.vino-pics figure'); gal('.tl .ph'); gal('.cat-grid figure'); gal('.besuch-pics figure'); gal('.karte-pic'); gal('.regal'); gal('.vino-hero');

  /* Intro + Animationen */
  const heroIn = () => {
    gsap.from('.panel', { yPercent: 18, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: .12 });
    gsap.from('.h1 .ln > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .25 });
    gsap.from('.hero .tag, .hero .lead, .hero .ctas, .stars, .hint', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .45 });
  };
  const intro = $('#intro');
  if (rm || document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); if (!rm) heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { 0; } catch (e) {} } })
      .from('#intro img', { scale: .86, opacity: 0, duration: 1.1, ease: 'expo.out' })
      .to('#intro .curtain', { scaleY: 1, duration: .8, ease: 'expo.inOut' }, 1.2)
      .to('#intro img', { opacity: 0, y: -24, duration: .5, ease: 'power2.in' }, 1.25)
      .set('#intro .curtain', { transformOrigin: 'top' })
      .to('#intro', { backgroundColor: 'transparent', duration: 0 }, 2)
      .to('#intro .curtain', { scaleY: 0, duration: .9, ease: 'expo.inOut' }, 2)
      .add(heroIn, 2.15);
  }

  if (!rm) {
    $$('.h2, .sec-lead, .caffe-txt > p, .cups li, .feiern-txt > p, .vino-txt > p, .visit > *, .quote-band p').forEach(el => gsap.from(el, { y: 34, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    gsap.from('.signora', { y: 60, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.caffe', start: 'top 70%' } });
    gsap.from('.caffe-logo', { scale: .9, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.caffe-logo', start: 'top 85%' } });
    gsap.fromTo('.regal img', { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.regal', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.vino-hero img', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.vino-hero', start: 'top bottom', end: 'bottom top', scrub: true } });
    $$('.tl-i').forEach(el => { gsap.from(el.querySelector('.ph'), { clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 82%' } }); gsap.from(el.querySelector('div'), { x: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 82%' } }); });
    gsap.from('.cat-grid figure', { scale: .9, opacity: 0, duration: 1, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.cat-grid', start: 'top 82%' } });
    $$('.strip figure, .vino-pics figure, .besuch-pics figure, .karte-pic').forEach(el => gsap.from(el, { clipPath: 'inset(10% 10% 10% 10%)', opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
  }
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();

/* Mobil: Punkte-Navigation für Wisch-Leisten */
(() => { ['.strip'].forEach(sel => document.querySelectorAll(sel).forEach(rail => {
  const items = [...rail.children]; if (items.length < 2) return;
  const nav = document.createElement('div'); nav.className = 'rdots'; nav.setAttribute('aria-hidden', 'true');
  items.forEach((it, i) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.addEventListener('click', () => rail.scrollTo({ left: it.offsetLeft - items[0].offsetLeft, behavior: 'smooth' })); nav.appendChild(b); });
  rail.after(nav); const bs = [...nav.children];
  const upd = () => { const x = rail.scrollLeft; let k = 0, d = 1e9; items.forEach((it, i) => { const dd = Math.abs(it.offsetLeft - items[0].offsetLeft - x); if (dd < d) { d = dd; k = i; } }); bs.forEach((b, i) => b.classList.toggle('on', i === k)); };
  rail.addEventListener('scroll', upd, { passive: true }); upd();
})); })();
