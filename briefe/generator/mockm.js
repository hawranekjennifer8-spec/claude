const { webkit, devices } = require('playwright');const fs=require('fs');
const L=process.argv.slice(2);
(async()=>{const b=await webkit.launch();
for(const s of L){const u=`https://jh-konzept-${s}.vercel.app/`;
  const c=await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:844}});const p=await c.newPage();
  try{await p.goto(u,{waitUntil:'networkidle',timeout:45000});}catch(e){}
  await p.waitForTimeout(s==='lang'?16000:9000);
  await p.screenshot({path:`mk/${s}_m.jpg`,quality:82,type:'jpeg'});await c.close();console.log(s);}
await b.close();})();
