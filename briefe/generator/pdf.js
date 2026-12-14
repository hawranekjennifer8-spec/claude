const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.cwd()+'/out/briefe.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const ov=await p.evaluate(()=>[...document.querySelectorAll('.page')].map((pg,i)=>{const r=pg.getBoundingClientRect();const l=pg.querySelector('.legal').getBoundingClientRect();return [i,Math.round(r.bottom-l.bottom)]}).filter(x=>x[1]<12));
console.log('knapp/überlauf (px Rest <12):',JSON.stringify(ov));
await p.pdf({path:process.argv[2]||'out/briefe.pdf',format:'A4',printBackground:true,preferCSSPageSize:true});await b.close();})();
