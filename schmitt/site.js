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

  // Hero: Schwebetüren. Die nächste Arbeit gleitet als drei Schranktüren auf zwei Laufschienen ein – hintere Schiene zuerst, die vorderen Türen fahren darüber und schließen passgenau. Danach verschwinden Fugen und Schatten, es bleibt nur das Foto.
  const items = $$('.hero-data li').map(li => ({ src: li.dataset.src, w: +li.dataset.w, h: +li.dataset.h, t: li.dataset.t, b: li.dataset.b, alt: li.dataset.alt })), N = items.length;
  items.forEach(it => { it.img = new Image(); it.img.src = it.src; });
  const hb = $('.tf'), base = $('.tf .base'), cv = $('.tf-c'), ctx = cv.getContext('2d');
  let W = 0, H = 0, DPR = 1, baseK = -1, LV = [];
  const BG = '#141617';
  const fit = it => { const r = it.w / it.h; let fw, fh; if (W / H > r) { fh = H; fw = H * r; } else { fw = W; fh = W / r; } return [(W - fw) / 2, (H - fh) / 2, fw, fh]; };
  const measure = () => { W = hb.clientWidth; H = hb.clientHeight; DPR = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    const lw = W / 3;
    // i: Position, back: hintere Schiene, d: Start, du: Dauer
    LV = [{ i: 1, back: 1, d: 0, du: .5 }, { i: 2, back: 0, d: .13, du: .46 }, { i: 0, back: 0, d: .22, du: .56 }].map(l => ({ ...l, x: l.i * lw, w: lw })); };
  const drawImg = (it, ox = 0) => { if (!it.img.complete) return; const [x, y, w, h] = fit(it); ctx.drawImage(it.img, x + ox, y, w, h); };
  const soft = u => 1 - Math.pow(1 - clamp(u), 4); // Soft-Close: stark gedämpft, ohne Nachfedern
  const paint = (k, t) => {
    const cur = items[k], nx = items[k + 1], A = 1 - sm((t - .78) / .2);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); drawImg(cur);
    ctx.fillStyle = `rgba(8,9,10,${(.5 * sm(t / .35) * A).toFixed(3)})`; ctx.fillRect(0, 0, W, H);
    LV.forEach(l => { const u = soft((t - l.d) / l.du); if (u <= 0) return; const ox = (1 - u) * (W + 40 - l.x), X = l.x + ox, mv = 1 - u;
      if (X >= W) return;
      // Schlagschatten der Tür auf das, was dahinter liegt
      const sw = 34, sg = ctx.createLinearGradient(X - sw, 0, X, 0); sg.addColorStop(0, 'rgba(0,0,0,0)'); sg.addColorStop(1, `rgba(0,0,0,${((.38 + .2 * mv) * A).toFixed(3)})`);
      ctx.fillStyle = sg; ctx.fillRect(X - sw, 0, sw, H);
      ctx.save(); ctx.beginPath(); ctx.rect(X, 0, l.w + (l.i === 2 ? 1 : 0), H); ctx.clip(); ctx.fillStyle = BG; ctx.fillRect(X, 0, l.w + 1, H); drawImg(nx, ox);
      if (l.back) { ctx.fillStyle = `rgba(6,7,8,${(.2 * A).toFixed(3)})`; ctx.fillRect(X, 0, l.w, H); }
      // Kanten: Lichtkante vorn, Schattenkante hinten
      ctx.fillStyle = `rgba(255,244,226,${(.42 * A).toFixed(3)})`; ctx.fillRect(X, 0, 1.5, H);
      ctx.fillStyle = `rgba(0,0,0,${(.35 * A).toFixed(3)})`; ctx.fillRect(X + l.w - 1.5, 0, 1.5, H);
      // Griffmulde nahe der Vorderkante
      const gx = X + Math.min(18, l.w * .07), gy = H * .36, gh = H * .28;
      ctx.fillStyle = `rgba(0,0,0,${(.45 * A).toFixed(3)})`; ctx.fillRect(gx, gy, 3, gh);
      ctx.fillStyle = `rgba(255,244,226,${(.35 * A).toFixed(3)})`; ctx.fillRect(gx + 3, gy, 1, gh);
      ctx.restore(); });
    // Laufschiene oben, solange Türen fahren
    const rail = A * (1 - sm((t - .62) / .16)); if (rail > .01) { ctx.fillStyle = `rgba(190,196,200,${(.55 * rail).toFixed(3)})`; ctx.fillRect(0, 0, W, 3); ctx.fillStyle = `rgba(0,0,0,${(.35 * rail).toFixed(3)})`; ctx.fillRect(0, 3, W, 2); }
  };
  let p = 0, target = 0, raf = 0, ST = null, cur = 0, capK = -1;
  const prevB = $('.cv-prev'), nextB = $('.cv-next'), cnt = $('.cv-count'), hint = $('.hint'), pad = n => String(n).padStart(2, '0'), capT = $('.fc-t'), capB = $('.fc-b');
  if (matchMedia('(pointer: coarse)').matches) { document.documentElement.classList.add('touch'); $('.hint-t').innerHTML = 'Wischen –<br>Türen gleiten auf'; }
  const render = () => {
    const pos = p * (N - 1), k = Math.min(N - 2, Math.floor(pos)), t = clamp((pos - k - .06) / .88), moving = t > .0005 && t < .999;
    const bk = moving ? k : (t >= .999 ? k + 1 : k);
    if (bk !== baseK) { base.src = items[bk].src; baseK = bk; }
    if (moving) { paint(k, t); cv.style.visibility = 'visible'; } else cv.style.visibility = 'hidden';
    cur = moving ? Math.min(N - 1, Math.round(k + t)) : bk;
    if (cur !== capK) { capK = cur; capT.textContent = items[cur].t; capB.textContent = items[cur].b; }
    cnt.textContent = pad(cur + 1) + ' / ' + pad(N); prevB.disabled = cur === 0; nextB.disabled = cur === N - 1;
  };
  const loop = () => { const d = target - p; if (Math.abs(d) > .0006) { p += d * .1; render(); raf = requestAnimationFrame(loop); } else { p = target; render(); raf = 0; } };
  const set = v => { target = clamp(v); if (!raf) raf = requestAnimationFrame(loop); };
  const goTo = i => { i = Math.max(0, Math.min(N - 1, i)); hint.classList.add('off'); if (RM || !ST) { p = target = i / (N - 1); render(); return; }
    const y = ST.start + (i / (N - 1)) / 1.06 * (ST.end - ST.start) + (i ? 2 : 0);
    lenis ? lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: 'smooth' }); };
  prevB.addEventListener('click', () => goTo(cur - 1)); nextB.addEventListener('click', () => goTo(cur + 1));
  const heroList = items.map(it => ({ src: it.src, alt: it.alt, cap: it.t + ': ' + it.b }));
  hb.addEventListener('click', () => LB.open(heroList, cur));
  hb.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); LB.open(heroList, cur); } });
  let tx = 0, ty = 0;
  hb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  hb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) goTo(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
  measure(); render();
  let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; measure(); render(); masonry(); } });

  if (!RM) {
    const mob = matchMedia('(max-width: 900px)').matches;
    ST = ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: mob ? '+=260%' : '+=320%', pin: '.hero-pin', pinSpacing: true, anticipatePin: 1, refreshPriority: 1,
      onUpdate: st => { if (st.progress > .04) hint.classList.add('off'); set(st.progress > .01 ? st.progress * 1.06 : 0); } });
    gsap.from('.h1 .ln>span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .12, delay: .1 });
    gsap.from('.hero .eyebrow, .hero .lead, .hero .cta', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .45 });
    gsap.fromTo('.tf', { clipPath: 'inset(50% 50% 50% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.7, ease: 'expo.inOut', delay: .05, clearProps: 'clipPath' });
    // Zahlen zählen hoch
    $$('.cnt').forEach(el => { const to = +el.dataset.to, from = +(el.dataset.from || 0), o = { v: from }, fmt = v => el.dataset.sep ? Math.round(v).toLocaleString('de-DE') : Math.round(v); el.textContent = fmt(from);
      gsap.to(o, { v: to, duration: to > 100 ? 2.2 : 1.4, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => el.textContent = fmt(o.v) }); });
    gsap.from('.facts div', { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.facts', start: 'top 90%' } });
    // Überschriften Wort für Wort
    $$('.h2.sw').forEach(h => { const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(t)); return; } const s = document.createElement('span'); s.className = 'w'; s.innerHTML = '<i>' + t + '</i>'; f.appendChild(s); }); c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'SPAN') walk(c); }); walk(h);
      gsap.from($$('.w>i', h), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: h, start: 'top 86%' } }); });
    $$('.intro').forEach(el => gsap.from(el, { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    // Bilder: von unten aufgedeckt
    $$('.rv').forEach(b => { const im = $('img', b); gsap.fromTo(b, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 88%' } }); gsap.fromTo(im, { scale: 1.12 }, { scale: 1, duration: 1.9, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 88%' } }); });
    gsap.from('.sc', { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.svc4', start: 'top 85%' } });
    gsap.from('.val', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.vals', start: 'top 85%' } });
    // Ablauf: Linie füllt sich, Schritte leuchten nacheinander auf
    const stp = $('#steps'), sts = $$('li', stp);
    ScrollTrigger.create({ trigger: stp, start: 'top 75%', end: 'bottom 55%', scrub: true, onUpdate: st => { stp.style.setProperty('--p', st.progress.toFixed(3)); sts.forEach((li, i) => li.classList.toggle('on', st.progress >= i / sts.length - .001)); } });
    gsap.from('.mu-sw i', { yPercent: 60, opacity: 0, rotate: -6, duration: 1.3, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.mu', start: 'top 80%' } });
    gsap.from('.acc details', { y: 20, opacity: 0, duration: .9, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.acc', start: 'top 85%' } });
    // Aussage: Wort für Wort heller beim Scrollen
    const big = $('#big'); big.innerHTML = big.textContent.split(' ').map(w => `<span class="wd${/Stange\.|möglich|möglich\./.test(w) ? ' hl' : ''}">${w}</span>`).join(' ');
    const wds = $$('.wd', big);
    ScrollTrigger.create({ trigger: big, start: 'top 80%', end: 'bottom 45%', scrub: true, onUpdate: st => { const n = Math.round(st.progress * wds.length); wds.forEach((w, i) => w.classList.toggle('on', i < n)); } });
    gsap.from('.form', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '#kontakt', start: 'top 70%' } });
    // Buttons folgen sanft dem Mauszeiger
    if (matchMedia('(hover: hover)').matches) $$('.btn').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .5, ease: 'power3.out' }); }); b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' })); });
  }

  // Materialien: Laufband, beim Scrollen schneller
  const mt = $('.mat-t'); let mx = 0, mw = 0, vel = 0, lastY = scrollY; const mm = () => mw = mt.scrollWidth / 2; mm(); addEventListener('resize', mm);
  if (!RM) gsap.ticker.add(() => { const y = scrollY, d = Math.abs(y - lastY); lastY = y; vel += (Math.min(40, d) - vel) * .1; mx -= .5 + vel * .3; if (mx <= -mw) mx += mw; mt.style.transform = `translate3d(${mx.toFixed(1)}px,0,0)`; });
  // Arbeiten: Spalten-Masonry per Skript (in jedem Browser gleich, kein Bild wird beschnitten) + Filter
  const mas = $('#mas'), gItems = $$('.gi', mas);
  function masonry() {
    const n = innerWidth < 1000 ? 2 : 3;
    mas.querySelectorAll('.col').forEach(c => c.remove());
    const cols = Array.from({ length: n }, () => { const d = document.createElement('div'); d.className = 'col'; mas.appendChild(d); return d; }), h = Array(n).fill(0);
    gItems.forEach(it => { if (it.hidden) { cols[0].appendChild(it); return; } const im = $('img', it), r = +im.getAttribute('height') / +im.getAttribute('width'); const k = h.indexOf(Math.min(...h)); cols[k].appendChild(it); h[k] += r + .1; });
    ScrollTrigger.refresh();
  }
  masonry();
  const chips = $$('.chips button');
  chips.forEach(c => c.addEventListener('click', () => { const k = c.dataset.f; chips.forEach(x => x.setAttribute('aria-pressed', x === c)); gItems.forEach(it => it.hidden = !(k === '*' || it.dataset.c === k)); masonry();
    if (!RM) gsap.fromTo(gItems.filter(i => !i.hidden), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out', stagger: .025 }); }));
  if (!RM) gsap.from(gItems, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .02, scrollTrigger: { trigger: mas, start: 'top 88%' } });
  $$('[data-g="d"]').forEach(b => b.addEventListener('click', () => { const vis = gItems.filter(i => !i.hidden).map(i => $('.ph', i)); LB.open(vis.map(x => ({ src: $('img', x).src, alt: $('img', x).alt, cap: $('img', x).alt })), vis.indexOf(b)); }));

  // Anfrage → E-Mail-Programm
  const f = $('#form'), err = $('.err', f);
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.name.value.trim()) { err.textContent = 'Bitte geben Sie Ihren Namen an.'; f.name.focus(); return; }
    if (!f.tel.value.trim() && !f.mail.value.trim()) { err.textContent = 'Bitte eine Telefonnummer oder E-Mail-Adresse angeben, damit wir antworten können.'; f.tel.focus(); return; }
    err.textContent = '';
    const L2 = [`Möbelstück: ${f.thema.value}`]; if (f.ort.value.trim()) L2.push(`Ort/PLZ: ${f.ort.value.trim()}`);
    if (f.msg.value.trim()) L2.push('', f.msg.value.trim());
    L2.push('', `Name: ${f.name.value.trim()}`); if (f.tel.value.trim()) L2.push(`Telefon: ${f.tel.value.trim()}`); if (f.mail.value.trim()) L2.push(`E-Mail: ${f.mail.value.trim()}`);
    location.href = 'mailto:info@moebelbau-schmitt.de?subject=' + encodeURIComponent('Anfrage Möbelbau: ' + f.thema.value) + '&body=' + encodeURIComponent(L2.join('\n'));
  });
  addEventListener('load', () => { measure(); render(); ScrollTrigger.refresh(); });
})();
