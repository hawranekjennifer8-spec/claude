(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desk = matchMedia('(min-width: 781px)').matches;
  gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -60 }); } }));
  }

  const hdr = $('.hdr'), mbar = $('.mbar'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > 40); hdr.classList.toggle('up', y > 500 && y > last);
    if (bar) bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`;
    if (mbar) mbar.classList.toggle('hide', y < innerHeight * .8 || y > document.documentElement.scrollHeight - innerHeight * 1.6);
    last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Cursor */
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    $$('a,button,label').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('big')); el.addEventListener('mouseleave', () => cur.classList.remove('big')); });
  }

  /* Formular */
  const form = $('#orderForm');
  if (form) form.addEventListener('submit', e => { e.preventDefault(); const d = new FormData(form);
    if (!d.get('name')) { form.name.focus(); form.name.setAttribute('aria-invalid', 'true'); return; }
    const body = `Anliegen: ${d.get('art')}\nFür wann: ${d.get('wann') || '-'}\n\n${d.get('msg') || ''}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel') || '-'}`;
    location.href = `mailto:goebelsbackstube@t-online.de?subject=${encodeURIComponent('Vorbestellung: ' + d.get('art'))}&body=${encodeURIComponent(body)}`; });

  /* Sortiment Hover-Reveal */
  const peek = $('#peek');
  $$('#shelf li').forEach((li, i) => { const b = li.querySelector('button'); if (i === 0) li.classList.add('on');
    const go = () => { $$('#shelf li').forEach(x => x.classList.toggle('on', x === li)); if (!peek) return;
      gsap.to(peek, { opacity: 0, scale: 1.04, duration: .2, onComplete: () => { peek.src = b.dataset.img; peek.onload = () => gsap.to(peek, { opacity: 1, scale: 1, duration: .6, ease: 'expo.out' }); } }); };
    b.addEventListener('mouseenter', go); b.addEventListener('focus', go); b.addEventListener('click', go); });

  $$('[data-count]').forEach(el => { const n = +el.dataset.count, o = { v: n - 80 };
    gsap.to(o, { v: n, duration: 1.8, ease: 'expo.out', onUpdate: () => el.textContent = Math.round(o.v), scrollTrigger: { trigger: el, start: 'top 90%' } }); });

  /* Brot-Ballett */
  const breads = $$('.bb:not(.back)');
  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: .12 });
    gsap.from('.hero .tag, .hero .lead, .hero .ctas, .cue', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .35 });
    breads.forEach((b, i) => {
      gsap.fromTo(b, { xPercent: -50, yPercent: -50, scale: .2, opacity: 0, rotate: 0 }, { scale: 1, opacity: 1, rotate: b.style.getPropertyValue('--r'), duration: 1.6, ease: 'expo.out', delay: .1 + i * .07 });
      if (!rm) gsap.to(b, { y: '+=' + (10 + (i % 3) * 6), duration: 2.4 + (i % 4) * .5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.8 });
    });
  };
  const intro = $('#intro');
  if (intro && !document.documentElement.classList.contains('no-intro') && !rm) {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { sessionStorage.setItem('goe-intro', '1'); } catch (e) {} } })
      .from('#intro img', { scale: .75, opacity: 0, rotate: -5, duration: 1.1, ease: 'expo.out' })
      .from('.i-since span', { yPercent: 110, duration: .8, ease: 'expo.out' }, '-=.6')
      .to(intro, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', delay: .35 })
      .add(heroIn, '-=.65');
  } else { intro && intro.remove(); heroIn(); }

  if (rm) return;

  /* Maus-Parallax nach Tiefe */
  if (desk) {
    const depth = b => b.classList.contains('d1') ? 38 : b.classList.contains('d2') ? 22 : 10;
    const qs = breads.map(b => [gsap.quickTo(b, 'x', { duration: 1.2, ease: 'power3' }), gsap.quickTo(b, 'rotationY', { duration: 1.2, ease: 'power3' })]);
    $('.hero').addEventListener('mousemove', e => { const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      breads.forEach((b, i) => { qs[i][0](-nx * depth(b)); }); });
  }
  /* Scroll: Brote fliegen auseinander */
  breads.forEach((b, i) => { const x = parseFloat(b.style.getPropertyValue('--x')) - 50, y = parseFloat(b.style.getPropertyValue('--y')) - 50;
    gsap.to(b, { xPercent: -50 + x * 3.2, yPercent: -50 + y * 3.2 - 40, rotate: '+=' + (i % 2 ? 40 : -40), ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } }); });
  gsap.to('.hero-c', { scale: .86, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });

  const mm = gsap.matchMedia();
  mm.add('(min-width: 781px)', () => {
    /* Ein Tag – gepinnt, Uhr läuft von 06:15 bis 18:00 */
    const steps = $$('.day-steps li'), figs = $$('.day-right figure'), clk = $('#clk'); let cur = 0;
    ScrollTrigger.create({ trigger: '.day', start: 'top top', end: '+=300%', pin: '.day-pin', scrub: true,
      onUpdate: s => { const p = s.progress, m = Math.round(375 + p * (1080 - 375)); clk.textContent = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(Math.floor(m % 60 / 5) * 5).padStart(2, '0');
        const k = Math.min(steps.length - 1, Math.floor(p * steps.length * .999)); if (k !== cur) { cur = k; steps.forEach((x, i) => x.classList.toggle('on', i === k)); figs.forEach((x, i) => x.classList.toggle('on', i === k)); } } });
    /* Chronik horizontal */
    const yrs = $('#years'), dist = () => yrs.scrollWidth - innerWidth + 60;
    gsap.to(yrs, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.chron', start: 'top top', end: () => '+=' + dist(), pin: '.chron-pin', scrub: 1, invalidateOnRefresh: true } });
    gsap.fromTo('.peek', { yPercent: 12, rotate: 6 }, { yPercent: -12, rotate: -3, ease: 'none', scrollTrigger: { trigger: '.sort', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.h2').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
  gsap.from('.receipt li', { x: -30, opacity: 0, duration: .8, ease: 'expo.out', stagger: .14, scrollTrigger: { trigger: '.receipt', start: 'top 80%' } });
  gsap.from('.deal', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.deals', start: 'top 82%' } });
  gsap.from('.visit-pic', { rotate: -10, y: 80, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.visit', start: 'top 75%' } });
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
