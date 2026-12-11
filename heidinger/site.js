(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* Lenis, Menü, Header */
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
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); lenis ? lenis.scrollTo(t, { offset: -10 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > 60); hdr.classList.toggle('up', y > 700 && y > last + 2 && !document.documentElement.classList.contains('menu-open'));
    if (bar) bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.fz,.st')));
  }

  /* Oberflächen: Farbmuster wählen, Bild erscheint ganz */
  const chs = $$('.ch'), sts = $$('.st-f'); let oi = 0;
  const showOb = n => { if (n === oi) return; const out = sts[oi], inn = sts[n]; oi = n;
    chs.forEach((c, j) => c.classList.toggle('on', j === n));
    gsap.killTweensOf([out, inn]); sts.forEach(f => { if (f !== out && f !== inn) { f.classList.remove('on'); gsap.set(f, { clearProps: 'clipPath,zIndex' }); } });
    inn.classList.add('on'); gsap.set(inn, { zIndex: 2 }); gsap.set(out, { zIndex: 1 });
    if (rm) { out.classList.remove('on'); return; }
    gsap.fromTo(inn, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 1, ease: 'expo.inOut', onComplete: () => { out.classList.remove('on'); gsap.set(inn, { clearProps: 'clipPath,zIndex' }); } });
  };
  chs.forEach((c, j) => { c.addEventListener('click', () => showOb(j)); if (matchMedia('(hover:hover)').matches) c.addEventListener('mouseenter', () => showOb(j)); });
  $('.st').addEventListener('click', () => window.LB && LB.open(sts.map(f => { const im = f.querySelector('img'); return { src: im.getAttribute('src'), alt: im.alt, cap: im.alt }; }), oi));

  /* Fassaden: zweite Ansicht per Tippen */
  $$('.fz').forEach(f => { f.addEventListener('click', e => { if (e.pointerType === 'mouse') return; f.classList.toggle('on'); }); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('on'); } }); });

  /* Anfrage als E-Mail */
  const form = $('#anfrage');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form), err = form.querySelector('.f-err');
    if (!d.get('thema') || !d.get('name') || !d.get('tel') || !d.get('ds')) { err.hidden = false; return; }
    err.hidden = true;
    const body = `Thema: ${d.get('thema')}\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nE-Mail: ${d.get('mail') || '–'}\nDringend, bitte Rückruf: ${d.get('eilig') ? 'ja' : 'nein'}\n\n${d.get('msg') || ''}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:kontakt@s-heidinger.de?subject=${encodeURIComponent('Anfrage: ' + d.get('thema'))}&body=${encodeURIComponent(body)}`;
  });

  /* Hero: Farbpulver-Bühne, Team wechselt */
  const pv = $$('.pv'); let pi = 0;
  const nextPv = () => { const out = pv[pi]; pi = (pi + 1) % pv.length; const inn = pv[pi];
    inn.classList.add('on'); gsap.fromTo(inn, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1.4, ease: 'expo.out' });
    gsap.to(out, { opacity: 0, duration: 1, ease: 'power2.inOut', onComplete: () => { out.classList.remove('on'); gsap.set(out, { clearProps: 'opacity' }); } }); };
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: .08, delay: .35 });
    gsap.from('.hero-side > *', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .7 });
    gsap.fromTo('.pv-stage', { clipPath: 'circle(0% at 50% 60%)' }, { clipPath: 'circle(80% at 50% 60%)', duration: 1.6, ease: 'expo.inOut' });
    gsap.fromTo('.pv.on', { scale: 1.25 }, { scale: 1, duration: 2.6, ease: 'expo.out' });
    if (!rm) setInterval(() => { if (!document.hidden) nextPv(); }, 3600);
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

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Bühne leicht mitbewegen */
  gsap.to('.pv-stage', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* Gutachter-Band */
  gsap.from('.gut-t', { yPercent: 30, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.gut', start: 'top 80%' } });

  /* Einblendungen */
  gsap.set('.sv-c', { y: 40, opacity: 0 });
  ScrollTrigger.batch('.sv-c', { start: 'top 92%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .08, clearProps: 'transform,opacity' }) });
  $$('.fz, .st, .chips li, .san-list li, .tools div, .san-pics figure, .tm-pics figure, .k-list > div, .k-form, .fz-list li, .kalk').forEach(el => gsap.from(el, { y: 26, opacity: 0, duration: 1.05, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
