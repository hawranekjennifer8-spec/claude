// Mängel live prüfen: Anfragen/Cookies vor Einwilligung, Rechtstexte, Handy
const {chromium}=require('playwright');const fs=require('fs');const S=JSON.parse(fs.readFileSync('sites.json'));const keys=process.argv.slice(2).length?process.argv.slice(2):Object.keys(S);
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let j=0;const out={};
await Promise.all([0,1,2,3].map(async()=>{while(j<keys.length){const k=keys[j++];const o={};try{
const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,locale:'de-DE'});const p=await c.newPage();const H=new Set();
p.on('request',r=>{try{const u=new URL(r.url());if(/google|gstatic|facebook|youtube|cdnjs|jsdelivr|unpkg|bootstrapcdn|fontawesome|typekit|doubleclick|hotjar|cloudflare|wixstatic|jimdo|instagram|elfsight/.test(u.host))H.add(u.host+(/gtag|analytics|gtm|collect/.test(u.pathname)?u.pathname.slice(0,20):''))}catch(e){}});
await p.goto(S[k],{timeout:40000,waitUntil:'load'});await p.waitForTimeout(3500);o.url=p.url();o.ext=[...H];o.cookies=(await c.cookies()).map(x=>x.name+'@'+x.domain).slice(0,10);
o.m=await p.evaluate(()=>({vp:!!document.querySelector('meta[name=viewport]'),sw:document.documentElement.scrollWidth,iw:innerWidth,desc:(document.querySelector('meta[name=description]')||{}).content||'',title:document.title,h1:[...document.querySelectorAll('h1')].map(x=>x.innerText).slice(0,3),gen:(document.querySelector('meta[name=generator]')||{}).content||'',bann:/cookie|einwillig/i.test(document.body.innerText)}));
fs.mkdirSync('raw/'+k,{recursive:true});await p.screenshot({path:'raw/'+k+'/_mob.jpg',type:'jpeg',quality:60});
const l=await p.evaluate(()=>[...new Set([...document.querySelectorAll('a[href]')].filter(a=>/impressum|datenschutz|rechtlich|privacy/i.test(a.href+a.textContent)).map(a=>a.href.split('#')[0]))].slice(0,6));o.links=l;let T='',I='',D='';
for(const u of l){try{await p.goto(u,{timeout:30000});await p.waitForTimeout(700);const t=(await p.evaluate(()=>document.body.innerText)).replace(/\u00ad/g,'');T+=t;if(/impressum/i.test(u))I+=t;if(/datenschutz|privacy/i.test(u))D+=t}catch(e){o.lerr=u}}
fs.writeFileSync('raw/'+k+'/_legal.txt',I+'\n=====DS=====\n'+D);
o.wid=/wird hiermit\s+(ausdrücklich\s+)?widersprochen|widersprechen wir|keine Werbung|unverlangte/i.test(T);const f=(n,r)=>{const m=T.match(r);if(m)o[n]=(T.slice(Math.max(0,m.index-40),m.index+70)).replace(/\s+/g,' ')};
f('tmg',/\bTMG\b|Telemediengesetz/);f('tdg',/\bTDG\b|Teledienstegesetz|MDStV/);f('rstv',/RStV|Rundfunkstaatsvertrag/);f('os',/ec\.europa\.eu\/consumers|Plattform zur Online-Streitbeilegung/);f('ttdsg',/TTDSG/);f('bdsgalt',/§\s?4g|§\s?28 BDSG/);f('shield',/Privacy[- ]Shield/i);f('stand',/Stand:?\s*(der|vom)?\s*[\w. ]{0,15}20(1\d|2[0-3])/);
o.hrb=/HRB|HRA|Handelsregister/.test(I);o.ust=/DE\s?\d{3}\s?\d{3}\s?\d{3}/.test(T);o.hwk=/Handwerkskammer/i.test(I);o.gf=/Geschäftsf|Inhaber|Vertret/i.test(I);o.mail=/@|\(at\)|\[at\]/.test(I);o.li=I.length;o.ld=D.length;o.dsgvo=/DSGVO|Datenschutz-Grundverordnung|DS-GVO/.test(D);o.gfontsInDs=/Google (Web )?Fonts/i.test(D);
await c.close()}catch(e){o.err=String(e).slice(0,120)}
out[k]=o;console.log('\n'+k,JSON.stringify(o))}}));fs.writeFileSync('audit.json',JSON.stringify(out));await b.close()})()
