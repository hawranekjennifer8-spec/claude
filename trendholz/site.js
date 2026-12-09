(() => {
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  let seen = false; try { seen = sessionStorage.getItem('th-intro') === '1'; } catch (e) {}
  if (seen || rm) document.documentElement.classList.add('no-intro');

  /* Leistungen: Akkordeon */
  $$('.ac').forEach(a => $('.ac-h', a).addEventListener('click', () => {
    const open = !a.classList.contains('open');
    $$('.ac').forEach(x => { x.classList.toggle('open', x === a && open); $('.ac-h', x).setAttribute('aria-expanded', x === a && open); });
    setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 850);
  }));

  /* Anfrage */
  $$('.opts').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); }));
  const f = $('#aform');
  f.addEventListener('submit', e => {
    e.preventDefault();
    const name = f.name.value.trim(), tel = f.tel.value.trim();
    if (!name || !tel) { $('#err').textContent = 'Bitte Name und Telefonnummer angeben.'; return; }
    $('#err').textContent = '';
    const pick = $$('[data-q="was"] [aria-pressed=true]').map(b => b.textContent).join(', ') || '–';
    const body = `Guten Tag Herr Schmidgunst,\n\nich interessiere mich für: ${pick}\nOrt: ${f.ort.value.trim() || '–'}\n\n${f.msg.value.trim()}\n\nName: ${name}\nTelefon: ${tel}\n\nVielen Dank!`;
    const href = 'mailto:info@schreinerei-trendholz.de?subject=' + encodeURIComponent('Anfrage über die Website: ' + pick) + '&body=' + encodeURIComponent(body);
    $('#mailFb').href = href; location.href = href; f.hidden = true; $('#sent').hidden = false;
  });

  if (!window.gsap) { $('#intro') && $('#intro').remove(); $$('.rings circle').forEach(c => c.style.strokeDashoffset = 0); return; }
  gsap.registerPlugin(ScrollTrigger);
  let lenis;
  if (!rm && window.Lenis) { lenis = new Lenis({ lerp: .08, anchors: { offset: -70 } }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }

  const hdr = $('#hdr'), mbar = $('.mbar'); let last = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { const y = s.scroll(); hdr.classList.toggle('solid', y > 40); hdr.classList.toggle('up', y > 500 && y > last); mbar && mbar.classList.toggle('hide', y < innerHeight * .8 || y > document.body.scrollHeight - innerHeight * 1.6); last = y; } });

  /* Jahresringe wachsen von innen nach außen */
  const heroIn = () => {
    gsap.to('#rings circle', { strokeDashoffset: 0, duration: 2.4, ease: 'power2.out', stagger: .09 });
    gsap.from('#rings', { rotate: -30, scale: .9, duration: 3, ease: 'expo.out', transformOrigin: '50% 50%' });
    gsap.from('.hero-in .ln > span', { yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: .12 });
    gsap.from('.hero-in .label, .hero-in .lead, .hero-in .ctas', { y: 24, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .08, delay: .3 });
    gsap.from('.hp1', { y: 80, opacity: 0, duration: 1.6, ease: 'expo.out', delay: .3 });
    gsap.from('.hp2', { y: 120, opacity: 0, duration: 1.6, ease: 'expo.out', delay: .45 });
  };
  const intro = $('#intro');
  if (intro && !document.documentElement.classList.contains('no-intro')) {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { sessionStorage.setItem('th-intro', '1'); } catch (e) {} } })
      .to('.i-rings circle', { strokeDashoffset: 0, duration: 1.4, ease: 'power2.out', stagger: .1 })
      .to('.i-word', { opacity: 1, duration: .8 }, '-=.9')
      .from('.i-word', { y: 20, duration: .9, ease: 'expo.out' }, '<')
      .to(intro, { clipPath: 'circle(0% at 50% 50%)', duration: 1.1, ease: 'expo.inOut', delay: .3 })
      .add(heroIn, '-=.7');
  } else { intro && intro.remove(); heroIn(); }

  if (rm) return;
  gsap.to('#rings', { rotate: 40, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hp1', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hp2', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  $$('.split').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
  $$('.rv').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  gsap.from('.ac', { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '#acc', start: 'top 85%' } });
  gsap.from('.u-grid figure', { y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: '.u-grid', start: 'top 85%' } });
  gsap.from('.years li', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '#years', start: 'top 90%' } });
  gsap.fromTo('.k-rings', { rotate: -20 }, { rotate: 20, ease: 'none', scrollTrigger: { trigger: '.kontakt', scrub: true } });
})();
