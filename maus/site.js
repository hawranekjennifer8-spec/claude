(() => {
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  let seen = false; try { seen = sessionStorage.getItem('maus-intro') === '1'; } catch (e) {}
  if (seen || rm) document.documentElement.classList.add('no-intro');

  /* Anfrage-Formular (funktioniert auch ohne Animation) */
  $$('.opts').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (g.classList.contains('single')) $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b));
    else b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  }));
  const f = $('#aform');
  if (f) f.addEventListener('submit', e => {
    e.preventDefault();
    const name = f.name.value.trim(), tel = f.tel.value.trim();
    if (!name || !tel) { $('#err').textContent = 'Bitte Name und Telefonnummer angeben.'; return; }
    $('#err').textContent = '';
    const pick = q => $$(`[data-q="${q}"] [aria-pressed=true]`).map(b => b.textContent).join(', ') || '–';
    const body = `Guten Tag Herr Maus,\n\nich interessiere mich für: ${pick('what')}\nGebäude: ${pick('obj')}\nOrt: ${f.ort.value.trim() || '–'}\n\n${f.msg.value.trim()}\n\nName: ${name}\nTelefon: ${tel}\n\nVielen Dank!`;
    const href = 'mailto:info@schreinerei-maus.de?subject=' + encodeURIComponent('Anfrage über die Website: ' + pick('what')) + '&body=' + encodeURIComponent(body);
    $('#mailFb').href = href; location.href = href;
    f.hidden = true; $('#sent').hidden = false;
  });

  if (!window.gsap) { $('#intro') && $('#intro').remove(); return; }
  gsap.registerPlugin(ScrollTrigger);
  let lenis;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ lerp: .085, anchors: { offset: -70 } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }

  /* Header */
  const hdr = $('#hdr'), mbar = $('.mbar'); let last = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => {
    const y = s.scroll();
    hdr.classList.toggle('solid', y > 40);
    hdr.classList.toggle('up', y > 500 && y > last);
    if (mbar) mbar.classList.toggle('hide', y < innerHeight * .8 || y > document.body.scrollHeight - innerHeight * 1.6);
    last = y;
  }});

  /* Intro: Fensterrahmen zeichnet sich, Flügel öffnen sich */
  const heroIn = () => {
    gsap.from('.hero-txt .ln > span', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .1 });
    gsap.from('.hero-txt .label, .hero-side .lead, .hero-side .ctas, .hero-cue', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .55 });
    /* Fenster geht auf: kleiner Rahmen in der Mitte öffnet sich bis zum Bildrand */
    gsap.timeline()
      .from('.hero-win', { clipPath: 'inset(24% 34% 24% 34%)', duration: 1.7, ease: 'expo.inOut' })
      .from('.hero-win img', { scale: 1.35, duration: 2.4, ease: 'expo.out' }, 0)
      .to('.hero-frame', { opacity: 0, duration: .8, ease: 'power2.out' }, 1.3);
  };
  const intro = $('#intro');
  if (intro && !document.documentElement.classList.contains('no-intro')) {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { sessionStorage.setItem('maus-intro', '1'); } catch (e) {} } })
      .to('.i-frame rect, .i-frame path', { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: .15 })
      .to('.i-sash.l', { rotateY: -70, duration: .9, ease: 'power3.inOut' }, '-=.2')
      .to('.i-sash.r', { rotateY: 70, duration: .9, ease: 'power3.inOut' }, '<')
      .from('.i-word span, .i-word b', { yPercent: 110, duration: .9, ease: 'expo.out', stagger: .08 }, '-=.6')
      .from('.i-since', { opacity: 0, y: 10, duration: .6 }, '-=.5')
      .to(intro, { yPercent: -100, duration: 1, ease: 'expo.inOut', delay: .35 })
      .add(heroIn, '-=.55');
  } else { intro && intro.remove(); heroIn(); }

  if (rm) return;
  const mm = gsap.matchMedia();

  /* Hero: Blick durchs Fenster – Rahmen öffnet sich beim Scrollen */
  mm.add('(min-width: 781px)', () => {
    gsap.to('#heroWin', { clipPath: 'inset(7% 7% 7% 7%)', ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('#heroWin img', { scale: 1.16, yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-txt, .hero-side', { yPercent: -30, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  });

  /* Zähler */
  $$('[data-count]').forEach(el => {
    const n = +el.dataset.count, o = { v: n - 77 };
    gsap.to(o, { v: n, duration: 1.8, ease: 'expo.out', onUpdate: () => el.textContent = Math.round(o.v), scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  /* Überschriften & Reveals */
  $$('.split').forEach(h => gsap.from(h, { y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
  $$('.rv').forEach(el => gsap.from(el, { y: 36, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  gsap.fromTo('.about-pic img', { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.about', scrub: true } });
  gsap.from('.svc', { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.svc-grid', start: 'top 85%' } });

  /* Fenster-Galerie: horizontal */
  mm.add('(min-width: 781px)', () => {
    const tr = $('#gTrack');
    const dist = () => tr.scrollWidth - innerWidth + 80;
    gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.gallery', pin: true, start: 'top top', end: () => '+=' + dist(), scrub: .6, invalidateOnRefresh: true } });
    $$('.g-frame img').forEach(i => gsap.to(i, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.gallery', start: 'top top', end: () => '+=' + dist(), scrub: true } }));
  });
  mm.add('(max-width: 780px)', () => {
    $('#gTrack').style.cssText = 'width:auto;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch';
    $$('.g-item').forEach(i => i.style.scrollSnapAlign = 'center');
    $('#gTrack').setAttribute('data-lenis-prevent', '');
  });

  /* Ablauf: Linie füllt sich */
  gsap.to('#stepFill', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#steps', start: 'top 70%', end: 'bottom 60%', scrub: true } });
  gsap.from('.step-list li', { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '#steps', start: 'top 85%' } });

  /* Einbauschrank: Schiebetüren öffnen sich */
  gsap.timeline({ scrollTrigger: { trigger: '.einbau', pin: '.e-pin', start: 'top top', end: '+=140%', scrub: .7 } })
    .to('.e-txt', { opacity: 0, y: -40, duration: .3 })
    .to('.e-doors .l', { xPercent: -100, duration: 1, ease: 'power2.inOut' }, '<.1')
    .to('.e-doors .r', { xPercent: 100, duration: 1, ease: 'power2.inOut' }, '<')
    .from('.e-inside img', { scale: 1.2, duration: 1.1, ease: 'power2.out' }, '<');
})();
