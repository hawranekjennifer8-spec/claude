(() => {
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  let seen = false; try { seen = sessionStorage.getItem('bad-intro') === '1'; } catch (e) {}
  if (seen || rm) document.documentElement.classList.add('no-intro');

  /* Kundenstimmen */
  const items = $$('.s-item'); let cur = 0, timer;
  const show = i => { cur = (i + items.length) % items.length; items.forEach((el, k) => el.classList.toggle('on', k === cur)); $('#sCount').textContent = `${cur + 1} / ${items.length}`; };
  const auto = () => { clearInterval(timer); timer = setInterval(() => show(cur + 1), 7000); };
  $('#sPrev').addEventListener('click', () => { show(cur - 1); auto(); });
  $('#sNext').addEventListener('click', () => { show(cur + 1); auto(); });
  if (!rm) auto();

  /* Anfrage */
  $$('.opts').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (g.classList.contains('single')) $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b));
    else b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  }));
  const f = $('#aform');
  f.addEventListener('submit', e => {
    e.preventDefault();
    const name = f.name.value.trim(), tel = f.tel.value.trim();
    if (!name || !tel) { $('#err').textContent = 'Bitte Name und Telefonnummer angeben.'; return; }
    $('#err').textContent = '';
    const pick = q => $$(`[data-q="${q}"] [aria-pressed=true]`).map(b => b.textContent).join(', ') || '–';
    const body = `Guten Tag Herr Gass,\n\nich plane: ${pick('was')}\nWichtig ist mir: ${pick('wunsch')}\nOrt: ${f.ort.value.trim() || '–'}\n\n${f.msg.value.trim()}\n\nName: ${name}\nTelefon: ${tel}\n\nIch freue mich auf einen Beratungstermin.`;
    const href = 'mailto:service@das-badezimmer-rhein-main.de?subject=' + encodeURIComponent('Anfrage über die Website: ' + pick('was')) + '&body=' + encodeURIComponent(body);
    $('#mailFb').href = href; location.href = href; f.hidden = true; $('#sent').hidden = false;
  });

  const glass = $('#glass');
  if (!window.gsap) { glass.style.setProperty('--m', '-20%'); glass.style.setProperty('--d', '0'); $('#intro') && $('#intro').remove(); return; }
  gsap.registerPlugin(ScrollTrigger);
  let lenis;
  if (!rm && window.Lenis) { lenis = new Lenis({ lerp: .08, anchors: { offset: -70 } }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }

  const hdr = $('#hdr'), mbar = $('.mbar'); let last = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { const y = s.scroll(); hdr.classList.toggle('solid', y > 40); hdr.classList.toggle('up', y > 500 && y > last); mbar && mbar.classList.toggle('hide', y < innerHeight * .8 || y > document.body.scrollHeight - innerHeight * 1.6); last = y; } });

  /* Hero: beschlagene Glasscheibe wird klar gewischt */
  const fog = { m: 110, d: .9 };
  const setFog = () => { glass.style.setProperty('--m', fog.m + '%'); glass.style.setProperty('--d', fog.d); };
  const heroIn = () => {
    gsap.from('.hero-txt .ln > span', { yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: .12 });
    gsap.from('.hero-txt .label, .hero-txt .lead, .hero-txt .ctas', { y: 24, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .08, delay: .3 });
    gsap.from(glass, { clipPath: 'inset(100% 0 0 0 round 240px 240px 8px 8px)', duration: 1.5, ease: 'expo.inOut' });
    gsap.to(fog, { m: 46, duration: 2.2, ease: 'power2.inOut', delay: .9, onUpdate: setFog });
  };
  setFog();
  const intro = $('#intro');
  if (intro && !document.documentElement.classList.contains('no-intro')) {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { sessionStorage.setItem('bad-intro', '1'); } catch (e) {} } })
      .to('.i-wave path', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' })
      .to('.i-logo', { opacity: 1, duration: .8 }, '-=.4')
      .to('.i-wave', { opacity: 0, duration: .5 }, '<')
      .to(intro, { opacity: 0, duration: .7, ease: 'power2.inOut', delay: .5 })
      .add(heroIn, '-=.5');
  } else { intro && intro.remove(); heroIn(); }

  if (rm) { fog.m = -20; fog.d = 0; setFog(); return; }

  ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom 30%', scrub: true, onUpdate: s => { if (fog.m <= 47) { fog.m = 46 - s.progress * 70; fog.d = .9 * (1 - s.progress); setFog(); } } });
  gsap.to('.g-sharp, .g-fog', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  gsap.to('#wavePath', { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.wave-line', start: 'top 95%', end: 'bottom 40%', scrub: true } });
  gsap.to('.k-wave path', { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.kontakt', start: 'top 80%', end: 'center 50%', scrub: true } });

  $$('[data-to]').forEach(el => { const n = +el.dataset.to, o = { v: 0 }; gsap.to(o, { v: n, duration: 2, ease: 'expo.out', onUpdate: () => el.textContent = Math.round(o.v), scrollTrigger: { trigger: el, start: 'top 90%' } }); });
  $$('.split').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
  $$('.rv').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  gsap.from('.card', { y: 80, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.cards', start: 'top 85%' } });
  $$('.col').forEach(c => gsap.to(c, { yPercent: +c.dataset.s, ease: 'none', scrollTrigger: { trigger: '.cols', start: 'top bottom', end: 'bottom top', scrub: true } }));
  $$('.col img').forEach(i => gsap.from(i, { scale: 1.15, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: i, start: 'top 92%' } }));
})();
