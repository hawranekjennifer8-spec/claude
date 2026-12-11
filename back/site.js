(() => {
  const $ = s => document.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const eur = n => n.toLocaleString('de-DE') + ' €';
  gsap.registerPlugin(ScrollTrigger);

  /* Lenis, Menü, Header */
  let lenis = null;
  if (!rm && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const mb = $('.menu-btn'), mn = $('.mnav');
  const closeMenu = () => { if (mn.hidden) return; mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('menu-open'); lenis && lenis.start(); };
  mb.addEventListener('click', () => { if (mn.hidden) { mn.hidden = false; mb.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('menu-open'); lenis && lenis.stop(); } else closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'), t = h.length > 1 && $(h); if (!t) return; e.preventDefault(); closeMenu();
    lenis ? lenis.scrollTo(t, { offset: -10 }) : t.scrollIntoView({ behavior: 'smooth' }); }));
  const hdr = $('.hdr'), bar = $('.progress i'); let last = 0;
  const onScroll = () => { const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('solid', y > 40); hdr.classList.toggle('up', y > 700 && y > last + 2 && !document.documentElement.classList.contains('menu-open'));
    bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`; last = y; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const cur = $('.cursor');
  if (cur && matchMedia('(hover:hover)').matches && !rm) {
    const qx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,figure[data-lb],.opts label,.stair')));
  }

  /* Referenzen */
  const REFS = [['tragwerk-gruen', 'Tragwerktreppe mit Holzstufen', 634, 793], ['stahlwangentreppe-wohnraum', 'Stahlwangentreppe im Wohnraum', 768, 768], ['spindel-stahl-wendel', 'Spindeltreppe in Stahl mit Holzstufen', 909, 1224],
    ['mittelholmtreppe', 'Mittelholmtreppe als Raumspartreppe', 576, 768], ['tragwerk-flur', 'Tragwerktreppe im Flur', 629, 839], ['wandwangen-bolzentreppe', 'Wandwangen-Bolzentreppe', 576, 768],
    ['stahlwangen-hell', 'Stahlwangentreppe mit Holzstufen', 633, 844], ['spindel-pflanzen', 'Spindeltreppe im Wohnraum', 697, 1004], ['raumspar-trapez', 'Abgetreppte Stahlwangentreppe mit Trapezstufen', 573, 768],
    ['aussen-spindel', 'Außen-Spindeltreppe mit Riffelblechstufen', 480, 640]];
  $('#refs').innerHTML = REFS.map(r => `<figure class="r" data-lb tabindex="0"><img src="img/${r[0]}.webp" alt="${r[1]}" width="${r[2]}" height="${r[3]}" loading="lazy"><figcaption>${r[1]}</figcaption></figure>`).join('');
  const figs = $$('[data-lb]');
  const lbList = figs.map(f => { const im = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: im.getAttribute('src'), alt: im.alt, cap: c ? c.textContent.trim() : im.alt }; });
  figs.forEach((f, i) => { f.addEventListener('click', () => window.LB && LB.open(lbList, i)); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } }); });

  /* Treppentypen */
  const tb = $$('.ty-list button'), ti = $$('.ty-imgs img');
  tb.forEach((b, i) => b.addEventListener('click', () => { tb.forEach((x, j) => { x.classList.toggle('on', i === j); x.setAttribute('aria-selected', i === j); }); ti.forEach((x, j) => x.classList.toggle('on', i === j)); }));

  /* Preise laut Preisübersicht Holztreppen 2026, Stand 08/2026 (14 Steigungen inkl. Steiggeländer) */
  const FORMS = { g: 'geradläufig', q: '¼-gewendelt', h: '½-gewendelt' };
  const ART = {
    hwb: { n: 'Holzwangentreppe Buche', p: { g: 4458, q: 4675, h: 4991 }, x: [['setz', 'Geschlossen, mit 14 Setzstufen', 1050], ['oel', 'Farbig geölt (Standardfarbton)', 469, 'farbe'], ['beiz', 'Farbig gebeizt (Standardfarbton)', 718, 'farbe']] },
    hwe: { n: 'Holzwangentreppe Eiche rustikal', p: { g: 4925, q: 5425, h: 5558 }, x: [['lam', 'Eiche A/B, durchgehende Lamellen', { g: 2116, q: 2948, h: 3365 }], ['setz', 'Geschlossen, mit 14 Setzstufen', 1133]] },
    hww: { n: 'Holzwangentreppe Weiß / Eiche rustikal', p: { g: 5225, q: 5541, h: 5974 }, x: [['kap', 'Abdeckkappen weiß lackiert', 249]] },
    bol: { n: 'Wangenfreie Bolzentreppe Buche', p: { g: 4775, q: 5674, h: 5991 }, x: [['dist', 'Distanzbolzen aus Edelstahl', 295], ['ros', 'Wandrosetten aus Edelstahl', 184]] },
    wwb: { n: 'Wandwangen-Bolzentreppe Buche', p: { g: 5008, q: 6208, h: 6574 }, x: [['dist', 'Distanzbolzen aus Edelstahl', 295]] },
    fal: { n: 'Faltwerktreppe Buche', p: { g: 9299, q: 9205, h: 8695 }, ohne: { g: 8466, q: 8289, h: 7679 }, x: [['ohne', 'Ohne Geländer', 0]] },
    roh: { n: 'Rohbautreppe Buche', p: { g: 4367, q: 4367, h: 4367 }, x: [['pod1', '1 Zwischenpodest bis 1,0 m²', 774, 'pod'], ['pod2', '2 Zwischenpodeste oder 180°-Podest bis 2,0 m²', 1548, 'pod']] }
  };
  const st = { art: 'hwb', form: 'g', ext: new Set() };
  const radio = (name, v, lbl, on) => `<label><input type="radio" name="${name}" value="${v}"${on ? ' checked' : ''}><span>${lbl}</span></label>`;
  $('#o-art').innerHTML = Object.entries(ART).map(([k, a]) => radio('art', k, a.n, k === st.art)).join('');
  $('#o-form').innerHTML = Object.entries(FORMS).map(([k, f]) => radio('form', k, f, k === st.form)).join('');
  const extPrice = (x, f) => typeof x[2] === 'object' ? x[2][f] : x[2];
  function renderExt() { const a = ART[st.art];
    $('#o-ext').innerHTML = a.x.map(x => `<label><input type="checkbox" name="ext" value="${x[0]}"${st.ext.has(x[0]) ? ' checked' : ''}><span>${x[1]}${x[0] === 'ohne' ? '' : `<small>+ ${eur(extPrice(x, st.form))}</small>`}</span></label>`).join('');
    $('#o-none').hidden = a.x.length > 0; }
  function total() { const a = ART[st.art], f = st.form, lines = [];
    let base = st.ext.has('ohne') ? a.ohne[f] : a.p[f]; lines.push([`${st.art === 'roh' ? 'Bis 16 Steigungen' : '14 Steigungen'}, ${FORMS[f]}${st.ext.has('ohne') ? ', ohne Geländer' : st.art === 'roh' ? ', ohne Geländer' : ', inkl. Steiggeländer'}`, base]);
    let sum = base;
    a.x.forEach(x => { if (x[0] === 'ohne' || !st.ext.has(x[0])) return; const pr = extPrice(x, f); sum += pr; lines.push([x[1], pr]);
      if (st.art === 'hwe' && x[0] === 'setz' && st.ext.has('lam')) { sum += 467; lines.push(['Setzstufen in Eiche A/B, durchgehende Lamellen', 467]); } });
    return { sum, lines, name: a.n }; }
  function update() { const t = total();
    $('#s-t').textContent = t.name; $('#s-l').innerHTML = t.lines.map(l => `<li><span>${l[0]}</span><span>${eur(l[1])}</span></li>`).join(''); $('#s-p').textContent = eur(t.sum);
    $('#rq [name=wahl]').value = `${t.name}, ${FORMS[st.form]} – ${eur(t.sum)}`; }
  $('#cfg').addEventListener('change', e => { const el = e.target;
    if (el.name === 'art') { st.art = el.value; st.ext.clear(); renderExt(); }
    else if (el.name === 'form') { st.form = el.value; renderExt(); }
    else if (el.name === 'ext') { const x = ART[st.art].x.find(y => y[0] === el.value);
      if (el.checked) { if (x[3]) ART[st.art].x.forEach(y => { if (y[3] === x[3] && y[0] !== x[0]) st.ext.delete(y[0]); }); st.ext.add(el.value); } else st.ext.delete(el.value); renderExt(); }
    update(); });
  renderExt(); update();

  /* Anfrage */
  const rq = $('#rq'), err = $('.f-err', rq);
  rq.addEventListener('submit', e => { e.preventDefault(); const d = new FormData(rq);
    if (!(d.get('name') && d.get('tel') && d.get('ort') && d.get('ds'))) { err.textContent = 'Bitte Name, Telefon, PLZ/Ort und den Datenschutzhinweis ausfüllen.'; err.hidden = false; return; }
    err.hidden = true; const t = total();
    const body = `Anfrage für ein kostenloses Angebot\n\nTreppe: ${t.name}\nLaufform: ${FORMS[st.form]}\n${t.lines.map(l => '- ' + l[0] + ': ' + eur(l[1])).join('\n')}\nRichtpreis laut Preisübersicht 2026: ${eur(t.sum)}\n\nGeländer: ${d.get('gel')}\nGeschosshöhe / Stufen: ${d.get('hoehe') || '–'}\nNachricht: ${d.get('msg') || '–'}\n\nName: ${d.get('name')}\nTelefon: ${d.get('tel')}\nE-Mail: ${d.get('mail') || '–'}\nPLZ/Ort: ${d.get('ort')}\n\nDatenschutzerklärung zur Kenntnis genommen.`;
    location.href = `mailto:info@treppen-back.de?subject=${encodeURIComponent('Treppenanfrage: ' + t.name)}&body=${encodeURIComponent(body)}`; });

  /* Hero: 3D-Treppe, Stufe für Stufe */
  const HP = { buche: { g: 4458, q: 4675, h: 4991 }, eiche: { g: 4925, q: 5425, h: 5558 }, weiss: { g: 5225, q: 5541, h: 5974 } };
  const HN = { buche: 'Holzwangentreppe Buche', eiche: 'Holzwangentreppe Eiche rustikal', weiss: 'Holzwangentreppe Weiß / Eiche rustikal' };
  let hf = 'g', hw = 'buche', stair = null; const cnt = $('.st-count b'), rp = $('.replay'), pv = $('.p-val'), pl = $('.p-lbl');
  const setPrice = () => { const o = { v: parseInt(pv.textContent.replace(/\D/g, '')) || 0 };
    gsap.to(o, { v: HP[hw][hf], duration: .8, ease: 'power3.out', onUpdate: () => pv.textContent = eur(Math.round(o.v)) });
    pl.textContent = `${HN[hw]}, ${FORMS[hf]}, 14 Steigungen inkl. Steiggeländer`; };
  try { stair = Stair.create($('.stair')); stair.set(hf, hw); } catch (e) { $('.hero-3d').hidden = true; }
  const build = () => { if (!stair) return; rp.classList.remove('on'); const t = stair.play(k => cnt.textContent = String(k).padStart(2, '0')); t.eventCallback('onComplete', () => rp.classList.add('on')); };
  $$('.pick button').forEach(b => b.addEventListener('click', () => { const g = b.parentElement; $$('button', g).forEach(x => x.classList.toggle('on', x === b));
    if (b.dataset.f) { hf = b.dataset.f; stair && stair.set(hf); build(); } else { hw = b.dataset.w; stair && stair.set(null, hw); stair && stair.finish(); cnt.textContent = '14'; }
    setPrice(); }));
  rp.addEventListener('click', build);
  setPrice();

  const heroIn = () => {
    gsap.from('.h1 .ln > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .1, delay: .1 });
    gsap.from('.hero-txt .eyebrow, .lead, .pick, .price', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .07, delay: .35 });
    gsap.from('.hero-3d', { opacity: 0, scale: .96, duration: 1.2, ease: 'expo.out', delay: .2 });
    gsap.delayedCall(.5, build);
  };
  const intro = $('#intro');
  if (rm) { intro && intro.remove(); stair && (stair.play(), stair.finish()); cnt.textContent = '14'; }
  else if (document.documentElement.classList.contains('no-intro')) { intro && intro.remove(); heroIn(); }
  else {
    lenis && lenis.stop();
    gsap.timeline({ onComplete: () => { intro.remove(); lenis && lenis.start(); } })
      .from('#intro .wm', { y: 24, opacity: 0, duration: 1, ease: 'expo.out' })
      .from('#intro .intro-sub', { opacity: 0, duration: .8 }, .4)
      .to('#intro', { opacity: 0, duration: .5 }, 1.45)
      .add(heroIn, 1.3);
  }
  if (rm) return;

  /* Überschriften */
  const split = el => { const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; } const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); }; walk(el); };
  $$('.h2').forEach(h => { split(h); gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: h, start: 'top 88%' } }); });
  const y = gsap.utils.toArray('.warn, .facts li, .ty-list button, .cfg fieldset, .sum, .rq, .r, .kt-list > div, .hours');
  gsap.set(y, { y: 30, opacity: 0 });
  ScrollTrigger.batch(y, { start: 'top 94%', onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .06, clearProps: 'transform,opacity' }) });
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
