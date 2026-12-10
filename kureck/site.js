(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    window.__lenis = lenis; lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -40 }); } }));
  }

  const hdr = $('.hdr'), bar = $('.progress i'), hero = $('.hero'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > hero.offsetHeight - 80);
    hdr.classList.toggle('up', y > 600 && y > last + 2);
    if (bar) bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    $$('a,button,select,input,textarea').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('big')); el.addEventListener('mouseleave', () => cur.classList.remove('big')); });
  }


  /* Galerien: antippen = Großansicht mit Wischen */
  const gal = (sel, capFn) => { const fs = $$(sel); if (!fs.length) return; const list = fs.map(f => { const im = f.querySelector("img"); return { src: im.currentSrc || im.src, alt: im.alt, cap: capFn ? capFn(f) : im.alt }; });
    fs.forEach((f, i) => { f.style.cursor = "zoom-in"; f.tabIndex = 0; f.setAttribute("role", "button");
      f.addEventListener("click", () => { list[i].src = f.querySelector("img").currentSrc || list[i].src; window.LB && LB.open(list, i); });
      f.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); f.click(); } }); }); };
  gal('.str-track figure'); gal('.ev-grid figure'); gal('.wed-grid figure'); gal('.tr-pics figure');

  const form = $('#orderForm');
  if (form) form.addEventListener('submit', e => { e.preventDefault(); const d = new FormData(form);
    if (!d.get('name')) { form.name.focus(); form.name.setAttribute('aria-invalid', 'true'); return; }
    const body = `Anlass: ${d.get('art')}\nFür wann: ${d.get('wann') || '-'}\n\n${d.get('msg') || ''}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel') || '-'}`;
    location.href = `mailto:event@kureckfloristik.de?subject=${encodeURIComponent('Anfrage: ' + d.get('art'))}&body=${encodeURIComponent(body)}`; });

  /* Hero: Strauß wächst von unten, Anhänger schwingen ein */
  const heroIn = () => {
    gsap.from('.b-img', { clipPath: 'inset(100% 0 0 0)', y: 120, scale: .9, duration: 2, ease: 'expo.out' });
    gsap.from('.h1 .ln > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .15 });
    gsap.from('.hero .tag, .hero .lead, .hero .ctas', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .4 });
    gsap.from('.ht', { opacity: 0, y: -40, rotation: (i) => [-25, 25, -18][i], transformOrigin: '0% 50%', duration: 1.6, ease: 'elastic.out(1,.45)', stagger: .15, delay: .9 });
  };
  const intro = $('#intro');
  if (intro && !document.documentElement.classList.contains('no-intro') && !rm) {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); try { 0; } catch (e) {} } })
      .from('#intro img', { opacity: 0, y: 20, duration: .9, ease: 'expo.out' })
      .to('#intro img', { opacity: 0, duration: .4, delay: .4 })
      .to('#intro', { clipPath: 'circle(0% at 50% 50%)', duration: 1.1, ease: 'expo.inOut' })
      .add(heroIn, '-=.7');
    gsap.set('#intro', { clipPath: 'circle(75% at 50% 50%)' });
  } else { intro && intro.remove(); if (!rm) heroIn(); }

  if (rm) return;

  /* Strauß wiegt sich sanft */
  gsap.to('.b-img', { rotation: 1.6, duration: 3.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  $$('.h2').forEach(h => gsap.from(h, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));

  const mm = gsap.matchMedia();
  mm.add('(min-width: 781px)', () => {
    /* Maus-Parallaxe im Hero */
    const bx = gsap.quickTo('.bouquet', 'x', { duration: 1.2, ease: 'power3' }), by = gsap.quickTo('.bouquet', 'y', { duration: 1.2, ease: 'power3' });
    const tx = gsap.quickTo('.hangtags', 'x', { duration: 1, ease: 'power3' });
    const mv = e => { const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5; bx(nx * 26); by(ny * 18); tx(nx * -22); };
    hero.addEventListener('mousemove', mv);
    gsap.to('.hero-txt', { yPercent: -18, opacity: .2, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.b-img', { yPercent: 10, scale: 1.08, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

    /* Geschäft: Bogen öffnet sich zum Vollbild */
    gsap.timeline({ scrollTrigger: { trigger: '.arch', start: 'top top', end: '+=110%', scrub: true, pin: true } })
      .to('.arch', { clipPath: 'inset(0% 0% 0 0% round 0vw 0vw 0 0)', ease: 'none' })
      .to('.arch img', { scale: 1, ease: 'none' }, 0);

    /* Anlässe: Bild folgt dem Cursor */
    const peek = $('.occ-peek'), pimg = peek.querySelector('img');
    const px = gsap.quickTo(peek, 'x', { duration: .6, ease: 'power3' }), py = gsap.quickTo(peek, 'y', { duration: .6, ease: 'power3' });
    const list = $('#occList');
    const move = e => { px(e.clientX + 30); py(e.clientY - 200); };
    list.addEventListener('mousemove', move);
    $$('#occList li').forEach(li => li.addEventListener('mouseenter', () => { pimg.src = li.dataset.img; gsap.to(peek, { opacity: 1, scale: 1, rotation: gsap.utils.random(-5, 5), duration: .6, ease: 'expo.out' }); }));
    list.addEventListener('mouseleave', () => gsap.to(peek, { opacity: 0, scale: .6, duration: .4 }));

    /* Sträuße: horizontaler Scroll */
    const track = $('.str-track');
    const dist = () => track.scrollWidth - innerWidth + 80;
    gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.str-pin', start: 'top top', end: () => '+=' + dist(), scrub: 1, pin: true, invalidateOnRefresh: true } });

    gsap.from('.wed-b', { y: 140, ease: 'none', scrollTrigger: { trigger: '.wed', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.t2', { y: 140, ease: 'none', scrollTrigger: { trigger: '.team', start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  $$('.ev-grid figure').forEach((f, i) => gsap.from(f, { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'expo.inOut', delay: (i % 3) * .08, scrollTrigger: { trigger: f, start: 'top 90%' } }));
  gsap.from('.tr-pics figure', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.tr-pics', start: 'top 80%' } });
  gsap.from('.visit-pic', { clipPath: 'inset(0 0 100% 0)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.visit-pic', start: 'top 85%' } });

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();

/* Mobil: Punkte-Navigation für Wisch-Leisten */
(() => { ['.str-track'].forEach(sel => document.querySelectorAll(sel).forEach(rail => {
  const items = [...rail.children]; if (items.length < 2) return;
  const nav = document.createElement('div'); nav.className = 'rdots'; nav.setAttribute('aria-hidden', 'true');
  items.forEach((it, i) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.addEventListener('click', () => rail.scrollTo({ left: it.offsetLeft - items[0].offsetLeft, behavior: 'smooth' })); nav.appendChild(b); });
  rail.after(nav); const bs = [...nav.children];
  const upd = () => { const x = rail.scrollLeft; let k = 0, d = 1e9; items.forEach((it, i) => { const dd = Math.abs(it.offsetLeft - items[0].offsetLeft - x); if (dd < d) { d = dd; k = i; } }); bs.forEach((b, i) => b.classList.toggle('on', i === k)); };
  rail.addEventListener('scroll', upd, { passive: true }); upd();
})); })();
