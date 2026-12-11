(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const mb = $('.menu-btn'), mn = $('.mnav');
  const closeMenu = () => { if (mn.hidden) return; mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('menu-open'); lenis && lenis.start(); };
  mb.addEventListener('click', () => { if (mn.hidden) { mn.hidden = false; mb.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('menu-open'); lenis && lenis.stop(); } else closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); lenis ? lenis.scrollTo(t, { offset: -80 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > 60); hdr.classList.toggle('up', y > 700 && y > last + 2 && !document.documentElement.classList.contains('menu-open'));
    if (bar) bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure[data-lb],label')));
  }

  /* Großansicht */
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Anfrage */
  const form = $('#anfrage');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form), err = form.querySelector('.f-err');
    if (!d.get('name') || !d.get('tel') || !d.get('ort') || !d.get('ds')) { err.hidden = false; return; }
    err.hidden = true;
    const w = d.getAll('werk').join(', ') || '–';
    const body = `Bereiche: ${w}\nOrt: ${d.get('ort')}\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nE-Mail: ${d.get('mail') || '–'}\n\n${d.get('msg') || ''}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:gruenwerk-karst@web.de?subject=${encodeURIComponent('Gartenanfrage' + (w !== '–' ? ': ' + w : ''))}&body=${encodeURIComponent(body)}`;
  });

  /* Hero: ...werk wechselt mit dem Bild */
  const pre = $('.hw-cur'), words = JSON.parse($('.hw-pre').dataset.words), hv = $$('.hv'); let wi = 0;
  const swap = () => { const out = hv[wi]; wi = (wi + 1) % words.length; const inn = hv[wi];
    gsap.timeline()
      .to(pre, { yPercent: -110, duration: .45, ease: 'power3.in', onComplete: () => { pre.textContent = words[wi]; } })
      .fromTo(pre, { yPercent: 110 }, { yPercent: 0, duration: .7, ease: 'expo.out' });
    inn.classList.add('on'); gsap.set(inn, { zIndex: 2 }); gsap.set(out, { zIndex: 1 });
    gsap.fromTo(inn, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut', onComplete: () => { out.classList.remove('on'); gsap.set([inn, out], { clearProps: 'zIndex,clipPath' }); } });
    gsap.fromTo(inn, { scale: 1.12 }, { scale: 1, duration: 1.8, ease: 'expo.out' });
  };
  const heroIn = () => {
    gsap.from('.h1 > span', { yPercent: 60, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .12 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .35 });
    gsap.fromTo('.hero-pic', { clipPath: 'inset(100% 0% 0% 0% round 240px 240px 24px 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 240px 240px 24px 24px)', duration: 1.5, ease: 'expo.inOut', delay: .1, clearProps: 'clipPath' });
    gsap.fromTo('.hv.on', { scale: 1.2 }, { scale: 1, duration: 2.4, ease: 'expo.out', delay: .1 });
    if (!rm) setInterval(() => { if (!document.hidden) swap(); }, 2800);
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 24, opacity: 0, duration: 1, ease: 'expo.out' })
      .to('#intro img', { y: -14, opacity: 0, duration: .5, ease: 'power2.in' }, 1.2)
      .to('#intro', { opacity: 0, duration: .55, ease: 'power2.inOut' }, 1.45)
      .add(heroIn, 1.35);
  }
  if (rm) return;

  /* Werke: Karten schieben sich übereinander (Desktop), Inhalte blenden ein */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 861px)', () => {
    $$('.wk').forEach((w, i, all) => { if (i === all.length - 1) return;
      gsap.to(w.querySelector('.wk-in'), { scale: .94, opacity: .35, ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top bottom', end: 'top 90px', scrub: true } }); });
  });
  $$('.wk').forEach(w => {
    gsap.from(w.querySelectorAll('.wk-txt > *'), { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: w, start: 'top 75%' } });
    gsap.from(w.querySelectorAll('.wk-pics figure'), { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut', stagger: .08, scrollTrigger: { trigger: w, start: 'top 70%' } });
  });
  gsap.from('.lust-k', { yPercent: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.lust', start: 'top 85%' } });
  $$('.reg-in p, .jobs-cols > div, .k-list > div, .k-form, .h2-s').forEach(el => gsap.from(el, { y: 26, opacity: 0, duration: 1.05, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
