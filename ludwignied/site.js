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
  const sel = $('select[name=thema]');
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); if (a.dataset.thema && sel) sel.value = a.dataset.thema; lenis ? lenis.scrollTo(t, { offset: -10 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > 60); hdr.classList.toggle('up', y > 700 && y > last + 2 && !document.documentElement.classList.contains('menu-open'));
    if (bar) bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.dt')));
  }

  /* Werkverzeichnis: zwei Welten */
  const tabs = $$('.sw-b'), ind = $('.sw-i'), panels = $$('.panel');
  const moveInd = b => { ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`; };
  tabs.forEach((b, i) => b.addEventListener('click', () => {
    if (b.classList.contains('on')) return;
    tabs.forEach((t, j) => { t.classList.toggle('on', j === i); t.setAttribute('aria-selected', j === i); });
    moveInd(b);
    panels.forEach((p, j) => p.hidden = j !== i);
    if (!rm) gsap.fromTo($$('.wk, .p-lead', panels[i]), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .05, clearProps: 'transform,opacity' });
    ScrollTrigger.refresh();
  }));
  moveInd(tabs[0]); addEventListener('resize', () => moveInd($('.sw-b.on')));
  $$('.wk-b').forEach(b => b.addEventListener('click', () => window.LB && LB.open(JSON.parse(b.dataset.set), 0)));

  /* Im Detail: Kreis öffnet sich dort, wo man hinzeigt */
  $$('.dt').forEach(f => {
    const m = f.querySelector('.dt-m');
    f.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); f.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100) + '%'); f.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100) + '%'); });
    f.addEventListener('click', e => { if (e.pointerType === 'mouse') return; f.classList.toggle('on'); });
    f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('on'); } });
  });

  /* Anfrage als E-Mail */
  const form = $('#anfrage');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form), err = form.querySelector('.f-err');
    if (!d.get('thema') || !d.get('name') || !d.get('tel') || !d.get('ds')) { err.hidden = false; return; }
    err.hidden = true;
    const body = `Bereich: ${d.get('thema')}\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nE-Mail: ${d.get('mail') || '–'}\nAufmaßtermin gewünscht: ${d.get('aufmass') ? 'ja' : 'nein'}\n\n${d.get('msg') || ''}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:info@ludwig-nied.de?subject=${encodeURIComponent('Anfrage: ' + d.get('thema'))}&body=${encodeURIComponent(body)}`;
  });

  /* Hero: die Türen der Nussbaum-Kommode öffnen sich */
  const doors = $('.doors');
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .1 });
    gsap.from('.hero-txt .tag, .hero-txt .lead, .hero-txt .ctas', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .3 });
    gsap.fromTo('.hero-m', { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', delay: .1 });
    gsap.fromTo('.hero-m img', { scale: 1.2 }, { scale: 1, duration: 2.4, ease: 'expo.out', delay: .1 });
    gsap.from('.hero-f figcaption', { opacity: 0, y: 10, duration: 1, ease: 'expo.out', delay: 1.1 });
  };
  if (rm || document.documentElement.classList.contains('no-intro')) { doors && doors.classList.add('gone'); if (!rm) heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ delay: .5, onComplete: () => { doors.classList.add('gone'); lenis && lenis.start(); } })
      .to('.door-l', { xPercent: -1.2, duration: .35, ease: 'power2.out' })
      .to('.door-r', { xPercent: 1.2, duration: .35, ease: 'power2.out' }, '<')
      .to('.door-l', { rotateY: -104, duration: 1.7, ease: 'expo.inOut' }, '+=.05')
      .to('.door-r', { rotateY: 104, duration: 1.7, ease: 'expo.inOut' }, '<')
      .to(doors, { backgroundColor: 'rgba(22,19,15,0)', duration: 1.1, ease: 'power2.inOut' }, '<.4')
      .add(heroIn, '<.55');
  }
  if (rm) return;

  /* Hero-Foto beim Scrollen */
  gsap.to('.hero-m img', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* Überschriften Wort für Wort */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.15, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  /* Zahlen */
  $$('[data-n]').forEach(b => { const n = +b.dataset.n, o = { v: +(b.dataset.from || 0) }; gsap.to(o, { v: n, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 90%' }, onUpdate: () => b.textContent = Math.round(o.v) }); });

  /* Karten und Details */
  gsap.set('#p-buero .wk', { y: 40, opacity: 0 });
  ScrollTrigger.batch('#p-buero .wk', { start: 'top 94%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .08, clearProps: 'transform,opacity' }) });
  $$('.dt').forEach(f => gsap.from(f.querySelector('.dt-m'), { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 88%' } }));

  /* Zeichnung entsteht beim Scrollen */
  const paths = $$('.plan path');
  paths.forEach(p => { const L = p.getTotalLength(); if (!p.closest('.dim')) gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); });
  gsap.timeline({ scrollTrigger: { trigger: '.plan', start: 'top 80%', end: 'bottom 55%', scrub: 1 } })
    .to($$('.pl path'), { strokeDashoffset: 0, ease: 'none', stagger: .12 })
    .to($$('.gh path'), { strokeDashoffset: 0, ease: 'none', stagger: .05 })
    .from('.plan .dim, .plan text', { opacity: 0, ease: 'none' });
  gsap.from('.steps li', { y: 26, opacity: 0, duration: 1, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.steps', start: 'top 85%' } });

  $$('.facts-in > div, .tips li, .k-list > div, .k-form').forEach(el => gsap.from(el, { y: 26, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 94%' } }));

  document.fonts && document.fonts.ready.then(() => { moveInd($('.sw-b.on')); ScrollTrigger.refresh(); });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
