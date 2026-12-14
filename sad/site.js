(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (!RM) {
    lenis = new Lenis({ lerp: .085, anchors: { offset: -70 } }); window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const hdr = $('.hdr'), bar = $('.progress i');
  const onScroll = () => { hdr.classList.toggle('sc', scrollY > 10); const m = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const mb = $('.menu-btn'), mn = $('.mnav');
  const setMenu = o => { mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); mn.hidden = !o; o ? lenis && lenis.stop() : lenis && lenis.start(); document.documentElement.style.overflow = o ? 'hidden' : ''; };
  mb.addEventListener('click', () => setMenu(mb.getAttribute('aria-expanded') !== 'true'));
  $$('.mnav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mn.hidden) setMenu(false); });
  $$('.nav a').forEach(a => { const s = $(a.getAttribute('href')); if (s) ScrollTrigger.create({ trigger: s, start: 'top 45%', end: 'bottom 45%', onToggle: st => a.classList.toggle('on', st.isActive) }); });

  // Hero: Schellackpolitur. Beim Laden liegt das Möbel matt und stumpf da; der Polierballen zieht in Achten über die Fläche und legt den Glanz frei. Danach steht nur das unveränderte Foto.
  const pol = $('.pol'), base = $('.pol .base'), cv = $('.pol-c'), ctx = cv.getContext('2d');
  const img = new Image(); img.src = base.currentSrc || base.src;
  let W = 0, H = 0, DPR = 1, matte = null, mctx = null, running = false;
  const fit = () => { const r = 1800 / 1031; let fw, fh; if (W / H > r) { fh = H; fw = H * r; } else { fw = W; fh = W / r; } return [(W - fw) / 2, (H - fh) / 2, fw, fh]; };
  const prep = () => {
    W = pol.clientWidth; H = pol.clientHeight; DPR = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    matte = document.createElement('canvas'); matte.width = cv.width; matte.height = cv.height; mctx = matte.getContext('2d');
    mctx.setTransform(DPR, 0, 0, DPR, 0, 0); const [x, y, w, h] = fit();
    mctx.fillStyle = '#120d0a'; mctx.fillRect(0, 0, W, H); mctx.drawImage(img, x, y, w, h);
    // stumpfe, vergraute Oberfläche: Farbe raus, Grauschleier drüber, feiner Staub
    mctx.globalCompositeOperation = 'saturation'; mctx.fillStyle = 'rgba(128,128,128,.72)'; mctx.fillRect(x, y, w, h);
    mctx.globalCompositeOperation = 'source-over'; mctx.fillStyle = 'rgba(206,196,182,.42)'; mctx.fillRect(x, y, w, h);
    mctx.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 900; i++) mctx.fillRect(x + Math.random() * w, y + Math.random() * h, 1.2, 1.2);
    mctx.globalCompositeOperation = 'destination-out';
  };
  const brush = (bx, by, r, a) => { const g = mctx.createRadialGradient(bx, by, r * .15, bx, by, r); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); mctx.fillStyle = g; mctx.beginPath(); mctx.arc(bx, by, r, 0, Math.PI * 2); mctx.fill(); };
  const path = p => { const th = p * Math.PI * 2 * 4.2; return [W * (.06 + .88 * p) + Math.sin(th) * W * .07, H * .5 + Math.sin(th * 2) * H * .36]; };
  const polish = () => {
    if (RM || running || !img.complete) return; running = true; prep(); cv.style.visibility = 'visible';
    const T = 2600, t0 = performance.now(); let last = 0;
    const tick = now => {
      const p = Math.min(1, (now - t0) / T), R = Math.min(W, H) * .2;
      for (let q = last; q <= p; q += .0025) { const [bx, by] = path(q); brush(bx, by, R, .5); }
      last = p;
      const fade = Math.max(0, (p - .78) / .22), [bx, by] = path(p);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H);
      ctx.drawImage(img, ...fit());
      ctx.globalAlpha = 1 - fade; ctx.drawImage(matte, 0, 0, W, H); ctx.globalAlpha = 1;
      // Glanz, der dem Ballen folgt
      const sh = ctx.createRadialGradient(bx - R * .3, by - R * .3, 0, bx, by, R * 1.4); sh.addColorStop(0, `rgba(255,236,200,${(.22 * (1 - fade)).toFixed(3)})`); sh.addColorStop(1, 'rgba(255,236,200,0)'); ctx.fillStyle = sh; ctx.fillRect(0, 0, W, H);
      // der Polierballen: Leinen um Wolle, mit Schatten
      if (p < .92) { const a = 1 - Math.max(0, (p - .82) / .1), r = Math.min(W, H) * .075;
        ctx.save(); ctx.globalAlpha = a; ctx.translate(bx, by); ctx.rotate(Math.sin(p * 40) * .25);
        ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(r * .18, r * .3, r * 1.05, r * .86, 0, 0, Math.PI * 2); ctx.fill();
        const bg = ctx.createRadialGradient(-r * .35, -r * .35, r * .1, 0, 0, r); bg.addColorStop(0, '#fbf3e4'); bg.addColorStop(.6, '#e6d6bb'); bg.addColorStop(1, '#bca788');
        ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(0, 0, r, r * .82, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(120,96,64,.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-r * .6, -r * .1); ctx.quadraticCurveTo(0, r * .25, r * .55, -r * .2); ctx.stroke();
        ctx.restore(); }
      // zum Schluss ein Lichtstreif über die frisch polierte Fläche
      if (p > .7) { const s = (p - .7) / .3, lx = -W * .4 + s * W * 1.8, lg = ctx.createLinearGradient(lx - W * .18, 0, lx + W * .18, H * .4);
        lg.addColorStop(0, 'rgba(255,245,225,0)'); lg.addColorStop(.5, `rgba(255,245,225,${(.28 * Math.sin(s * Math.PI)).toFixed(3)})`); lg.addColorStop(1, 'rgba(255,245,225,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H); }
      if (p < 1) requestAnimationFrame(tick); else { cv.style.visibility = 'hidden'; running = false; }
    };
    requestAnimationFrame(tick);
  };
  const start = () => setTimeout(polish, 900);
  img.complete ? start() : img.addEventListener('load', start, { once: true });
  $('.again').addEventListener('click', e => { e.stopPropagation(); polish(); });
  const heroList = [{ src: base.src, alt: base.alt, cap: 'Restauration – historisches Möbelstück' }];
  pol.addEventListener('click', () => LB.open(heroList, 0));
  pol.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); LB.open(heroList, 0); } });

  if (!RM) {
    gsap.from('.h1 .ln>span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .12, delay: .1 });
    gsap.from('.hero .eyebrow, .hero .lead, .hero .cta', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .45 });
    gsap.fromTo('.pol', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.4, ease: 'expo.inOut', delay: .05, clearProps: 'clipPath' });
    $$('.h2.sw').forEach(h => { const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(t)); return; } const s = document.createElement('span'); s.className = 'w'; s.innerHTML = '<i>' + t + '</i>'; f.appendChild(s); }); c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'SPAN') walk(c); }); walk(h);
      gsap.from($$('.w>i', h), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: h, start: 'top 86%' } }); });
    $$('.intro').forEach(el => gsap.from(el, { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    const steps = $('#steps');
    ScrollTrigger.create({ trigger: steps, start: 'top 72%', end: 'bottom 55%', scrub: true, onUpdate: st => steps.style.setProperty('--sp', st.progress.toFixed(3)) });
    $$('li', steps).forEach(li => ScrollTrigger.create({ trigger: li, start: 'top 70%', onEnter: () => li.classList.add('on'), onLeaveBack: () => li.classList.remove('on') }));
    gsap.from('#steps li', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: steps, start: 'top 82%' } });
    // Bilder: von unten aufgedeckt, mit leichtem Zoom
    $$('.ch-i figure, .tools').forEach(fg => { const b = $('.ph', fg), im = $('img', fg);
      gsap.fromTo(b, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: fg, start: 'top 88%' } });
      gsap.fromTo(im, { scale: 1.12 }, { scale: 1, duration: 1.9, ease: 'expo.out', scrollTrigger: { trigger: fg, start: 'top 88%' } }); });
    gsap.from('.ch-t', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.chs', start: 'top 80%' } });
    gsap.from('.prod li', { y: 24, opacity: 0, duration: .9, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.prod', start: 'top 85%' } });
    const big = $('#big'); big.innerHTML = big.textContent.split(' ').map(w => `<span class="wd${/Fertigungsmaschine|direkt|vernetzten,/.test(w) ? ' hl' : ''}">${w}</span>`).join(' ');
    const wds = $$('.wd', big);
    ScrollTrigger.create({ trigger: big, start: 'top 80%', end: 'bottom 45%', scrub: true, onUpdate: st => { const n = Math.round(st.progress * wds.length); wds.forEach((w, i) => w.classList.toggle('on', i < n)); } });
    gsap.from('.form', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '#kontakt', start: 'top 70%' } });
    // Holzarten: Laufband, beim Scrollen schneller
    const mt = $('.woods-t'); let mx = 0, mw = 0, vel = 0, lastY = scrollY; const mm = () => mw = mt.scrollWidth / 2; mm(); addEventListener('resize', mm);
    gsap.ticker.add(() => { const y = scrollY, d = Math.abs(y - lastY); lastY = y; vel += (Math.min(40, d) - vel) * .1; mx -= .5 + vel * .3; if (mx <= -mw) mx += mw; mt.style.transform = `translate3d(${mx.toFixed(1)}px,0,0)`; });
  }
  // Lightbox für alle Fotos
  const all = $$('[data-g="d"]');
  all.forEach((b, i) => b.addEventListener('click', () => LB.open(all.map(x => ({ src: $('img', x).src, alt: $('img', x).alt, cap: ($('span', x) || {}).textContent || $('img', x).alt })), i)));
  let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; ScrollTrigger.refresh(); } });

  // Anfrage → E-Mail-Programm
  const f = $('#form'), err = $('.err', f);
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.name.value.trim()) { err.textContent = 'Bitte geben Sie Ihren Namen an.'; f.name.focus(); return; }
    if (!f.tel.value.trim() && !f.mail.value.trim()) { err.textContent = 'Bitte eine Telefonnummer oder E-Mail-Adresse angeben, damit wir antworten können.'; f.tel.focus(); return; }
    err.textContent = '';
    const L2 = [`Vorhaben: ${f.thema.value}`]; if (f.ort.value.trim()) L2.push(`Ort/PLZ: ${f.ort.value.trim()}`);
    if (f.msg.value.trim()) L2.push('', f.msg.value.trim());
    L2.push('', `Name: ${f.name.value.trim()}`); if (f.tel.value.trim()) L2.push(`Telefon: ${f.tel.value.trim()}`); if (f.mail.value.trim()) L2.push(`E-Mail: ${f.mail.value.trim()}`);
    location.href = 'mailto:mail@schreinerei-antik-design.de?subject=' + encodeURIComponent('Anfrage Schreinerei: ' + f.thema.value) + '&body=' + encodeURIComponent(L2.join('\n'));
  });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
