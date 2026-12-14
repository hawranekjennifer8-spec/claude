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

  // Hero: Jahresringe. Die nächste Arbeit wächst Ring für Ring aus dem Kern heraus wie das Holz eines Baumes – im Ruhezustand liegt nur das Foto da.
  const items = $$('.hero-data li').map(li => ({ src: li.dataset.src, w: +li.dataset.w, h: +li.dataset.h, t: li.dataset.t, b: li.dataset.b, alt: li.dataset.alt })), N = items.length;
  items.forEach(it => { it.img = new Image(); it.img.src = it.src; });
  const hb = $('.tf'), base = $('.tf .base'), cv = $('.tf-c'), ctx = cv.getContext('2d');
  let W = 0, H = 0, DPR = 1, baseK = -1, PX = 0, PY = 0, RMAX = 0;
  const fit = it => { const r = it.w / it.h; let fw, fh; if (W / H > r) { fh = H; fw = H * r; } else { fw = W; fh = W / r; } return [(W - fw) / 2, (H - fh) / 2, fw, fh]; };
  const measure = () => { W = hb.clientWidth; H = hb.clientHeight; DPR = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    PX = W * .42; PY = H * .58; RMAX = Math.hypot(Math.max(PX, W - PX), Math.max(PY, H - PY)) * 1.12; };
  const drawImg = it => { if (!it.img.complete) return; const [x, y, w, h] = fit(it); ctx.drawImage(it.img, x, y, w, h); };
  // Ring als leicht unregelmäßige, geschlossene Kurve – wie echte Jahresringe
  const ring = (r, s) => { ctx.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, q = r * (1 + .045 * Math.sin(3 * a + s) + .025 * Math.sin(7 * a + s * 1.7) + .012 * Math.sin(13 * a + s * .6)) ; const x = PX + Math.cos(a) * q * 1.08, y = PY + Math.sin(a) * q * .94; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); };
  const paint = (k, t) => {
    const cur = items[k], nx = items[k + 1], e = 1 - Math.pow(1 - t, 2.2), R = e * RMAX, A = 1 - sm((t - .66) / .3);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = '#160E09'; ctx.fillRect(0, 0, W, H); drawImg(cur);
    if (R < 1) return;
    // Schatten vor der wachsenden Kante
    ctx.save(); ring(R * 1.04, 1.3); ctx.fillStyle = `rgba(20,10,4,${(.35 * A).toFixed(3)})`; ctx.fill(); ctx.restore();
    ctx.save(); ring(R, 1.3); ctx.clip(); ctx.fillStyle = '#160E09'; ctx.fillRect(0, 0, W, H); drawImg(nx);
    if (A > .01) {
      // Jahresringe: Spätholz-Linien im Inneren, dicht am Kern weiter, außen enger
      const n = 26; ctx.lineWidth = 1;
      for (let i = 1; i <= n; i++) { const f = Math.pow(i / n, .85), r = R * f; if (r < 3) continue;
        ring(r, 1.3 + i * .07); ctx.strokeStyle = `rgba(${i % 4 ? '60,32,14' : '40,20,8'},${(A * (i % 4 ? .2 : .36)).toFixed(3)})`; ctx.lineWidth = i % 4 ? .8 : 1.6; ctx.stroke(); }
      // warmer Holzton, der zur Kante hin ausläuft
      const g = ctx.createRadialGradient(PX, PY, 0, PX, PY, R); g.addColorStop(0, `rgba(176,112,52,${(.18 * A).toFixed(3)})`); g.addColorStop(.85, `rgba(120,70,30,${(.08 * A).toFixed(3)})`); g.addColorStop(1, `rgba(60,30,10,${(.4 * A).toFixed(3)})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // Kern
      ctx.beginPath(); ctx.arc(PX, PY, 3.5, 0, Math.PI * 2); ctx.fillStyle = `rgba(50,25,10,${(.7 * A).toFixed(3)})`; ctx.fill();
    }
    ctx.restore();
    // helle Rinde an der Wachstumskante
    if (A > .01) { ring(R, 1.3); ctx.lineWidth = 2.2; ctx.strokeStyle = `rgba(232,196,146,${(.75 * A).toFixed(3)})`; ctx.stroke(); }
  };
  let p = 0, target = 0, raf = 0, ST = null, cur = 0, capK = -1;
  const prevB = $('.cv-prev'), nextB = $('.cv-next'), cnt = $('.cv-count'), hint = $('.hint'), pad = n => String(n).padStart(2, '0'), capT = $('.fc-t'), capB = $('.fc-b');
  if (matchMedia('(pointer: coarse)').matches) { document.documentElement.classList.add('touch'); $('.hint-t').innerHTML = 'Wischen für die<br>nächste Arbeit'; }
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
    gsap.from('.ri li', { y: 24, opacity: 0, duration: .9, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: '#ri', start: 'top 85%' } });
    // Aussage: Wort für Wort heller beim Scrollen
    const big = $('#big'); big.innerHTML = big.textContent.split(' ').map(w => `<span class="wd${/1776|Bessungen\.|Maß/.test(w) ? ' hl' : ''}">${w}</span>`).join(' ');
    const wds = $$('.wd', big);
    ScrollTrigger.create({ trigger: big, start: 'top 80%', end: 'bottom 45%', scrub: true, onUpdate: st => { const n = Math.round(st.progress * wds.length); wds.forEach((w, i) => w.classList.toggle('on', i < n)); } });
    gsap.from('.form', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '#kontakt', start: 'top 70%' } });
    // Buttons folgen sanft dem Mauszeiger
    if (matchMedia('(hover: hover)').matches) $$('.btn').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .5, ease: 'power3.out' }); }); b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' })); });
  }

  // Materialien: Laufband, beim Scrollen schneller
  const mt = $('.mat-t'); let mx = 0, mw = 0, vel = 0, lastY = scrollY; const mm = () => mw = mt.scrollWidth / 2; mm(); addEventListener('resize', mm);
  if (!RM) gsap.ticker.add(() => { const y = scrollY, d = Math.abs(y - lastY); lastY = y; vel += (Math.min(40, d) - vel) * .1; mx -= .5 + vel * .3; if (mx <= -mw) mx += mw; mt.style.transform = `translate3d(${mx.toFixed(1)}px,0,0)`; });
  // Referenzen: Bildvorschau folgt der Maus (nur Desktop)
  const pv = $('.ri-prev'), pvi = $('img', pv);
  if (matchMedia('(hover: hover) and (min-width: 901px)').matches) {
    let px = 0, py = 0, tx = 0, ty = 0, on = false;
    $$('#ri li').forEach(li => {
      li.addEventListener('mouseenter', () => { li.classList.add('on'); if (li.dataset.img) { pvi.src = li.dataset.img; pv.classList.add('on'); on = true; } });
      li.addEventListener('mouseleave', () => { li.classList.remove('on'); pv.classList.remove('on'); on = false; });
    });
    addEventListener('mousemove', e => { tx = e.clientX + 220; ty = e.clientY - 20; });
    gsap.ticker.add(() => { px += (tx - px) * .14; py += (ty - py) * .14; pv.style.left = px + 'px'; pv.style.top = py + 'px'; });
    $$('#ri li[data-img]').forEach(li => { const im = new Image(); im.src = li.dataset.img; });
  }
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
    const L2 = [`Vorhaben: ${f.thema.value}`]; if (f.ort.value.trim()) L2.push(`Ort/PLZ: ${f.ort.value.trim()}`);
    if (f.msg.value.trim()) L2.push('', f.msg.value.trim());
    L2.push('', `Name: ${f.name.value.trim()}`); if (f.tel.value.trim()) L2.push(`Telefon: ${f.tel.value.trim()}`); if (f.mail.value.trim()) L2.push(`E-Mail: ${f.mail.value.trim()}`);
    location.href = 'mailto:fa.geyer@online.de?subject=' + encodeURIComponent('Anfrage Schreinerei: ' + f.thema.value) + '&body=' + encodeURIComponent(L2.join('\n'));
  });
  addEventListener('load', () => { measure(); render(); ScrollTrigger.refresh(); });
})();
