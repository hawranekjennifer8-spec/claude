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

  // Hero: Plasmaschnitt. Ein glühender Schneidkopf fährt die Kontur ab, das Blech mit dem aktuellen Projekt fällt nach vorn weg, darunter liegt das nächste.
  const items = $$('.hero-data li').map(li => ({ src: li.dataset.src, w: +li.dataset.w, h: +li.dataset.h, t: li.dataset.t, b: li.dataset.b, alt: li.dataset.alt })), N = items.length;
  items.forEach(it => { const im = new Image(); im.src = it.src; });
  const cut = $('.cut'), base = $('.cut .base'), plate = $('.plate'), kerf = $('.kerf'), kG = $('.kerf-glow'), kL = $('.kerf-line'), spW = $('.sparks');
  const NS = 28, sp = []; for (let i = 0; i < NS; i++) { const d = document.createElement('i'); spW.appendChild(d); sp.push({ el: d, o: i / NS, a: Math.PI * (1.05 + ((i * 0.6180339) % 1) * 0.9), v: .55 + ((i * 0.37) % 1) * .9 }); }
  const head = document.createElement('i'); head.className = 'hd'; spW.appendChild(head);
  let W = 0, H = 0, baseK = -1, plateK = -1;
  const fit = it => { const r = it.w / it.h; let fw, fh; if (W / H > r) { fh = H; fw = H * r; } else { fw = W; fh = W / r; } return { x: (W - fw) / 2, y: (H - fh) / 2, w: fw, h: fh }; };
  const along = (R, d) => { const P = 2 * (R.w + R.h); d = ((d % P) + P) % P; if (d < R.w) return [R.x + d, R.y]; d -= R.w; if (d < R.h) return [R.x + R.w, R.y + d]; d -= R.h; if (d < R.w) return [R.x + R.w - d, R.y + R.h]; d -= R.w; return [R.x, R.y + R.h - d]; };
  const measure = () => { W = cut.clientWidth; H = cut.clientHeight; plateK = -1; kerf.setAttribute('viewBox', `0 0 ${W} ${H}`); };
  const hideFx = () => { plate.style.visibility = 'hidden'; kerf.style.visibility = 'hidden'; head.style.visibility = 'hidden'; sp.forEach(s => s.el.style.visibility = 'hidden'); };
  let p = 0, target = 0, raf = 0, ST = null, cur = 0, capK = -1;
  const prevB = $('.cv-prev'), nextB = $('.cv-next'), cnt = $('.cv-count'), hint = $('.hint'), pad = n => String(n).padStart(2, '0'), capT = $('.fc-t'), capB = $('.fc-b');
  if (matchMedia('(pointer: coarse)').matches) { document.documentElement.classList.add('touch'); $('.hint-t').innerHTML = 'Wischen oder scrollen –<br>Schnitt für Schnitt zum nächsten Projekt'; }
  const CUT = .56;
  const render = () => {
    const pos = p * (N - 1), k = Math.min(N - 2, Math.floor(pos)), t = pos - k, moving = t > .0005 && t < .999;
    const bk = moving ? k + 1 : Math.round(pos);
    if (bk !== baseK) { base.src = items[bk].src; baseK = bk; }
    if (!moving) { hideFx(); base.style.opacity = '1'; base.style.filter = ''; }
    else {
      const R = fit(items[k]), c = clamp(t / CUT), f = sm((t - CUT) / (1 - CUT));
      if (plateK !== k) { Object.assign(plate.style, { left: R.x + 'px', top: R.y + 'px', width: R.w + 'px', height: R.h + 'px', backgroundImage: `url(${items[k].src})` }); [kG, kL].forEach(r => { r.setAttribute('x', R.x); r.setAttribute('y', R.y); r.setAttribute('width', R.w); r.setAttribute('height', R.h); }); plateK = k; }
      plate.style.visibility = 'visible';
      plate.style.transform = `translate3d(0,${(f * f * H * 1.1).toFixed(1)}px,${(f * 120).toFixed(1)}px) rotateX(${(-f * 58).toFixed(2)}deg) rotateZ(${(f * 7).toFixed(2)}deg)`;
      plate.style.opacity = (1 - sm((f - .55) / .45)).toFixed(3);
      plate.style.setProperty('--edge', (Math.min(1, c * 4) * (1 - sm(f * 1.6))).toFixed(3));
      base.style.opacity = f > 0 ? (.25 + .75 * sm(f * 1.3)).toFixed(3) : '0';
      base.style.filter = `brightness(${(.55 + .45 * sm(f)).toFixed(3)})`;
      const P = 2 * (R.w + R.h), kv = 1 - sm(f * 3);
      kerf.style.visibility = kv > .01 ? 'visible' : 'hidden'; kerf.style.opacity = kv.toFixed(3);
      [kG, kL].forEach(r => { r.style.strokeDasharray = P; r.style.strokeDashoffset = (P * (1 - c)).toFixed(1); });
      const cutting = c > 0 && c < 1, sc = H / 500;
      const [hx, hy] = along(R, c * P);
      head.style.visibility = cutting ? 'visible' : 'hidden';
      if (cutting) head.style.transform = `translate3d(${hx.toFixed(1)}px,${hy.toFixed(1)}px,0)`;
      sp.forEach(s => {
        const a = (c * 9 + s.o) % 1, ce = c - a / 9;
        if (!cutting || ce < 0) { s.el.style.visibility = 'hidden'; return; }
        const [ex, ey] = along(R, ce * P), v = s.v * 150 * sc;
        const x = ex + Math.cos(s.a) * v * a, y = ey + Math.sin(s.a) * v * a * .6 + 320 * sc * a * a;
        s.el.style.visibility = 'visible'; s.el.style.opacity = (1 - a).toFixed(2);
        s.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(1.4 - a).toFixed(2)})`;
      });
    }
    cur = Math.min(N - 1, Math.round(pos));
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
  cut.addEventListener('click', () => LB.open(heroList, cur));
  cut.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); LB.open(heroList, cur); } });
  let tx = 0, ty = 0;
  cut.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  cut.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) goTo(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
  measure(); render();
  let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; measure(); render(); masonry(); } });

  // Was wir bauen: Index mit Bildbühne, die beim Scrollen (und am PC beim Überfahren) wechselt
  const lis = $$('.idx-list li'), stage = $('.iv-stage'), ivNo = $('.iv-no'), ivT = $('.iv-t');
  const imgs = lis.map(li => { const im = document.createElement('img'); im.src = li.dataset.img; im.alt = li.dataset.alt; im.width = li.dataset.w; im.height = li.dataset.h; im.loading = 'lazy'; stage.appendChild(im); return im; });
  let act = -1;
  const setAct = i => { if (i === act) return; const prev = act; act = i;
    lis.forEach((li, j) => li.classList.toggle('on', j === i));
    imgs.forEach((im, j) => { if (j !== i && j !== prev) im.className = ''; });
    if (prev >= 0) { imgs[prev].className = 'out'; }
    const im = imgs[i]; im.className = ''; void im.offsetWidth; im.className = 'on';
    ivNo.textContent = pad(i + 1); ivT.textContent = $('.nm', lis[i]).textContent; };
  setAct(0);
  lis.forEach((li, i) => {
    ScrollTrigger.create({ trigger: li, start: () => innerWidth < 900 ? 'top 62%' : 'top 58%', end: () => innerWidth < 900 ? 'bottom 62%' : 'bottom 58%', onToggle: st => st.isActive && setAct(i) });
    $('button', li).addEventListener('click', () => LB.open(lis.map(l => ({ src: l.dataset.img, alt: l.dataset.alt, cap: $('.nm', l).textContent })), i));
    if (matchMedia('(hover: hover)').matches) li.addEventListener('mouseenter', () => setAct(i));
  });
  stage.addEventListener('click', () => LB.open(lis.map(l => ({ src: l.dataset.img, alt: l.dataset.alt, cap: $('.nm', l).textContent })), Math.max(0, act)));
  stage.style.cursor = 'zoom-in';

  if (!RM) {
    const mob = matchMedia('(max-width: 900px)').matches;
    ST = ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: mob ? '+=260%' : '+=320%', pin: '.hero-pin', pinSpacing: true, anticipatePin: 1, refreshPriority: 1,
      onUpdate: st => { if (st.progress > .04) hint.classList.add('off'); set(st.progress > .01 ? st.progress * 1.06 : 0); } });
    gsap.from('.h1 .ln>span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: .12, delay: .1 });
    gsap.from('.hero .eyebrow, .hero .lead, .hero .cta', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .45 });
    gsap.fromTo('.cut', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.6, ease: 'expo.inOut', delay: .05, clearProps: 'clipPath' });
    gsap.from('.tick', { opacity: 0, scale: .4, duration: .8, ease: 'expo.out', stagger: .06, delay: 1.1 });
    // Zahlen zählen hoch
    $$('.cnt').forEach(el => { const to = +el.dataset.to, from = +(el.dataset.from || 0), o = { v: from }; el.textContent = from;
      gsap.to(o, { v: to, duration: to > 100 ? 2.2 : 1.4, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => el.textContent = Math.round(o.v) }); });
    gsap.from('.facts div', { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.facts', start: 'top 90%' } });
    // Überschriften Wort für Wort
    $$('.h2.sw').forEach(h => { const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(t)); return; } const s = document.createElement('span'); s.className = 'w'; s.innerHTML = '<i>' + t + '</i>'; f.appendChild(s); }); c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'SPAN') walk(c); }); walk(h);
      gsap.from($$('.w>i', h), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: h, start: 'top 86%' } }); });
    $$('.intro').forEach(el => gsap.from(el, { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    gsap.from('.idx-list li', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: '.idx-list', start: 'top 82%' } });
    // Bilder: von unten aufgedeckt
    $$('.rv').forEach(b => { const im = $('img', b); gsap.fromTo(b, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 88%' } }); gsap.fromTo(im, { scale: 1.12 }, { scale: 1, duration: 1.9, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 88%' } }); });
    gsap.from('.sv', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.svc', start: 'top 82%' } });
    // Sanierung: der Ablauf glüht Schritt für Schritt auf
    const proc = $('.proc'), pl = $$('li', proc);
    ScrollTrigger.create({ trigger: proc, start: 'top 75%', end: 'bottom 50%', scrub: true, onUpdate: st => { proc.style.setProperty('--pp', st.progress.toFixed(3)); pl.forEach((li, i) => li.classList.toggle('on', st.progress >= i / (pl.length - 1) - .02)); } });
    // Geschichte: Schiene füllt sich, Jahreszahl zählt mit
    const tl = $('.tl'), tli = $$('li', tl), yr = $('.yr-n'), yo = { v: 1894 };
    ScrollTrigger.create({ trigger: tl, start: 'top 60%', end: 'bottom 60%', scrub: true, onUpdate: st => tl.style.setProperty('--tp', st.progress.toFixed(3)) });
    tli.forEach(li => ScrollTrigger.create({ trigger: li, start: 'top 62%', onEnter: () => { li.classList.add('on'); gsap.to(yo, { v: +li.dataset.y, duration: 1.2, ease: 'power3.out', overwrite: true, onUpdate: () => yr.textContent = Math.round(yo.v) }); },
      onLeaveBack: () => { li.classList.remove('on'); const pv = li.previousElementSibling; gsap.to(yo, { v: pv ? +pv.dataset.y : 1894, duration: .9, ease: 'power3.out', overwrite: true, onUpdate: () => yr.textContent = Math.round(yo.v) }); } }));
    gsap.from('.tl li', { x: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: tl, start: 'top 80%' } });
    gsap.from('.jobs li', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.jobs', start: 'top 88%' } });
    gsap.from('.team > div, .form', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '#kontakt', start: 'top 70%' } });
    // Buttons folgen sanft dem Mauszeiger
    if (matchMedia('(hover: hover)').matches) $$('.btn').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .5, ease: 'power3.out' }); }); b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' })); });
  } else { $$('.tl li, .proc li').forEach(li => li.classList.add('on')); $('.tl').style.setProperty('--tp', 1); $('.proc').style.setProperty('--pp', 1); }

  // Arbeiten: Spalten-Masonry per Skript (in jedem Browser gleich, kein Bild wird beschnitten) + Filter
  const mas = $('#mas'), gItems = $$('.gi', mas);
  function masonry() {
    const n = innerWidth < 560 ? 2 : innerWidth < 1000 ? 3 : 4;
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
  const sg = $$('[data-g="s"]'); sg.forEach((b, i) => b.addEventListener('click', () => LB.open(sg.map(x => ({ src: $('img', x).src, alt: $('img', x).alt, cap: ($('span', x) || {}).textContent || $('img', x).alt })), i)));

  // Anfrage → E-Mail-Programm
  const f = $('#form'), err = $('.err', f);
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.name.value.trim()) { err.textContent = 'Bitte geben Sie Ihren Namen an.'; f.name.focus(); return; }
    if (!f.tel.value.trim() && !f.mail.value.trim()) { err.textContent = 'Bitte eine Telefonnummer oder E-Mail-Adresse angeben, damit wir antworten können.'; f.tel.focus(); return; }
    err.textContent = '';
    const L2 = [`Thema: ${f.thema.value}`, `Objekt: ${f.obj.value}`]; if (f.ort.value.trim()) L2.push(`Ort/PLZ: ${f.ort.value.trim()}`);
    if (f.msg.value.trim()) L2.push('', f.msg.value.trim());
    L2.push('', `Name: ${f.name.value.trim()}`); if (f.tel.value.trim()) L2.push(`Telefon: ${f.tel.value.trim()}`); if (f.mail.value.trim()) L2.push(`E-Mail: ${f.mail.value.trim()}`);
    location.href = 'mailto:info@happ-metallbau.de?subject=' + encodeURIComponent('Anfrage: ' + f.thema.value) + '&body=' + encodeURIComponent(L2.join('\n'));
  });
  addEventListener('load', () => { measure(); render(); ScrollTrigger.refresh(); });
})();
