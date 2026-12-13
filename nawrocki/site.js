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

  // Hero: Fischgrät. Das nächste Projekt wird Stab für Stab im Fischgrätverband verlegt – jeder Stab gleitet entlang seiner Längsachse an seinen Platz.
  const items = $$('.hero-data li').map(li => ({ src: li.dataset.src, w: +li.dataset.w, h: +li.dataset.h, t: li.dataset.t, b: li.dataset.b, alt: li.dataset.alt })), N = items.length;
  items.forEach(it => { it.img = new Image(); it.img.src = it.src; });
  const hb = $('.hb'), base = $('.hb .base'), cv = $('.hb-c'), ctx = cv.getContext('2d');
  let W = 0, H = 0, DPR = 1, boards = [], baseK = -1;
  const fit = it => { const r = it.w / it.h; let fw, fh; if (W / H > r) { fh = H; fw = H * r; } else { fw = W; fh = W / r; } return [(W - fw) / 2, (H - fh) / 2, fw, fh]; };
  const measure = () => {
    W = hb.clientWidth; H = hb.clientHeight; DPR = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    const u = Math.max(22, W / 15), c = Math.SQRT1_2, cx = W / 2, cy = H / 2, S = (x, y) => [cx + (x - y) * c * u, cy + (x + y) * c * u];
    boards = []; const R = Math.ceil(Math.hypot(W, H) / u) + 4;
    for (let d = -R; d <= R; d++) for (let k = -2 * R; k <= 2 * R; k++) {
      const ox = k + 2 * d, oy = k - 2 * d;
      [[ox, oy, 2, 1, 0], [ox, oy + 1, 1, 2, 1]].forEach(([x, y, w, h, v]) => {
        const P = [S(x, y), S(x + w, y), S(x + w, y + h), S(x, y + h)], xs = P.map(p => p[0]), ys = P.map(p => p[1]);
        if (Math.max(...xs) < 0 || Math.min(...xs) > W || Math.max(...ys) < 0 || Math.min(...ys) > H) return;
        const mx = xs.reduce((a, b) => a + b) / 4, my = ys.reduce((a, b) => a + b) / 4;
        const ax = v ? -c : c, ay = c, len = 2 * u;
        const key = (1 - my / H) * .78 + (mx / W) * .08 + ((k * 7 + d * 13) % 5 + 5) % 5 * .006;
        boards.push({ P, ax, ay, len, key });
      });
    }
    boards.sort((a, b) => a.key - b.key);
  };
  const path = (P, dx = 0, dy = 0) => { ctx.moveTo(P[0][0] + dx, P[0][1] + dy); for (let i = 1; i < 4; i++) ctx.lineTo(P[i][0] + dx, P[i][1] + dy); ctx.closePath(); };
  const drawImg = (it, dx = 0, dy = 0) => { if (!it.img.complete) return; const [x, y, w, h] = fit(it); ctx.drawImage(it.img, x + dx, y + dy, w, h); };
  const paint = (k, t) => {
    const cur = items[k], nx = items[k + 1];
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#2A1E15'; ctx.fillRect(0, 0, W, H); drawImg(cur);
    const placed = [], moving = [];
    boards.forEach(b => { const f = sm((t - b.key * .7) / .3); if (f >= 1) placed.push(b); else if (f > 0) moving.push([b, f]); });
    if (placed.length) {
      ctx.save(); ctx.beginPath(); placed.forEach(b => path(b.P)); ctx.clip(); ctx.fillStyle = '#2A1E15'; ctx.fillRect(0, 0, W, H); drawImg(nx); ctx.restore();
      const ja = (1 - sm((t - .78) / .22)) * .32;
      if (ja > .01) { ctx.beginPath(); placed.forEach(b => path(b.P)); ctx.lineWidth = 1; ctx.strokeStyle = `rgba(30,18,10,${ja})`; ctx.stroke(); }
    }
    moving.forEach(([b, f]) => {
      const o = (1 - f) * b.len * 1.6, dx = -b.ax * o, dy = -b.ay * o - (1 - f) * 6;
      ctx.save(); ctx.globalAlpha = Math.min(1, f * 2.5);
      ctx.beginPath(); path(b.P, dx, dy); ctx.shadowColor = 'rgba(20,10,4,.45)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; ctx.fillStyle = '#2A1E15'; ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.clip(); drawImg(nx, dx, dy);
      ctx.lineWidth = 1.2; ctx.strokeStyle = `rgba(255,236,205,${(.55 * (1 - f)).toFixed(3)})`; ctx.stroke(); ctx.restore();
    });
  };
  let p = 0, target = 0, raf = 0, ST = null, cur = 0, capK = -1;
  const prevB = $('.cv-prev'), nextB = $('.cv-next'), cnt = $('.cv-count'), hint = $('.hint'), pad = n => String(n).padStart(2, '0'), capT = $('.fc-t'), capB = $('.fc-b');
  if (matchMedia('(pointer: coarse)').matches) { document.documentElement.classList.add('touch'); $('.hint-t').innerHTML = 'Wischen oder scrollen –<br>Stab für Stab zum nächsten Boden'; }
  const render = () => {
    const pos = p * (N - 1), k = Math.min(N - 2, Math.floor(pos)), t = pos - k, moving = t > .0005 && t < .999;
    const bk = moving ? k : Math.round(pos);
    if (bk !== baseK) { base.src = items[bk].src; baseK = bk; }
    if (moving) { paint(k, t); cv.style.visibility = 'visible'; } else cv.style.visibility = 'hidden';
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
    gsap.fromTo('.hb', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'expo.inOut', delay: .05, clearProps: 'clipPath' });
    // Überschriften Wort für Wort
    $$('.h2.sw').forEach(h => { const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(t)); return; } const s = document.createElement('span'); s.className = 'w'; s.innerHTML = '<i>' + t + '</i>'; f.appendChild(s); }); c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'SPAN') walk(c); }); walk(h);
      gsap.from($$('.w>i', h), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: h, start: 'top 86%' } }); });
    // Sanieren: Satz färbt sich beim Lesen ein
    const big = $('.big'); const words = big.textContent.trim().split(/\s+/); big.innerHTML = words.map((w, i) => `<span class="fw${i >= words.length - 3 ? ' em' : ''}">${w}</span>`).join(' ');
    const fws = $$('.fw', big);
    ScrollTrigger.create({ trigger: big, start: 'top 80%', end: 'bottom 45%', scrub: true, onUpdate: st => { const n = Math.round(st.progress * fws.length); fws.forEach((w, i) => w.classList.toggle('on', i < n)); } });
    gsap.from('.san2 p', { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.san2', start: 'top 85%' } });
    // Leistungen: Karten legen sich übereinander, die untere tritt zurück
    const cards = $$('.card');
    cards.forEach((c, i) => { if (i === cards.length - 1) return; gsap.to(c, { scale: .93, '--dim': .5, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: () => 'top ' + (parseFloat(getComputedStyle(c).top) + 10), scrub: true } }); });
    $$('.card').forEach(c => gsap.from($$('.c-no, h3, p', c), { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: c, start: 'top 75%' } }));
    gsap.from('.team > div, .form', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '#kontakt', start: 'top 70%' } });
    // Buttons folgen sanft dem Mauszeiger
    if (matchMedia('(hover: hover)').matches) $$('.btn').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .5, ease: 'power3.out' }); }); b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' })); });
  }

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
  const sg = $$('[data-g="c"]'); sg.forEach((b, i) => b.addEventListener('click', () => LB.open(sg.map(x => ({ src: $('img', x).src, alt: $('img', x).alt, cap: $('h3', x.parentNode).textContent })), i)));

  // Anfrage → E-Mail-Programm
  const f = $('#form'), err = $('.err', f);
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.name.value.trim()) { err.textContent = 'Bitte geben Sie Ihren Namen an.'; f.name.focus(); return; }
    if (!f.tel.value.trim() && !f.mail.value.trim()) { err.textContent = 'Bitte eine Telefonnummer oder E-Mail-Adresse angeben, damit wir antworten können.'; f.tel.focus(); return; }
    err.textContent = '';
    const L2 = [`Thema: ${f.thema.value}`, `Fläche: ${f.flaeche.value}`]; if (f.ort.value.trim()) L2.push(`Ort/PLZ: ${f.ort.value.trim()}`);
    if (f.msg.value.trim()) L2.push('', f.msg.value.trim());
    L2.push('', `Name: ${f.name.value.trim()}`); if (f.tel.value.trim()) L2.push(`Telefon: ${f.tel.value.trim()}`); if (f.mail.value.trim()) L2.push(`E-Mail: ${f.mail.value.trim()}`);
    location.href = 'mailto:info@parkett-nawrocki.de?subject=' + encodeURIComponent('Anfrage: ' + f.thema.value) + '&body=' + encodeURIComponent(L2.join('\n'));
  });
  addEventListener('load', () => { measure(); render(); ScrollTrigger.refresh(); });
})();
