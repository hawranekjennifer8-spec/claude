(() => {
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  let seen = false; try { seen = (document.referrer.indexOf(location.origin)===0) === '1'; } catch (e) {}
  if (seen || rm) document.documentElement.classList.add('no-intro');

  /* Vorher/Nachher */
  const r = $('#baR');
  const setBA = v => { $('#baB').style.clipPath = `inset(0 ${100 - v}% 0 0)`; $('#baH').style.left = v + '%'; };
  r.addEventListener('input', () => setBA(+r.value)); setBA(50);

  /* Projekte nach Ort */
  const tabs = $$('.pr-tabs button'), sets = $$('.pr-set');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', x === t));
    sets.forEach(s => s.classList.toggle('on', s.dataset.p === t.dataset.p));
    const on = sets.find(s => s.dataset.p === t.dataset.p);
    if (window.gsap && !rm) gsap.fromTo($$('img', on), { y: 30, scale: 1.04 }, { y: 0, scale: 1, duration: 1, ease: 'expo.out', stagger: .06 });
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
    const body = `Guten Tag,\n\nich interessiere mich für: ${pick}\nOrt: ${f.ort.value.trim() || '–'}\n\n${f.msg.value.trim()}\n\nName: ${name}\nTelefon: ${tel}\n\nVielen Dank!`;
    const href = 'mailto:kontakt@haustechnik-taunusstein.de?subject=' + encodeURIComponent('Anfrage über die Website: ' + pick) + '&body=' + encodeURIComponent(body);
    $('#mailFb').href = href; location.href = href; f.hidden = true; $('#sent').hidden = false;
  });

  if (!window.gsap) { $('#intro') && $('#intro').remove(); return; }
  gsap.registerPlugin(ScrollTrigger);
  let lenis;
  if (!rm && window.Lenis) { lenis = new Lenis({ lerp: .085, anchors: { offset: -70 } }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }

  const hdr = $('#hdr'), mbar = $('.mbar'); let last = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { const y = s.scroll(); hdr.classList.toggle('solid', y > 60); hdr.classList.toggle('up', y > 500 && y > last); mbar && mbar.classList.toggle('hide', y < innerHeight * .8 || y > document.body.scrollHeight - innerHeight * 1.6); last = y; } });

  const heroIn = () => {
    gsap.from('.hero-media img', { scale: 1.25, duration: 2.6, ease: 'expo.out' });
    gsap.from('.hero-txt .ln > span', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .12, delay: .2 });
    gsap.from('.hero-txt .label, .hero-txt .lead, .hero-txt .ctas, .hero-facts li', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .45 });
  };
  const intro = $('#intro');
  if (intro && !document.documentElement.classList.contains('no-intro')) {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { 0; } catch (e) {} } })
      .to('.i-logo', { clipPath: 'inset(0 0 0% 0)', duration: 1, ease: 'power3.inOut' })
      .from('.i-logo', { y: 30, duration: 1, ease: 'expo.out' }, '<')
      .to('.i-sub', { opacity: 1, duration: .6 }, '-=.3')
      .to('.i-wipe', { scaleY: 1, duration: .7, ease: 'power3.inOut' }, '+=.35')
      .to(intro, { yPercent: -100, duration: .9, ease: 'expo.inOut' })
      .add(heroIn, '-=.6');
  } else { intro && intro.remove(); heroIn(); }

  if (rm) return;
  const mm = gsap.matchMedia();
  gsap.to('.hero-media img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  $$('.split').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
  $$('.rv').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  gsap.from('.pl', { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.pillars', start: 'top 90%' } });
  gsap.from('.lc', { y: 70, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.l-grid', start: 'top 85%' } });

  mm.add('(min-width: 781px)', () => {
    const tr = $('#aTrack'); const dist = () => tr.scrollWidth - innerWidth + 60;
    gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.ausstellung', pin: '.a-pin', start: 'top top', end: () => '+=' + dist(), scrub: .6, invalidateOnRefresh: true } });
  });
  mm.add('(max-width: 780px)', () => { $('#aTrack').setAttribute('data-lenis-prevent', ''); });

  const o = { v: 50 };
  ScrollTrigger.create({ trigger: '#ba', start: 'top 70%', once: true, onEnter: () => gsap.timeline().to(o, { v: 85, duration: 1, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }).to(o, { v: 22, duration: 1.2, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }).to(o, { v: 50, duration: .9, ease: 'power2.inOut', onUpdate: () => { setBA(o.v); r.value = o.v; } }) });

  gsap.to('#tlFill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#tl', start: 'top 70%', end: 'bottom 60%', scrub: true } });
  gsap.from('.tl li', { x: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '#tl', start: 'top 80%' } });
  gsap.from('.team div', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.team', start: 'top 90%' } });
})();

/* Mobil: Punkte-Navigation für Wisch-Leisten */
(() => { ['.a-track'].forEach(sel => document.querySelectorAll(sel).forEach(rail => {
  const items = [...rail.children]; if (items.length < 2) return;
  const nav = document.createElement('div'); nav.className = 'rdots'; nav.setAttribute('aria-hidden', 'true');
  items.forEach((it, i) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.addEventListener('click', () => rail.scrollTo({ left: it.offsetLeft - items[0].offsetLeft, behavior: 'smooth' })); nav.appendChild(b); });
  rail.after(nav); const bs = [...nav.children];
  const upd = () => { const x = rail.scrollLeft; let k = 0, d = 1e9; items.forEach((it, i) => { const dd = Math.abs(it.offsetLeft - items[0].offsetLeft - x); if (dd < d) { d = dd; k = i; } }); bs.forEach((b, i) => b.classList.toggle('on', i === k)); };
  rail.addEventListener('scroll', upd, { passive: true }); upd();
})); })();
