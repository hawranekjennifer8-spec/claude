(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  gsap.registerPlugin(ScrollTrigger);

  /* Lenis, Menü, Header */
  let lenis = null;
  if (!rm && window.Lenis) { lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  const mb = $('.menu-btn'), mn = $('.mnav');
  const closeMenu = () => { if (mn.hidden) return; mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); root.classList.remove('menu-open'); lenis && lenis.start(); };
  mb.addEventListener('click', () => { if (mn.hidden) { mn.hidden = false; mb.setAttribute('aria-expanded', 'true'); root.classList.add('menu-open'); lenis && lenis.stop(); } else closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu(); lenis ? lenis.scrollTo(t, { offset: -70 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = root.scrollHeight - innerHeight; hdr.classList.toggle('solid', y > 20); hdr.classList.toggle('up', y > 700 && y > last + 2 && !root.classList.contains('menu-open')); bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure[data-lb],.opts label,.svc li')));
  }

  /* Großansicht */
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent.trim() : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Leistungen: Bild folgt dem Cursor */
  const fl = $('.svc-float'), fi = $('.svc-float img');
  if (matchMedia('(hover:hover) and (min-width:861px)').matches) {
    const qx = gsap.quickTo(fl, 'x', { duration: .6, ease: 'power3' }), qy = gsap.quickTo(fl, 'y', { duration: .6, ease: 'power3' });
    $$('.svc li').forEach(li => { li.addEventListener('mouseenter', () => { fi.src = li.querySelector('img').getAttribute('src'); fl.classList.add('on'); }); li.addEventListener('mouseleave', () => fl.classList.remove('on')); });
    $('.svc').addEventListener('mousemove', e => { qx(e.clientX + 30); qy(e.clientY - 120); });
  }

  /* Projekt-Planer */
  const w = $('#wiz'), steps = $$('.step', w), back = $('.w-back', w), next = $('.w-next', w), send = $('.w-send', w), err = $('.f-err', w), wb = $('.w-bar i', w); let i = 0;
  const need = [d => d.getAll('bereich').length > 0 || 'Bitte mindestens einen Bereich wählen.', d => d.getAll('mat').length > 0 || 'Bitte eine Materialrichtung wählen – oder „Noch offen“.', d => !!(d.get('name') && d.get('tel') && d.get('ort') && d.get('ds')) || 'Bitte Name, Telefon, PLZ/Ort und den Datenschutzhinweis ausfüllen.'];
  const go = n => { steps[i].classList.remove('on'); i = n; steps[i].classList.add('on'); back.hidden = i === 0; next.hidden = i === steps.length - 1; send.hidden = i !== steps.length - 1; wb.style.width = (i / (steps.length - 1) * 100) + '%'; err.hidden = true; };
  const ok = () => { const r = need[i](new FormData(w)); if (r === true) return true; err.textContent = r; err.hidden = false; return false; };
  next.addEventListener('click', () => { if (ok()) go(i + 1); }); back.addEventListener('click', () => go(i - 1));
  w.addEventListener('submit', e => { e.preventDefault(); if (!ok()) return; const d = new FormData(w);
    const body = `Projektanfrage über die Website\n\nBereich: ${d.getAll('bereich').join(', ')}\nMaterial: ${d.getAll('mat').join(', ')}\nOberfläche: ${d.get('ofl')}\nProjektstand: ${d.get('stand')}\nIdee: ${d.get('msg') || '–'}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nE-Mail: ${d.get('mail') || '–'}\nPLZ/Ort: ${d.get('ort')}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:naturstein@alfred-graf.com?subject=${encodeURIComponent('Projektanfrage: ' + d.getAll('bereich').join(', '))}&body=${encodeURIComponent(body)}`; });
  go(0);

  /* Hero: Buchklappung */
  const stage = $('.stage'), hl = $('.h-l'), hr = $('.h-r'), cut = $('.cut'), photo = $('.st-photo'), dc = $('.dust'), dx = dc.getContext('2d');
  const setTex = t => $$('.half i').forEach(el => el.style.backgroundImage = `url(img/t-${t}.webp)`);
  let parts = [], raf = 0;
  const size = () => { const r = dc.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); dc.width = r.width * d; dc.height = r.height * d; dx.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  const loop = () => { const r = dc.getBoundingClientRect(); dx.clearRect(0, 0, r.width, r.height); parts = parts.filter(p => p.l > 0);
    parts.forEach(p => { p.vy += .06; p.x += p.vx; p.y += p.vy; p.l -= p.d; dx.globalAlpha = Math.max(0, p.l) * .9; dx.fillStyle = p.c; dx.beginPath(); dx.arc(p.x, p.y, p.s, 0, 7); dx.fill(); });
    dx.globalAlpha = 1; raf = parts.length ? requestAnimationFrame(loop) : 0; };
  const dust = y => { const r = dc.getBoundingClientRect(), x = r.width / 2; for (let k = 0; k < 6; k++) parts.push({ x, y, vx: (Math.random() - .5) * 3.2, vy: (Math.random() - .7) * 1.6, l: 1, d: .012 + Math.random() * .02, s: Math.random() * 1.6 + .4, c: Math.random() < .5 ? '#ffffff' : '#d9d3c9' }); if (!raf) raf = requestAnimationFrame(loop); };
  let tl;
  const play = () => { tl && tl.kill(); const H = stage.getBoundingClientRect().height;
    gsap.set([hl, hr], { rotateY: 0, opacity: 1, x: 0 }); gsap.set(photo, { opacity: 1 }); gsap.set(cut, { scaleY: 0, opacity: 0 }); gsap.set(photo, { scale: 1.08 });
    const o = { y: 0 };
    tl = gsap.timeline()
      .set(cut, { opacity: 1 })
      .to(cut, { scaleY: 1, duration: 1.1, ease: 'power2.inOut' })
      .to(o, { y: H, duration: 1.1, ease: 'power2.inOut', onUpdate: () => dust(o.y) }, '<')
      .to(cut, { opacity: 0, duration: .3 })
      .to(hl, { rotateY: -96, duration: 1.6, ease: 'power3.inOut' }, '-=.1')
      .to(hr, { rotateY: 96, duration: 1.6, ease: 'power3.inOut' }, '<')
      .to(photo, { scale: 1, duration: 2.2, ease: 'power3.out' }, '<')
      .to([hl, hr], { opacity: 0, duration: .5 }, '-=.6');
    return tl; };
  $$('.mats button').forEach(b => b.addEventListener('click', () => { $$('.mats button').forEach(x => x.classList.toggle('on', x === b)); setTex(b.dataset.t); photo.src = `img/${b.dataset.p}.webp`; photo.alt = b.dataset.a; play(); }));
  $$('.mats button').forEach(b => { const im = new Image(); im.src = `img/${b.dataset.p}.webp`; });
  setTex('kochinsel');

  const heroIn = () => { gsap.from('.h1 .ln > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .1 }); gsap.from('.hero-head .eyebrow, .st-foot > *', { y: 18, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .3 }); gsap.delayedCall(.6, play); };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); gsap.set([hl, hr], { opacity: 0 }); }
  else if (root.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else { lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } }).from('#intro img', { opacity: 0, y: 16, duration: 1, ease: 'expo.out' }).to('#intro', { opacity: 0, duration: .5 }, 1.3).add(heroIn, 1.25); }
  if (rm) return;

  gsap.to('.team img', { scale: 1, ease: 'none', scrollTrigger: { trigger: '.team', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* Überschriften */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const s = document.createElement('span'); s.className = 'w'; const i = document.createElement('span'); i.textContent = p; s.appendChild(i); f.appendChild(s); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%' } }); });
  const y = gsap.utils.toArray('.intro-txt p, .flow li, .svc li, .m, .wiz, .r, .jobs article, .kt-list > div');
  gsap.set(y, { y: 30, opacity: 0 });
  ScrollTrigger.batch(y, { start: 'top 94%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .05, clearProps: 'transform,opacity' }) });
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
