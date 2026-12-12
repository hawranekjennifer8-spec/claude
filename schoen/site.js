(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  gsap.registerPlugin(ScrollTrigger);

  // Smooth-Scroll
  let lenis = null;
  if (!RM) {
    lenis = new Lenis({ lerp: .085, anchors: { offset: -70 } });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }

  // Header, Fortschritt
  const hdr = $('.hdr'), bar = $('.progress i');
  const onScroll = () => { const y = scrollY; hdr.classList.toggle('sc', y > 10); const m = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${m > 0 ? y / m : 0})`; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobile-Menü
  const mb = $('.menu-btn'), mn = $('.mnav');
  const setMenu = o => { mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); mn.hidden = !o; o ? lenis && lenis.stop() : lenis && lenis.start(); document.documentElement.style.overflow = o ? 'hidden' : ''; };
  mb.addEventListener('click', () => setMenu(mb.getAttribute('aria-expanded') !== 'true'));
  $$('.mnav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mn.hidden) setMenu(false); });

  // Aktiver Navi-Punkt
  $$('.nav a').forEach(a => { const s = $(a.getAttribute('href')); if (s) ScrollTrigger.create({ trigger: s, start: 'top 45%', end: 'bottom 45%', onToggle: st => a.classList.toggle('on', st.isActive) }); });

  // Hero: Intro-Zeilen + Dach per Scroll
  if (!RM) {
    gsap.from('.h1 .ln>span', { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: .12, delay: .15 });
    gsap.from('.hero .eyebrow, .hero .lead, .hero .cta', { y: 22, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .45 });
    gsap.from('.roof', { clipPath: 'inset(8% 8% 8% 8% round 18px)', duration: 1.4, ease: 'expo.out', delay: .1 });
    const mob = matchMedia('(max-width: 900px)').matches;
    ScrollTrigger.create({
      trigger: '.hero', start: 'top top', end: mob ? '+=90%' : '+=140%', pin: '.hero-pin', pinSpacing: true, anticipatePin: 1,
      onUpdate: st => window.ROOF && window.ROOF.set(.36 + st.progress * .64)
    });
  }

  // Überschriften und Bilder
  if (!RM) {
    $$('.h2.split').forEach(h => gsap.from(h, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } }));
    $$('.reveal-img').forEach(f => { gsap.fromTo(f, { clipPath: 'inset(0 0 100% 0 round 16px)' }, { clipPath: 'inset(0 0 0% 0 round 16px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 82%' } });
      gsap.fromTo(f.querySelector('img'), { scale: 1.12 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 82%' } }); });
    gsap.from('.facts div', { y: 24, opacity: 0, duration: .9, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.facts', start: 'top 88%' } });
    gsap.from('.pc', { y: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.pgrid', start: 'top 85%' } });
    // Nachher deckt sich wie ein Dach von der Traufe nach oben ein, Vorher bleibt stehen
    $$('.vn-after img').forEach(f => gsap.fromTo(f, { clipPath: 'inset(100% 0 0 0 round 14px)' }, { clipPath: 'inset(0% 0 0 0 round 14px)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 80%' } }));
    gsap.from('.plist li', { x: -16, opacity: 0, duration: .7, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: '.panels', start: 'top 85%' } });
  }

  // Tabs
  const tabs = $$('[role=tab]');
  const sel = t => { tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; const p = $('#' + b.getAttribute('aria-controls')); p.hidden = !on; if (on && !RM) gsap.fromTo(p.children, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'expo.out', stagger: .035 }); }); ScrollTrigger.refresh(); };
  tabs.forEach((t, i) => { t.addEventListener('click', () => sel(t)); t.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); sel(n); } }); });

  // Vorher/Nachher-Umschalter (Handy)
  $$('.vn-case').forEach(c => { const pair = $('.vn-pair', c); $$('.seg button', c).forEach(b => b.addEventListener('click', () => { pair.dataset.show = b.dataset.v; $$('.seg button', c).forEach(x => x.setAttribute('aria-pressed', x === b)); const f = $(b.dataset.v === '1' ? '.vn-after' : '.vn-before', pair); f.querySelector('img').style.clipPath = 'none'; if (!RM) gsap.fromTo(f, { opacity: 0 }, { opacity: 1, duration: .5 }); })); });

  // Großansicht
  const pcs = $$('.pc'), plist = pcs.map(b => ({ src: $('img', b).src, alt: $('img', b).alt, cap: $('span', b).textContent }));
  pcs.forEach((b, i) => b.addEventListener('click', () => LB.open(plist, i)));
  const vimg = $$('[data-lb=vn]'), vlist = vimg.map(im => ({ src: im.src, alt: im.alt, cap: im.closest('.vn-case').querySelector('h3').textContent + ' · ' + im.nextElementSibling.textContent }));
  vimg.forEach((im, i) => { im.tabIndex = 0; im.setAttribute('role', 'button'); const o = () => LB.open(vlist, i); im.addEventListener('click', o); im.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o(); } }); });

  // Anfrage → E-Mail-Programm
  const f = $('#form'), fx = $('#fx-fenster'), err = $('.err', f);
  f.addEventListener('change', () => { fx.hidden = f.thema.value !== 'Dachfenster'; });
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.name.value.trim()) { err.textContent = 'Bitte geben Sie Ihren Namen an.'; f.name.focus(); return; }
    if (!f.tel.value.trim() && !f.mail.value.trim()) { err.textContent = 'Bitte eine Telefonnummer oder E-Mail-Adresse angeben, damit wir antworten können.'; f.tel.focus(); return; }
    err.textContent = '';
    const L = [`Anliegen: ${f.thema.value}`];
    if (f.thema.value === 'Dachfenster') L.push(`Dachfenster: ${f.fz.value} Stück, ${f.fa.value}, Zubehör: ${f.fs.value}`);
    L.push(`Dach: ${f.dach.value}`);
    if (f.ort.value.trim()) L.push(`Ort/PLZ: ${f.ort.value.trim()}`);
    if (f.msg.value.trim()) L.push('', f.msg.value.trim());
    L.push('', `Name: ${f.name.value.trim()}`);
    if (f.tel.value.trim()) L.push(`Telefon: ${f.tel.value.trim()}`);
    if (f.mail.value.trim()) L.push(`E-Mail: ${f.mail.value.trim()}`);
    location.href = 'mailto:schoen-gmbh@t-online.de?subject=' + encodeURIComponent('Anfrage: ' + f.thema.value) + '&body=' + encodeURIComponent(L.join('\n'));
  });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
