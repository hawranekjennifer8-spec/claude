(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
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
    hdr.classList.toggle('solid', y > 40); hdr.classList.toggle('up', y > 700 && y > last + 2 && !document.documentElement.classList.contains('menu-open'));
    bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure[data-lb],.pick label')));
  }

  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent.trim().replace(/\s+/g, ' ') : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  const form = $('#anfrage');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form), err = form.querySelector('.f-err'), l = d.getAll('leistung');
    if (!l.length || !d.get('name') || !d.get('tel') || !d.get('ds')) { err.hidden = false; return; }
    err.hidden = true;
    const body = `Anfrage über die Website\n\nLeistungen: ${l.join(', ')}\nObjekt: ${d.get('objekt') || '–'}\nOrt / Stadtteil: ${d.get('ort') || '–'}\nWunschzeitraum: ${d.get('wann') || '–'}\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\n\n${d.get('msg') || ''}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:info@jungundsohn.de?subject=${encodeURIComponent('Anfrage: ' + l.join(', '))}&body=${encodeURIComponent(body)}`;
  });

  /* Hero: die zweite Hälfte von Frankfurt wird gestrichen */
  const strokes = $$('.strokes path'), hero = $('.hero');
  strokes.forEach(p => { p.style.strokeDasharray = 980; p.style.strokeDashoffset = 980; });
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .1, delay: .1 });
    gsap.from('.hero-in .eyebrow, .hero-in .ctas', { y: 18, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .4 });
    gsap.timeline({ scrollTrigger: { trigger: '.stage', start: 'top 75%' }, delay: .4 })
      .from('.stage', { clipPath: 'inset(6% 4% 6% 4% round 16px)', duration: 1.2, ease: 'expo.out' })
      .to({}, { duration: .7 })
      .to(strokes, { strokeDashoffset: 0, duration: .85, ease: 'power2.inOut', stagger: .8 })
      .add(() => { hero.classList.add('done'); rp.hidden = false; }, '-=.3');
  };
  const rp = $('.replay');
  rp.addEventListener('click', () => { hero.classList.remove('done'); gsap.killTweensOf(strokes); gsap.set(strokes, { strokeDashoffset: 980 }); gsap.to(strokes, { strokeDashoffset: 0, duration: .85, ease: 'power2.inOut', stagger: .8, delay: .5, onComplete: () => hero.classList.add('done') }); });
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); strokes.forEach(p => p.style.strokeDashoffset = 0); hero.classList.add('done'); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { scale: .8, opacity: 0, duration: 1, ease: 'expo.out' })
      .to('#intro img', { opacity: 0, duration: .45, ease: 'power2.in' }, 1.2)
      .to('#intro', { opacity: 0, duration: .5 }, 1.4)
      .add(heroIn, 1.3);
  }
  if (rm) return;

  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Zahlen zählen hoch */
  $$('.num').forEach(n => { const to = +n.dataset.n, from = to > 1000 ? 1800 : 0, o = { v: from };
    gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 90%' }, onUpdate: () => n.textContent = Math.round(o.v) }); });
  /* Farbfelder streichen sich ein */
  ScrollTrigger.batch('.pt', { start: 'top 88%', onEnter: els => els.forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 140)) });
  /* Zeitstrahl */
  gsap.to('.tl', { '--tl': '100%', ease: 'none', scrollTrigger: { trigger: '.tl', start: 'top 80%', end: 'bottom 60%', scrub: 1 } });

  const y = gsap.utils.toArray('.w-list li, .nums > div, .pt, .r, .tl li, .team-txt > p, .kt-list > div, .k-form');
  gsap.set(y, { y: 30, opacity: 0 });
  ScrollTrigger.batch(y, { start: 'top 94%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .06, clearProps: 'transform,opacity' }) });
  gsap.fromTo('.team-pic img', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.team-pic', start: 'top bottom', end: 'bottom top', scrub: 1 } });

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
