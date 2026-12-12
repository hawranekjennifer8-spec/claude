const { webkit:chromium, devices } = require('playwright');
(async()=>{const b=await chromium.launch();
for(const port of [8811,8812,8813,8814,8815]) for(const [n,o] of [['d',{viewport:{width:1440,height:900}}],['t',{viewport:{width:820,height:1180}}],['i',devices['iPhone 13']]]){
 const c=await b.newContext(o);const p=await c.newPage();await p.goto('http://localhost:'+port+'/',{waitUntil:'networkidle'});const H=await p.evaluate(()=>document.documentElement.scrollHeight);for(let y=0;y<H;y+=500){await p.evaluate(y=>window.__lenis?__lenis.scrollTo(y,{immediate:true}):scrollTo(0,y),y);await p.waitForTimeout(70);}await p.waitForFunction(()=>[...document.images].filter(i=>i.offsetParent).every(i=>i.complete),null,{timeout:15000}).catch(()=>{});await p.waitForTimeout(600);
 const r=await p.evaluate(()=>{const out=[];for(const el of [...document.querySelectorAll('main *')].filter(e=>e.querySelector('img'))){const cs=getComputedStyle(el);const cc=cs.columnCount,cw=cs.columnWidth;if((cc==='auto'||cc==='1')&&cw==='auto')continue;
   const kids=[...el.children].filter(k=>k.offsetParent!==null&&!k.hidden);if(kids.length<2)continue;
   const lefts=new Set(kids.map(k=>Math.round(k.getBoundingClientRect().left)));
   const w=el.clientWidth,gap=parseFloat(cs.columnGap)||0;let n=cc!=='auto'?+cc:Math.max(1,Math.floor((w+gap)/(parseFloat(cw)+gap)));if(cc!=='auto'&&cw!=='auto')n=Math.min(+cc,Math.max(1,Math.floor((w+gap)/(parseFloat(cw)+gap))));
   const exp=Math.min(n,kids.length);if(lefts.size<exp)out.push((el.className||el.tagName)+': '+lefts.size+'/'+exp+' Spalten belegt, '+kids.length+' Bilder');}
  return out});
 if(r.length)console.log(port,n,r);await c.close();}
await b.close();console.log('fertig');})();
