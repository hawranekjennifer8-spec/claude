const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.cwd()+'/out/briefe.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const r=await p.evaluate(()=>[...document.querySelectorAll('.page')].map(pg=>{const h=e=>Math.round(pg.querySelector(e).getBoundingClientRect().height);const R=pg.getBoundingClientRect(),l=pg.querySelector('.legal').getBoundingClientRect();
 return {u:pg.querySelector('.qu').textContent.replace('jh-konzept-','').replace('.vercel.app',''),rest:Math.round(R.bottom-l.bottom),h1:h('h1'),lob:Math.round(pg.querySelectorAll('.txt')[1].getBoundingClientRect().height),found:h('.found'),qrc:h('.show')}}));
r.filter(x=>x.rest<24).forEach(x=>console.log(JSON.stringify(x)));await b.close();})();
