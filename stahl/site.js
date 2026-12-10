(() => {
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  let seen = false; try { seen = (document.referrer.indexOf(location.origin)===0) === '1'; } catch (e) {}
  if (seen || rm) document.documentElement.classList.add('no-intro');

  /* Vorher/Nachher */
  const r = $('#baRange');
  const setBA = v => { $('#baBefore').style.clipPath = `inset(0 ${100 - v}% 0 0)`; $('#baHandle').style.left = v + '%'; };
  if (r) { r.addEventListener('input', () => setBA(+r.value)); setBA(50); }

  /* Anfrage */
  $$('.opts').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (g.classList.contains('single')) $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b));
    else b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  }));
  const f = $('#aform');
  f && f.addEventListener('submit', e => {
    e.preventDefault();
    const name = f.name.value.trim(), tel = f.tel.value.trim();
    if (!name || !tel) { $('#err').textContent = 'Bitte Name und Telefonnummer angeben.'; return; }
    $('#err').textContent = '';
    const pick = q => $$(`[data-q="${q}"] [aria-pressed=true]`).map(b => b.textContent).join(', ') || '–';
    const body = `Hallo Herr Stahl,\n\nich interessiere mich für: ${pick('what')}\nProjekt: ${pick('art')}\nOrt: ${f.ort.value.trim() || '–'}\n\n${f.msg.value.trim()}\n\nName: ${name}\nTelefon: ${tel}\n\nVielen Dank!`;
    const href = 'mailto:david@stahl-maler.de?subject=' + encodeURIComponent('Anfrage über die Website: ' + pick('what')) + '&body=' + encodeURIComponent(body);
    $('#mailFb').href = href; location.href = href; f.hidden = true; $('#sent').hidden = false;
  });

  if (!window.gsap) { document.documentElement.classList.add('no-js'); $('#intro') && $('#intro').remove(); return; }
  gsap.registerPlugin(ScrollTrigger);
  let lenis;
  if (!rm && window.Lenis) { lenis = new Lenis({ lerp: .085, anchors: { offset: -70 } }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }

  const hdr = $('#hdr'), mbar = $('.mbar'); let last = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { const y = s.scroll(); hdr.classList.toggle('solid', y > 40); hdr.classList.toggle('up', y > 500 && y > last); mbar && mbar.classList.toggle('hide', y < innerHeight * .8 || y > document.body.scrollHeight - innerHeight * 1.6); last = y; } });

  $$('.pt').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => el.classList.add('on') }));

  /* Hero: Farbrolle streicht das Bild frei */
  const heroIn = () => {
    const pic = $('#heroPic'), rol = $('#roller'), hero = $('.hero');
    const pr = pic.getBoundingClientRect(), hr = hero.getBoundingClientRect();
    const x = pr.left - hr.left + pr.width / 2 - rol.offsetWidth / 2, y0 = pr.top - hr.top - 10, y1 = pr.bottom - hr.top - 20;
    gsap.set(rol, { x, y: y0, opacity: 1 });
    gsap.set(pic, { clipPath: 'inset(0 0 100% 0)' });
    const tl = gsap.timeline();
    tl.to(rol, { y: y1, duration: 1.6, ease: 'power2.inOut' })
      .to(pic, { clipPath: 'inset(0 0 0% 0)', duration: 1.6, ease: 'power2.inOut' }, '<')
      .to(rol, { opacity: 0, y: y1 + 40, duration: .5 })
      .from('#heroPic img', { scale: 1.12, duration: 2.4, ease: 'expo.out' }, 0);
    gsap.from('.hero-txt .ln > span', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .1, onComplete: () => $('.hero .pt').classList.add('on') });
    gsap.from('.hero-txt .label, .hero-txt .lead, .hero-txt .ctas, .stars', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .3 });
  };
  const intro = $('#intro');
  if (intro && !document.documentElement.classList.contains('no-intro')) {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { 0; } catch (e) {} } })
      .to('.i-stripes i', { scaleX: 1, duration: .8, ease: 'power3.inOut', stagger: .1 })
      .to('.i-txt', { opacity: 1, duration: .01 }, '-=.2')
      .from('.i-txt span, .i-txt b', { y: 40, opacity: 0, duration: .8, ease: 'expo.out', stagger: .1 }, '<')
      .to('.i-stripes i', { scaleX: 0, transformOrigin: 'right', duration: .7, ease: 'power3.inOut', stagger: .08 }, '+=.4')
      .to('.i-txt', { opacity: 0, y: -30, duration: .5 }, '<.2')
      .to(intro, { opacity: 0, duration: .4 })
      .add(heroIn, '-=.4');
  } else { intro && intro.remove(); heroIn(); }

  if (rm) return;
  const mm = gsap.matchMedia();

  $$('.split').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
  $$('.rv').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  gsap.to('#heroPic img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* Vorher/Nachher: kurze Vorführung beim Erreichen */
  const o = { v: 50 };
  ScrollTrigger.create({ trigger: '#ba', start: 'top 70%', once: true, onEnter: () => gsap.timeline().to(o, { v: 82, duration: 1, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }).to(o, { v: 28, duration: 1.2, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }).to(o, { v: 50, duration: .9, ease: 'power2.inOut', onUpdate: () => { setBA(o.v); r.value = o.v; } }) });

  /* Farbwelten: Raum für Raum, Hintergrund nimmt die Wandfarbe an */
  const figs = $$('.f-stack figure'), lis = $$('#fList li'), sec = $('.farbe');
  gsap.set(figs.slice(1), { clipPath: 'inset(100% 0 0 0)' });
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.farbe', pin: '.f-pin', start: 'top top', end: () => '+=' + innerHeight * (figs.length - 1) * .8, scrub: .6,
    onUpdate: s => { const i = Math.min(figs.length - 1, Math.round(s.progress * (figs.length - 1))); lis.forEach((l, k) => l.classList.toggle('on', k === i)); sec.style.backgroundColor = figs[i].dataset.c; } } });
  figs.slice(1).forEach((fg, k) => tl.to(fg, { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'power2.inOut' }, k).from($('img', fg), { scale: 1.2, duration: 1, ease: 'power2.out' }, k));

  gsap.from('.l-card', { y: 70, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.l-grid', start: 'top 85%' } });

  mm.add('(min-width: 781px)', () => {
    const row = $('#faRow');
    gsap.fromTo(row, { x: 0 }, { x: () => -(row.scrollWidth - innerWidth + 60), ease: 'none', scrollTrigger: { trigger: '.fassaden', start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  });
  mm.add('(max-width: 780px)', () => { $('#faRow').setAttribute('data-lenis-prevent', ''); });

  gsap.from('.t-row figure', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.t-row', start: 'top 88%' } });
  gsap.from('.dots i', { scale: 0, duration: 1, ease: 'back.out(2)', stagger: .1, scrollTrigger: { trigger: '.dots', start: 'top 80%' } });
})();

/* Mobil: Punkte-Navigation für Wisch-Leisten */
(() => { ['.fa-row'].forEach(sel => document.querySelectorAll(sel).forEach(rail => {
  const items = [...rail.children]; if (items.length < 2) return;
  const nav = document.createElement('div'); nav.className = 'rdots'; nav.setAttribute('aria-hidden', 'true');
  items.forEach((it, i) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.addEventListener('click', () => rail.scrollTo({ left: it.offsetLeft - items[0].offsetLeft, behavior: 'smooth' })); nav.appendChild(b); });
  rail.after(nav); const bs = [...nav.children];
  const upd = () => { const x = rail.scrollLeft; let k = 0, d = 1e9; items.forEach((it, i) => { const dd = Math.abs(it.offsetLeft - items[0].offsetLeft - x); if (dd < d) { d = dd; k = i; } }); bs.forEach((b, i) => b.classList.toggle('on', i === k)); };
  rail.addEventListener('scroll', upd, { passive: true }); upd();
})); })();
