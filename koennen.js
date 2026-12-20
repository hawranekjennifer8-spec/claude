/* Können – sechs kleine Live-Vorführungen. Nicht behaupten, vorführen. */
(() => {
const box = document.getElementById('leistungen'); if (!box) return;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = (s,r=box)=>r.querySelector(s), $$ = (s,r=box)=>[...r.querySelectorAll(s)];
/* Firmenname des Besuchers überall einsetzen */
const inp = document.getElementById('lvName'); const who = () => inp.value.trim() || 'Deine Firma';
const names = () => { $$('[data-who]').forEach(e=>e.textContent = who()); const d = who().toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); $$('[data-dom]').forEach(e=>e.textContent=(d||'deine-firma')+'.de'); };
inp.addEventListener('input',names); names();
const once = (el,fn) => { const o = new IntersectionObserver(es=>{ if (es[0].isIntersecting){ o.disconnect(); fn(); } },{threshold:.55}); o.observe(el); };

/* 1 Website: ein Layout, jedes Gerät */
{ const r = $('#kWeb'), f = $('.k-frame'), lab = $('.k-dev'); const lo = innerWidth < 600 ? 62 : 32; r.min = lo; const set = v => { const q = (v-lo)/(100-lo), d = q > .62 ? 2 : q > .28 ? 1 : 0; f.style.width = v+'%'; f.dataset.d = d; lab.textContent = ['Handy','Tablet','Computer'][d]; r.setAttribute('aria-valuetext',lab.textContent); };
  let an = 0; r.addEventListener('input',()=>{ cancelAnimationFrame(an); set(+r.value); }); set(100);
  if (!reduce) once(f,()=>{ const t0 = performance.now(); const go = n => { const t = Math.min(1,(n-t0)/4200), v = 100-(100-lo)*Math.pow(Math.sin(Math.PI*t),2); r.value = v; set(v); if (t<1) an = requestAnimationFrame(go); }; an = requestAnimationFrame(go); }); }

/* 2 Shop: Produkt fliegt in den Warenkorb */
{ const b = $('#kBuy'), im = $('.k-prod img'), c = $('.k-cart'), n = $('.k-cart b'); let k = 0, t = 0;
  $$('.k-size button').forEach(x=>x.addEventListener('click',()=>$$('.k-size button').forEach(y=>y.setAttribute('aria-pressed',y===x))));
  b.addEventListener('click',()=>{ const add = () => { n.textContent = ++k; c.setAttribute('aria-label',`Warenkorb, ${k} Artikel`); b.textContent = 'Liegt im Warenkorb'; clearTimeout(t); t = setTimeout(()=>b.textContent='In den Warenkorb',1800); if (!reduce) c.animate([{transform:'scale(1)'},{transform:'scale(1.28)'},{transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'}); };
    if (reduce) return add(); const a = im.getBoundingClientRect(), z = c.getBoundingClientRect(), g = im.cloneNode(); g.alt=''; g.className='k-fly'; Object.assign(g.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px'}); document.body.append(g);
    const dx = z.left+z.width/2-a.left-a.width/2, dy = z.top+z.height/2-a.top-a.height/2;
    g.animate([{transform:'none',borderRadius:'14px',opacity:1},{transform:`translate(${dx*.45}px,${dy*.5-70}px) scale(.42)`,borderRadius:'60px',opacity:1,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(.05)`,borderRadius:'200px',opacity:.5}],{duration:820,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish = () => { g.remove(); add(); }; }); }

/* 3 App: selbst stempeln */
{ const d = $('.k-dots'), b = $('#kStamp'), s = $('.k-state'); let k = 0; d.innerHTML = '<i></i>'.repeat(8); const dots = [...d.children];
  const show = () => { dots.forEach((x,i)=>x.classList.toggle('on',i<k)); $('.k-pass').classList.toggle('full',k===8); s.textContent = k===8 ? 'Karte voll. Belohnung frei.' : k ? `${k} von 8 Stempeln` : 'Noch kein Stempel'; b.textContent = k===8 ? 'Neue Karte' : 'Stempel geben'; };
  b.addEventListener('click',()=>{ k = k===8 ? 0 : k+1; show(); if (k && !reduce) dots[k-1].animate([{transform:'scale(1.9) rotate(-18deg)',opacity:0},{transform:'scale(.9) rotate(4deg)',opacity:1,offset:.6},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.3,0,.2,1)'}); if (navigator.vibrate && k) navigator.vibrate(12); }); show(); }

/* 4 Animation: greifen, werfen, zurückfedern (Feder mit echter Geschwindigkeit) */
{ const a = $('.k-play'), o = $('.k-orb'), l = $('.k-line path'), v = $('.k-speed'); let x=0,y=0,vx=0,vy=0,drag=false,raf=0,last=0,h=[],gx=0,gy=0;
  const draw = () => { const w=a.clientWidth/2, q=a.clientHeight/2, sp=Math.hypot(vx,vy); o.style.transform=`translate(${x}px,${y}px) rotate(${x*.12}deg) scale(${1+Math.min(.16,sp/9000)})`; l.setAttribute('d',`M${w} 0 Q${w+x*.18} ${q*.55+y*.5} ${w+x} ${q+y-o.offsetHeight/2+2}`); };
  const step = n => { const dt = Math.min(.032,(n-last)/1000); last=n; if (!drag){ for(let i=0;i<4;i++){ const d=dt/4; vx+=(-95*x-5.6*vx)*d; vy+=(-95*y-5.6*vy)*d; x+=vx*d; y+=vy*d; } } draw(); if (drag || Math.abs(x)+Math.abs(y)+Math.abs(vx)+Math.abs(vy) > .6) raf=requestAnimationFrame(step); else { raf=0; x=y=vx=vy=0; draw(); } };
  const run = () => { if (!raf){ last=performance.now(); raf=requestAnimationFrame(step); } };
  o.addEventListener('pointerdown',e=>{ drag=true; o.setPointerCapture(e.pointerId); gx=e.clientX-x; gy=e.clientY-y; h=[[e.clientX,e.clientY,e.timeStamp]]; o.classList.add('hold'); vx=vy=0; run(); });
  o.addEventListener('pointermove',e=>{ if(!drag) return; const mx=a.clientWidth/2-30,my=a.clientHeight/2-30; const rb=(p,m)=>Math.abs(p)<m?p:Math.sign(p)*(m+(Math.abs(p)-m)*.25); x=rb(e.clientX-gx,mx); y=rb(e.clientY-gy,my); h.push([e.clientX,e.clientY,e.timeStamp]); if(h.length>6) h.shift(); });
  const up = e => { if(!drag) return; drag=false; o.classList.remove('hold'); const p=h[0],q=h[h.length-1],t=Math.max(16,q[2]-p[2])/1000; if (e.timeStamp-q[2]<90){ vx=(q[0]-p[0])/t; vy=(q[1]-p[1])/t; } if (reduce){ x=y=vx=vy=0; } v.textContent='Losgelassen mit '+Math.round(Math.hypot(vx,vy)).toLocaleString('de-DE')+' Pixeln pro Sekunde'; run(); };
  o.addEventListener('pointerup',up); o.addEventListener('pointercancel',up);
  o.addEventListener('keydown',e=>{ if (e.key==='Enter'||e.key===' '){ e.preventDefault(); if (!reduce){ vx=1500; vy=-900; run(); } } });
  addEventListener('resize',draw); draw(); if (!reduce) once(a,()=>{ vx=1300; vy=-500; run(); }); }

/* 5 SEO: vorher und nachher */
{ const r = $('.k-serp'); const set = on => { r.classList.toggle('good',on); $$('.k-sw button').forEach((b,i)=>b.setAttribute('aria-pressed',!!i===on)); $('.k-bad',r).hidden = on; $('.k-good',r).hidden = !on; };
  $$('.k-sw button').forEach((b,i)=>b.addEventListener('click',()=>set(!!i))); set(false); once(r,()=>setTimeout(()=>set(true),1400)); }

/* 6 Conversion: drei Antworten, die im echten Formular landen */
{ const q = $('.k-quiz'), bar = $('.k-bar i'), steps = $$('.k-step',q), ans = []; let s = 0;
  const go = n => { s=n; steps.forEach((e,i)=>{ e.hidden = i!==n; }); bar.style.transform=`scaleX(${(n+1)/steps.length})`; if (!reduce) steps[n].animate([{opacity:0,transform:'translateX(26px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'}); $('.k-back').hidden = n===0; };
  steps.forEach((e,i)=>e.querySelectorAll('button[data-v]').forEach(b=>b.addEventListener('click',()=>{ ans[i]=b.dataset.v; go(i+1); const t=steps[i+1].querySelector('button,a'); t && t.focus({preventScroll:true}); if (i===1) $('.k-sum').textContent = `${ans[0]}, Start: ${ans[1]}`; })));
  $('.k-back').addEventListener('click',()=>go(s-1));
  $('#kSend').addEventListener('click',()=>{ const f=document.querySelector('.ct-form'), m=f.elements.nachricht, o=[...f.elements.thema.options].find(o=>o.text===ans[0]); if (o) f.elements.thema.value=o.value; if (inp.value.trim() && !f.elements.unternehmen.value) f.elements.unternehmen.value=inp.value.trim(); if (!m.value.trim() || m.dataset.auto){ m.value=`Ich interessiere mich für: ${ans[0]}. Gewünschter Start: ${ans[1]}.`; m.dataset.auto=1; } });
  go(0); }
})();
