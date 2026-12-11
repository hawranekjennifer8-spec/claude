(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* Lenis, Menü, Header */
  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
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
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure,.cmp')));
  }

  /* Großansicht */
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Vorher – Nachher */
  const cmp = $('.cmp'), rng = $('.cmp-r');
  const setP = v => cmp.style.setProperty('--p', v + '%');
  rng.addEventListener('input', () => setP(rng.value));

  /* Leistungen: immer genau ein Bild */
  const ixL = $$('.ix-list li'), ixF = $$('.ix-f'); let ixI = 0;
  const ixShow = n => { if (n === ixI) return; const out = ixF[ixI], inn = ixF[n]; ixI = n;
    ixL.forEach((l, j) => l.classList.toggle('on', j === n));
    gsap.killTweensOf([out, inn, inn.querySelector('img')]);
    ixF.forEach(f => { if (f !== out && f !== inn) { f.classList.remove('on'); gsap.set(f, { clearProps: 'zIndex,clipPath' }); } });
    inn.classList.add('on'); gsap.set(inn, { zIndex: 2 }); gsap.set(out, { zIndex: 1 });
    if (rm) { out.classList.remove('on'); return; }
    gsap.fromTo(inn, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .85, ease: 'expo.inOut', onComplete: () => { out.classList.remove('on'); gsap.set(inn, { clearProps: 'zIndex' }); } });
    gsap.fromTo(inn.querySelector('img'), { scale: 1.1 }, { scale: 1, duration: 1.3, ease: 'expo.out' });
  };
  ixL.forEach((l, j) => { const b = l.querySelector('button'); b.addEventListener('click', () => ixShow(j)); if (matchMedia('(hover:hover)').matches) b.addEventListener('mouseenter', () => ixShow(j)); });

  /* Anfrage als E-Mail */
  const form = $('#anfrage');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form), err = form.querySelector('.f-err');
    if (!d.get('thema') || !d.get('name') || !d.get('tel') || !d.get('ds')) { err.hidden = false; return; }
    err.hidden = true;
    const body = `Vorhaben: ${d.get('thema')}\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nE-Mail: ${d.get('mail') || '–'}\nVor-Ort-Termin gewünscht: ${d.get('vorort') ? 'ja' : 'nein'}\n\n${d.get('msg') || ''}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:gartentraum.bolkart@online.de?subject=${encodeURIComponent('Anfrage: ' + d.get('thema'))}&body=${encodeURIComponent(body)}`;
  });

  /* Hero: Mosaik wird Stein für Stein gesetzt, dann öffnet sich das echte Pflaster */
  const svg = $('.m-stones'), NS = 'http://www.w3.org/2000/svg', stones = [];
  const tones = ['#D9D3C4', '#CFC8B6', '#E4DFD3', '#BDB6A5', '#5B5D58', '#6B6C66', '#4A4C47'];
  const C = 300; let ring = 0;
  for (let r = 10; r < 300; r += 18.5, ring++) {
    const n = Math.max(5, Math.round(2 * Math.PI * r / 18.5)), dark = ring % 3 === 2;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + ring * .37, s = 14 + ((k * 7 + ring * 3) % 4);
      const g = document.createElementNS(NS, 'g'), el = document.createElementNS(NS, 'rect');
      g.setAttribute('transform', `translate(${(C + r * Math.cos(a)).toFixed(1)} ${(C + r * Math.sin(a)).toFixed(1)}) rotate(${(a * 180 / Math.PI).toFixed(1)})`);
      el.setAttribute('x', -s / 2); el.setAttribute('y', -s / 2); el.setAttribute('width', s); el.setAttribute('height', s); el.setAttribute('rx', 4);
      el.setAttribute('fill', dark ? tones[4 + (k % 3)] : tones[(k + ring) % 4]);
      g.appendChild(el); svg.appendChild(g); stones.push(el);
    }
  }
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .1 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .45 });
    const mob = innerWidth <= 860;
    const tl = gsap.timeline(mob ? { scrollTrigger: { trigger: '.mosaic', start: 'top 80%' } } : { delay: .25 });
    tl.from(stones, { scale: 0, opacity: 0, svgOrigin: '0 0', duration: .5, ease: 'back.out(2.2)', stagger: { each: 2.2 / stones.length } })
      .to('.m-photo', { clipPath: 'circle(72% at 50% 50%)', duration: 1.6, ease: 'expo.inOut' }, '+=.35')
      .fromTo('.m-photo img', { scale: 1.18 }, { scale: 1, duration: 2.4, ease: 'expo.out' }, '<')
      .set(svg, { opacity: 0 })
      .to('.mosaic figcaption', { opacity: 1, duration: .8, ease: 'expo.out' }, '-=1.4');
  };
  const intro = $('#intro');
  const done = () => { gsap.set('.m-photo', { clipPath: 'none' }); gsap.set(svg, { opacity: 0 }); gsap.set('.mosaic figcaption', { opacity: 1 }); };
  if (rm) { intro && intro.remove(); done(); }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro img', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out' })
      .to('#intro img', { y: -14, opacity: 0, duration: .55, ease: 'power2.in' }, 1.3)
      .to('#intro', { opacity: 0, duration: .6, ease: 'power2.inOut' }, 1.55)
      .add(heroIn, 1.45);
  }
  if (rm) return;

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Zahlen */
  $$('[data-n]').forEach(b => { const n = +b.dataset.n, o = { v: 0 }; gsap.to(o, { v: n, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 90%' }, onUpdate: () => b.textContent = Math.round(o.v) }); });

  /* Regler zeigt beim Reinscrollen kurz, was er kann */
  const pv = { v: 50 };
  ScrollTrigger.create({ trigger: cmp, start: 'top 70%', once: true, onEnter: () =>
    gsap.timeline({ onUpdate: () => { setP(pv.v); rng.value = pv.v; } }).to(pv, { v: 82, duration: 1, ease: 'power3.inOut' }).to(pv, { v: 22, duration: 1.3, ease: 'power3.inOut' }).to(pv, { v: 50, duration: 1, ease: 'power3.inOut' }) });
  gsap.from(cmp, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: cmp, start: 'top 88%' } });

  /* Naturstein: Kreise rollen ein */
  $$('.trio figure').forEach((f, i) => gsap.from(f.querySelector('img'), { scale: .6, rotate: -40, opacity: 0, duration: 1.5, ease: 'expo.out', delay: i * .12, scrollTrigger: { trigger: '.trio', start: 'top 82%' } }));
  gsap.from('.trio figcaption', { y: 16, opacity: 0, duration: 1, ease: 'expo.out', stagger: .12, delay: .5, scrollTrigger: { trigger: '.trio', start: 'top 82%' } });

  /* Ablauf: Linie wächst, Punkte setzen sich */
  const steps = $('.steps');
  gsap.fromTo(steps, { '--s': 0 }, { '--s': 1, ease: 'none', scrollTrigger: { trigger: steps, start: 'top 80%', end: 'bottom 55%', scrub: true } });
  gsap.from('.steps li', { y: 28, opacity: 0, duration: 1, ease: 'expo.out', stagger: .14, scrollTrigger: { trigger: steps, start: 'top 82%' } });
  gsap.from('.machine', { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.machine', start: 'top 88%' } });

  $$('.facts-in > div, .vn-txt, .ix-stage, .ix-list li, .k-list > div, .k-form').forEach(el => gsap.from(el, { y: 26, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
