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

  // Hero: Kapitonieren. Das nächste Stück wird Raute für Raute aufgezogen – jede Raute wölbt sich wie ein Polster nach außen, an den Ecken sitzen die Knöpfe, danach glättet sich alles zum ruhigen Foto.
  const items = $$('.hero-data li').map(li => ({ src: li.dataset.src, w: +li.dataset.w, h: +li.dataset.h, t: li.dataset.t, b: li.dataset.b, alt: li.dataset.alt })), N = items.length;
  items.forEach(it => { it.img = new Image(); it.img.src = it.src; });
  const hb = $('.tf'), base = $('.tf .base'), cv = $('.tf-c'), ctx = cv.getContext('2d');
  let W = 0, H = 0, DPR = 1, cells = [], baseK = -1;
  const fit = it => { const r = it.w / it.h; let fw, fh; if (W / H > r) { fh = H; fw = H * r; } else { fw = W; fh = W / r; } return [(W - fw) / 2, (H - fh) / 2, fw, fh]; };
  const measure = () => {
    W = hb.clientWidth; H = hb.clientHeight; DPR = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    const a = Math.max(46, W / 6.5), b = a * 1.18, mx = W / 2, my = H / 2, R = Math.hypot(mx, my);
    cells = [];
    for (let j = -1; j * b / 2 <= H + b; j++) for (let i = -1; i * a <= W + a; i++) {
      const cx = i * a + (j & 1 ? a / 2 : 0), cy = j * b / 2;
      const P = [[cx, cy - b / 2], [cx + a / 2, cy], [cx, cy + b / 2], [cx - a / 2, cy]];
      if (cx + a / 2 < 0 || cx - a / 2 > W || cy + b / 2 < 0 || cy - b / 2 > H) continue;
      const d = Math.hypot(cx - mx, cy - my) / R, key = d * .9 + (((i * 31 + j * 17) % 7) + 7) % 7 * .006;
      cells.push({ P, cx, cy, a, b, key });
    }
    cells.sort((p, q) => p.key - q.key);
  };
  const path = P => { ctx.moveTo(P[0][0], P[0][1]); for (let i = 1; i < 4; i++) ctx.lineTo(P[i][0], P[i][1]); ctx.closePath(); };
  const drawImg = it => { if (!it.img.complete) return; const [x, y, w, h] = fit(it); ctx.drawImage(it.img, x, y, w, h); };
  const paint = (k, t) => {
    const cur = items[k], nx = items[k + 1], A = 1 - sm((t - .72) / .28);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#1C0A10'; ctx.fillRect(0, 0, W, H); drawImg(cur);
    const done = [], mov = [];
    cells.forEach(c => { const f = sm((t - c.key * .6) / .34); c.f = f; if (f >= 1) done.push(c); else if (f > 0) mov.push(c); });
    if (done.length) { ctx.save(); ctx.beginPath(); done.forEach(c => path(c.P)); ctx.clip(); ctx.fillStyle = '#1C0A10'; ctx.fillRect(0, 0, W, H); drawImg(nx); ctx.restore(); }
    mov.forEach(c => {
      const s = .78 + .22 * c.f;
      ctx.save(); ctx.beginPath(); path(c.P); ctx.clip(); ctx.fillStyle = '#1C0A10'; ctx.fill();
      ctx.globalAlpha = Math.min(1, c.f * 1.6); ctx.translate(c.cx, c.cy); ctx.scale(s, s); ctx.translate(-c.cx, -c.cy); drawImg(nx); ctx.restore();
    });
    if (A > .01) {
      [...done, ...mov].forEach(c => {
        const q = A * Math.min(1, c.f * 1.5), g = ctx.createRadialGradient(c.cx, c.cy - c.b * .08, 0, c.cx, c.cy, c.b * .62);
        g.addColorStop(0, `rgba(255,236,230,${(.16 * q).toFixed(3)})`); g.addColorStop(.55, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(20,0,8,${(.5 * q).toFixed(3)})`);
        ctx.save(); ctx.beginPath(); path(c.P); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(c.cx - c.a, c.cy - c.b, c.a * 2, c.b * 2); ctx.restore();
      });
      ctx.beginPath(); [...done, ...mov].forEach(c => path(c.P)); ctx.lineWidth = 1; ctx.strokeStyle = `rgba(20,0,8,${(.35 * A).toFixed(3)})`; ctx.stroke();
      [...done, ...mov].forEach(c => {
        const q = A * Math.min(1, Math.max(0, (c.f - .25) / .35)); if (q <= .01) return;
        const [x, y] = c.P[0], r = c.a * .06, g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
        g.addColorStop(0, `rgba(240,215,170,${q})`); g.addColorStop(.45, `rgba(130,90,40,${q})`); g.addColorStop(1, `rgba(30,10,8,${q})`);
        ctx.beginPath(); ctx.arc(x, y + r * .25, r * 1.15, 0, Math.PI * 2); ctx.fillStyle = `rgba(0,0,0,${(.35 * q).toFixed(3)})`; ctx.fill();
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
      });
    }
  };
  let p = 0, target = 0, raf = 0, ST = null, cur = 0, capK = -1;
  const prevB = $('.cv-prev'), nextB = $('.cv-next'), cnt = $('.cv-count'), hint = $('.hint'), pad = n => String(n).padStart(2, '0'), capT = $('.fc-t'), capB = $('.fc-b');
  if (matchMedia('(pointer: coarse)').matches) { document.documentElement.classList.add('touch'); $('.hint-t').innerHTML = 'Wischen für das<br>nächste Stück'; }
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
    gsap.from('.tc', { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.tech', start: 'top 80%' } });
    gsap.from('.sv', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.svc', start: 'top 85%' } });
    // Bilder: von unten aufgedeckt
    $$('.rv').forEach(b => { const im = $('img', b); gsap.fromTo(b, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 88%' } }); gsap.fromTo(im, { scale: 1.12 }, { scale: 1, duration: 1.9, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 88%' } }); });
    // Geschichte: Schiene füllt sich
    const tl = $('.tl'), tli = $$('li', tl);
    ScrollTrigger.create({ trigger: tl, start: 'top 60%', end: 'bottom 60%', scrub: true, onUpdate: st => tl.style.setProperty('--tp', st.progress.toFixed(3)) });
    tli.forEach(li => ScrollTrigger.create({ trigger: li, start: 'top 62%', onEnter: () => li.classList.add('on'), onLeaveBack: () => li.classList.remove('on') }));
    gsap.from('.tl li', { x: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: tl, start: 'top 80%' } });
    gsap.from('.lc', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.loc', start: 'top 85%' } });
    gsap.from('.form', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '#kontakt', start: 'top 70%' } });
    // Buttons folgen sanft dem Mauszeiger
    if (matchMedia('(hover: hover)').matches) $$('.btn').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .5, ease: 'power3.out' }); }); b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' })); });
  }

  // Stilepochen: zwei Reihen laufen gegenläufig, beim Scrollen schneller
  const rows = $$('.epo-t').map((el, i) => ({ el, x: 0, dir: i ? 1 : -1, w: 0 }));
  const mw = () => rows.forEach(r => r.w = r.el.scrollWidth / 2); mw(); addEventListener('resize', mw);
  let vel = 0, lastY = scrollY;
  if (!RM) gsap.ticker.add(() => { const y = scrollY, d = y - lastY; lastY = y; vel += (Math.min(40, Math.abs(d)) - vel) * .1;
    rows.forEach(r => { r.x += r.dir * (0.5 + vel * .35); if (r.x <= -r.w) r.x += r.w; if (r.x > 0) r.x -= r.w; r.el.style.transform = `translate3d(${r.x.toFixed(1)}px,0,0)`; }); });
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
  const sg = $$('[data-g="m"]'); sg.forEach((b, i) => b.addEventListener('click', () => LB.open(sg.map(x => ({ src: $('img', x).src, alt: $('img', x).alt, cap: ($('span', x) || {}).textContent || $('img', x).alt })), i)));

  // Anfrage → E-Mail-Programm
  const f = $('#form'), err = $('.err', f);
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.name.value.trim()) { err.textContent = 'Bitte geben Sie Ihren Namen an.'; f.name.focus(); return; }
    if (!f.tel.value.trim() && !f.mail.value.trim()) { err.textContent = 'Bitte eine Telefonnummer oder E-Mail-Adresse angeben, damit wir antworten können.'; f.tel.focus(); return; }
    err.textContent = '';
    const L2 = [`Möbelstück: ${f.thema.value}`, `Standort: ${f.ort2.value}`];
    if (f.msg.value.trim()) L2.push('', f.msg.value.trim());
    L2.push('', `Name: ${f.name.value.trim()}`); if (f.tel.value.trim()) L2.push(`Telefon: ${f.tel.value.trim()}`); if (f.mail.value.trim()) L2.push(`E-Mail: ${f.mail.value.trim()}`);
    location.href = 'mailto:info@polsterei-sappik.de?subject=' + encodeURIComponent('Anfrage Polsterei: ' + f.thema.value) + '&body=' + encodeURIComponent(L2.join('\n'));
  });
  addEventListener('load', () => { measure(); render(); ScrollTrigger.refresh(); });
})();
