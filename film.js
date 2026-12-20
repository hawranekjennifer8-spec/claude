/* „Das ist kein Film." – J.H. Digital Atelier. Echte Websites als Film, eigene WebGL-Engine ohne Bibliothek. */
(() => {
const root = document.getElementById('top'), cv = document.getElementById('fmCanvas'); if (!root || !cv) return;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
const V = '?v=1', IDS = ['luminoso','pyro','stamore','magnifio'];
const clamp = (x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ss = (a,b,x)=>{ const t=clamp((x-a)/(b-a)); return t*t*t*(t*(t*6-15)+10); };
const pin = root.querySelector('.fm-pin'), caps = [...root.querySelectorAll('.fm-cap')], dots = [...root.querySelectorAll('.fm-nav button')], bar = root.querySelector('.fm-nav i'), head = root.querySelector('.fm-head'), end = root.querySelector('.fm-end');
let W=1,H=1,port=false,dpr=1,p=0,ps=0,vel=0,on=0,raf=0,last=0,vis=true,awake=0,ready=false;

/* ---------- Filme: erster sofort, weitere erst kurz vorher ---------- */
const clips = {};
function clip(i,m){ const k=IDS[i]+(m?'-m':'-d'); if (clips[k]) return clips[k]; const c = clips[k] = {k,v:null,img:new Image(),t:null,ok:false,live:false};
  c.img.onload=()=>{ c.ok=true; wake(200); }; c.img.src=`film/${k}.webp${V}`;
  if (!reduce){ const v=document.createElement('video'); v.muted=true; v.loop=true; v.playsInline=true; v.setAttribute('muted',''); v.setAttribute('playsinline',''); v.preload='auto'; v.src=`film/${k}.mp4${V}`; v.className='fm-src'; v.setAttribute('aria-hidden','true'); v.tabIndex=-1; pin.append(v); c.v=v; v.addEventListener('playing',()=>c.live=true); }
  return c; }
const run = (c,go)=>{ if (!c||!c.v) return; if (go){ if (c.v.paused) c.v.play().catch(()=>{}); } else if (!c.v.paused) c.v.pause(); };

/* ---------- Shader ---------- */
const gl = cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'}); let ok = !!gl, U={}, prog;
const FS = `precision highp float; varying vec2 v;
uniform sampler2D uRoom,uA,uB,uPA,uPB,uL,uT; uniform vec2 uR,uRoomS,uAnc; uniform vec4 uS; uniform float uScale,uX,uFull,uPort,uOn,uVel,uTime,uCap,uBlack,uAw,uAh;
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 mir(vec2 p){ return 1.-abs(mod(p,2.)-1.); }
vec3 wide(sampler2D t,vec2 q,float ca){ vec2 d=vec2(ca,0.); return vec3(texture2D(t,q+d).r,texture2D(t,q).g,texture2D(t,q-d).b); }
vec2 cov(vec2 p,float ia){ float a=uR.x/uR.y; vec2 s=a>ia?vec2(1.,ia/a):vec2(a/ia,1.); return vec2((p.x-.5)*s.x+.5,p.y*s.y); }
/* Bild einer Seite: Laptop-Ansicht q, Vollbild-Handyansicht p */
vec3 site(sampler2D d,sampler2D m,vec2 q,vec2 p,vec2 off,float ca){ vec2 z=mix(q,vec2(.0525,.105)+q*.895,smoothstep(.3,1.,uFull)); vec3 c=wide(d,clamp(z+off,0.,1.),ca); if(uPort>.5){ vec3 e=wide(m,clamp(vec2(.045,.09)+cov(p,.4615)*.91+off,0.,1.),ca); c=mix(c,e,smoothstep(.45,.95,uFull)); } return c; }
void main(){
  vec2 f=v*uR, sc=vec2((uS.x+uS.z)*.5,(uS.y+uS.w)*.5)*uRoomS; vec2 im=(sc+(f-uAnc*uR)/uScale)/uRoomS; vec2 q=(im-uS.xy)/(uS.zw-uS.xy);
  vec4 tr=texture2D(uT,v); vec2 tv=(tr.gb-.5)*2.; float a=uR.x/uR.y;
  vec3 col;
  bool in_=q.x>=0.&&q.x<=1.&&q.y>=0.&&q.y<=1.;
  if(in_){
    vec2 k=vec2(q.x,q.y); vec2 off=-tv*tr.r*.055*vec2(1.,a)+vec2(0.,sin(q.x*9.+uTime*2.)*uVel*.0035); float ca=.0006+abs(uVel)*.0045+tr.r*length(tv)*.006;
    vec2 pq=mix(q,v,uFull);
    if(uX<=0.) col=site(uA,uPA,q,v,off,ca); else if(uX>=1.) col=site(uB,uPB,q,v,off,ca); else {
      float bend=.13*sin(pq.x*3.1416)*sin(uX*3.1416); float e=1.2-uX*1.4+bend; float d=pq.y-e; /* >0: neue Seite */
      float w=.17*sin(uX*3.1416)+.02; float g=exp(-d*d/(w*w*.22));
      vec2 ref=vec2((pq.x-.5)*-.09,-sign(d)*.075)*g; float c2=ca+g*.0028;
      if(d>0.){ col=site(uB,uPB,q,v,off+ref+vec2(0.,-.16*(1.-uX)),c2); }
      else { col=site(uA,uPA,q,v,off+ref+vec2(0.,.13*uX),c2)*(1.-.5*uX); }
      col+=vec3(1.,.93,.9)*exp(-d*d/(w*w*.0035))*.22*sin(uX*3.1416); col*=1.-.28*exp(-(d+w*.28)*(d+w*.28)/(w*w*.05)); }
    /* Einschalten: helle Linie öffnet sich */
    float o=smoothstep(0.,1.,uOn); float half_=o*.5; float line=abs(q.y-.5); float m=smoothstep(half_+.004,half_-.004,line); float lx=step(abs(q.x-.5),smoothstep(0.,.3,uOn)*.5);
    col=col*m*smoothstep(.1,1.,uOn)+vec3(1.,.95,.92)*(1.-smoothstep(.55,1.,uOn))*m*lx*.85+vec3(.018,.015,.016)*(1.-m);
    vec2 ed=min(q,1.-q)*(uS.zw-uS.xy)*uRoomS*uScale; float n=smoothstep(0.,1.2,min(ed.x,ed.y)); col*=mix(n,1.,uFull);
    col*=mix(.94,1.,uFull);
  } else {
    vec2 ri=vec2(1.-abs(mod(im.x,2.)-1.),clamp(im.y,0.,1.)); vec3 r=texture2D(uRoom,ri).rgb; float lu=dot(r,vec3(.3,.5,.2));
    vec3 av=(texture2D(uL,vec2(.25,.3)).rgb+texture2D(uL,vec2(.75,.3)).rgb+texture2D(uL,vec2(.5,.7)).rgb)/3.; float al=dot(av,vec3(.3,.5,.2));
    vec2 dd=max(max(-q,q-1.),0.)*vec2((uS.z-uS.x)*uRoomS.x/((uS.w-uS.y)*uRoomS.y),1.); float di=length(dd);
    float red=max(r.r-max(r.g,r.b),0.); r*=mix(.35,1.,uOn); r+=vec3(red*.35,0.,0.)*uOn;
    vec3 near=texture2D(uL,clamp(q,0.06,.94)).rgb; vec3 hue=mix(av,near,.55); float sat=.12; hue=mix(hue,normalize(hue+.02)*al*1.7,.5);
    bool key=im.y>uS.w+.018;
    float wall=exp(-di*2.6)*(key?0.:1.); r+=hue*wall*(lu*5.5+.035)*uOn*.8;
    if(key){ vec3 rf=texture2D(uL,vec2(clamp(q.x,.02,.98),clamp(1.-(q.y-1.)*1.5,0.,1.))).rgb; float side=smoothstep(.55,.0,max(-q.x,q.x-1.)); r+=rf*(lu*2.5+.012)*exp(-(q.y-1.)*2.4)*side*uOn*1.25; }
    vec2 vg=v-.5; r*=1.-dot(vg,vg)*1.25; col=r; }
  /* dunkler Verlauf: die Schrift steht immer auf ruhigem Grund */
  float land=step(1.,a); float dl=smoothstep(.74,.40,v.x)*smoothstep(.14,.50,v.y); float db=smoothstep(.62,1.,v.y)*.82; float dp=smoothstep(.40,.60,v.y); float dk=mix(dp,max(dl,db),land); col*=1.-uCap*dk*.985;
  col*=1.-uCap*.82*smoothstep(.19,.02,v.y);
  col*=1.-uBlack; col+=(h21(f+fract(uTime)*91.)-.5)*.045*(1.-.5*uFull); gl_FragColor=vec4(col,1.); }`;
const VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const tex = (src,t)=>{ t=t||gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); if (src.data) gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,src.w,src.h,0,gl.RGBA,gl.UNSIGNED_BYTE,src.data); else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src); [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)); [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR)); return t; };
let BLK;
if (ok){ const sh=(t,s)=>{ const o=gl.createShader(t); gl.shaderSource(o,s); gl.compileShader(o); if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost()) console.error(gl.getShaderInfoLog(o)); return o; };
  prog=gl.createProgram(); gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS)); gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS)); gl.linkProgram(prog); ok=gl.getProgramParameter(prog,gl.LINK_STATUS);
  if (ok){ gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); const a=gl.getAttribLocation(prog,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    'uRoom uA uB uPA uPB uL uT uR uRoomS uAnc uS uScale uX uFull uPort uOn uVel uTime uCap uBlack'.split(' ').forEach(n=>U[n]=gl.getUniformLocation(prog,n)); BLK=tex({data:new Uint8Array([8,6,6,255]),w:1,h:1}); } }
if (!ok) root.classList.add('no-gl');
cv.addEventListener('webglcontextlost',e=>{ e.preventDefault(); ok=false; root.classList.add('no-gl'); plain(); });
const up = c => { if (!c) return BLK; const v=c.v; if (v && c.live && v.readyState>=2 && (!c.n || v.currentTime!==c.n)){ c.n=v.currentTime; c.t=tex(v,c.t); } else if (!c.t && c.ok) c.t=tex(c.img); return c.t||BLK; };

/* Lichtkarte: die laufende Seite, winzig verkleinert */
const lc=document.createElement('canvas'); lc.width=16; lc.height=10; const lx=lc.getContext('2d'); let LT, lN=0;
function light(a,b,x){ lx.globalAlpha=.16; const put=(c,al)=>{ const s=c&&(c.live?c.v:c.ok?c.img:null); if (s){ lx.globalAlpha=al; try{ lx.drawImage(s,0,0,16,10); }catch(_){} } }; put(a,LT?.16:1); if (x>.02) put(b,.16*x*1.6); LT=tex(lc,LT); }

/* Flüssigkeit unter Finger und Maus */
const TW=64,TH=40,TR=new Float32Array(TW*TH*3),TB=new Uint8Array(TW*TH*4).fill(128); let TT;
function splat(x,y,vx,vy,f=1){ const a=W/H,r=a>1?.1:.085; for(let j=0;j<TH;j++)for(let i=0;i<TW;i++){ const dx=((i+.5)/TW-x)*a,dy=(j+.5)/TH-y,g=Math.exp(-(dx*dx+dy*dy)/(r*r))*f; if(g<.01)continue; const o=(j*TW+i)*3; TR[o]=Math.min(1,TR[o]+g*.5); TR[o+1]+=(vx-TR[o+1])*g*.6; TR[o+2]+=(vy-TR[o+2])*g*.6; } }
function trail(dt){ const k=Math.exp(-dt*1.9),q=Math.exp(-dt*1.5); let e=0; for(let i=0;i<TW*TH;i++){ const o=i*3; TR[o]*=k; TR[o+1]*=q; TR[o+2]*=q; if(TR[o]>e)e=TR[o]; TB[i*4]=TR[o]*255; TB[i*4+1]=128+clamp(TR[o+1],-1,1)*127; TB[i*4+2]=128+clamp(TR[o+2],-1,1)*127; TB[i*4+3]=255; } TT=tex({data:TB,w:TW,h:TH},TT); return e; }
let lp=null; pin.addEventListener('pointermove',e=>{ if (reduce||!ok) return; const r=pin.getBoundingClientRect(),x=(e.clientX-r.left)/W,y=(e.clientY-r.top)/H,n=performance.now(); if (lp&&n-lp[2]<120){ const k=Math.max(8,n-lp[2]),st=Math.min(6,1+Math.hypot(x-lp[0],y-lp[1])*18|0); for(let i=1;i<=st;i++) splat(lp[0]+(x-lp[0])*i/st,lp[1]+(y-lp[1])*i/st,clamp((x-lp[0])/k*240,-1,1),clamp((y-lp[1])/k*240,-1,1),.7/Math.sqrt(st)); } lp=[x,y,n]; mx=x-.5; my=y-.5; wake(900); },{passive:true});
let mx=0,my=0,cx=0,cy=0;

/* ---------- Raum und Kamera ---------- */
const ROOM={d:{src:'film/raum.webp',s:[.28529,.20131,.71471,.68889],iw:2400,ih:1350},p:{src:'film/raum-p.webp',s:[.15621,.37868,.84444,.62721],iw:1260,ih:2240}}; let room=null;
function setRoom(){ const r=ROOM[port?'p':'d']; room=r; if (!r.img){ r.img=new Image(); r.img.onload=()=>{ r.ok=true; wake(400); }; r.img.src=r.src+V; } }
function size(){ const w=pin.clientWidth,h=pin.clientHeight; if (w===W&&Math.abs(h-H)<90&&touch&&ready) return; W=w; H=h; port=w<h; dpr=Math.min(devicePixelRatio||1,port?1.75:w>2000?1:1.4); cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr); setRoom(); const tr=root.querySelector('.fm-head').getBoundingClientRect(); headB=(tr.bottom-pin.getBoundingClientRect().top)/h; }
let headB=.5;
function cam(z){ const r=room,sw=(r.s[2]-r.s[0])*r.iw,sh=(r.s[3]-r.s[1])*r.ih; let s0,a0; if (port){ s0=Math.max(W*.9/sw,H/r.ih*.6); const t=Math.max(headB+.03,.40); a0=[.5,Math.min(.9,t+sh*s0/H/2+.02)]; } else { const wide=W/H; s0=Math.min(W*.47/sw,H*.62/sh); a0=[wide>1.2?.685:.62,.47]; }
  const s1=Math.max(W/sw,H/sh)*1.004; const s=Math.exp(Math.log(s0)+(Math.log(s1)-Math.log(s0))*z); /* Ankerpunkt so führen, dass die Fahrt geradlinig wirkt */ const k=s1===s0?1:(1/s0-1/s)/(1/s0-1/s1); return {s,x:a0[0]+(.5-a0[0])*k,y:a0[1]+(.5-a0[1])*k}; }

/* ---------- Ablauf über den Scrollweg ---------- */
const Z0=.035,Z1=.20,E0=.935, N=IDS.length, SEG=(E0-Z1)/N;
const state = p => { const z=ss(Z0,Z1,p), f=clamp((p-Z1)/SEG,0,N-.0001); let i=Math.floor(f), x=0; const u=f-i; if (i<N-1&&u>.62) x=ss(.62,1,u); return {z,i,x,f,bl:ss(E0-.01,E0+.035,p)}; };
let cur=-1;
function dom(s){ head.classList.toggle('off',s.z>.12); root.classList.toggle('deep',s.z>.5); const a = s.z>.93&&s.bl<.1 ? (s.x>.35 ? (s.x>.8?s.i+1:-1) : s.i) : -1; if (a!==cur){ caps.forEach((c,k)=>{ c.classList.toggle('in',k===a); c.inert=k!==a; }); cur=a; }
  const n=clamp(Math.round(s.i+(s.x>.5?1:0)),0,N-1); dots.forEach((d,k)=>d.setAttribute('aria-current',k===n&&s.z>.6)); bar.style.transform=`scaleY(${clamp((s.f)/N)})`; root.classList.toggle('navon',s.z>.8&&s.bl<.5); end.classList.toggle('in',s.bl>.6); end.inert=s.bl<=.6;
  head.inert=s.z>.12; document.documentElement.classList.toggle('fm-over',s.z>.02); }
function feed(s){ const now=[s.i]; if (s.x>0) now.push(s.i+1); const full=s.z; IDS.forEach((_,i)=>{ const need=now.includes(i), near=i<=s.i+1 && (i===0||full>.25); if (near||need){ if (!port||full<1) if (i===0||!port) clip(i,false); if (port&&(full>.0||ready)) clip(i,true); } const d=clips[IDS[i]+'-d'],m=clips[IDS[i]+'-m']; run(d,vis&&need&&(!port||full<.99)&&!document.hidden); run(m,vis&&need&&full>.15&&!document.hidden); }); }
function loop(now){ raf=0; const dt=Math.min(.05,(now-last)/1000||.016); last=now; if (!vis||document.hidden) return; const d=p-ps; ps+=d*(1-Math.exp(-dt*(reduce?60:9))); vel+=(clamp(d*14,-1,1)-vel)*(1-Math.exp(-dt*8)); cx+=(mx-cx)*(1-Math.exp(-dt*3)); cy+=(my-cy)*(1-Math.exp(-dt*3));
  if (ready&&on<1) on=Math.min(1,on+dt/1.15); const s=state(ps); dom(s); feed(s);
  if (ok&&room.ok){ draw(s,now,dt); }
  if (dt>.034) low++; else low=Math.max(0,low-.5); if (low>30&&dpr>.75&&!window.__lock){ dpr*=.8; low=0; cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); }
  if (!reduce||now<awake||Math.abs(p-ps)>.0002||on<1) raf=requestAnimationFrame(loop); }
let low=0;
function draw(s,now,dt){ const A=clips[IDS[s.i]+'-d'],B=s.x>0?clips[IDS[s.i+1]+'-d']:null,PA=port?clips[IDS[s.i]+'-m']:null,PB=port&&s.x>0?clips[IDS[s.i+1]+'-m']:null; if ((lN=(lN+1)%3)===0||!LT) light(A||PA,B||PB,s.x); trail(dt);
  const b=(u,t,n)=>{ gl.activeTexture(gl.TEXTURE0+n); gl.bindTexture(gl.TEXTURE_2D,t); gl.uniform1i(U[u],n); }; gl.useProgram(prog); gl.activeTexture(gl.TEXTURE7); if (!room.t) room.t=tex(room.img); const tA=up(A),tB=up(B),tPA=up(PA),tPB=up(PB);
  b('uRoom',room.t,0); b('uA',tA,1); b('uB',tB,2); b('uPA',tPA,3); b('uPB',tPB,4); b('uL',LT,5); b('uT',TT,6); gl.viewport(0,0,cv.width,cv.height); const c=cam(s.z), par=(1-s.z)*.012; const R=room;
  gl.uniform2f(U.uR,W,H); gl.uniform2f(U.uRoomS,R.iw,R.ih); gl.uniform4f(U.uS,...R.s); gl.uniform1f(U.uScale,c.s*(1+(1-on)*.06*(1-s.z))); gl.uniform2f(U.uAnc,c.x-cx*par,c.y-cy*par); gl.uniform1f(U.uX,s.x); gl.uniform1f(U.uFull,s.z); gl.uniform1f(U.uPort,port?1:0); gl.uniform1f(U.uOn,reduce?1:on); gl.uniform1f(U.uVel,reduce?0:vel*s.z); gl.uniform1f(U.uTime,(now/1000)%100); gl.uniform1f(U.uCap,ss(.7,1,s.z)*(1-.35*Math.sin(Math.PI*s.x))); gl.uniform1f(U.uBlack,s.bl); gl.drawArrays(gl.TRIANGLES,0,3); }
const wake=(ms=600)=>{ awake=Math.max(awake,performance.now()+ms); if (!raf){ last=performance.now(); raf=requestAnimationFrame(loop); } };

/* ohne 3D: Film als normales Video */
function plain(){ pin.style.backgroundImage=`url(film/start-${innerWidth<innerHeight?'m':'d'}.webp${V})`; root.classList.add('on'); document.documentElement.classList.add('fm-flat'); }
const prog_=()=>{ const r=root.getBoundingClientRect(); p=clamp(-r.top/Math.max(1,r.height-innerHeight)); wake(500); };
const go=i=>{ const y=root.offsetTop+(root.offsetHeight-innerHeight)*(Z1+SEG*(i+.28)); const l=window.__lenis&&window.__lenis(); l?l.scrollTo(y,{duration:1.6}):scrollTo({top:y,behavior:reduce?'auto':'smooth'}); };
dots.forEach((d,i)=>d.addEventListener('click',()=>go(i))); root.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',e=>{ e.preventDefault(); go(+b.dataset.go); }));
addEventListener('scroll',prog_,{passive:true}); let rs=0; addEventListener('resize',()=>{ clearTimeout(rs); rs=setTimeout(()=>{ size(); prog_(); },140); });
new IntersectionObserver(e=>{ vis=e[0].isIntersecting; if (vis) wake(300); else Object.values(clips).forEach(c=>run(c,false)); }).observe(root); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) wake(300); else Object.values(clips).forEach(c=>run(c,false)); });
/* Sparmodus am iPhone: Film startet mit der ersten Berührung */
addEventListener('pointerdown',()=>{ const s=state(ps); [s.i].forEach(i=>{ run(clips[IDS[i]+'-d'],vis&&s.z<1); if(port) run(clips[IDS[i]+'-m'],vis&&s.z>.15); }); },{passive:true});
window.__film={go,get p(){return ps},get on(){return on},get ok(){return ok},start(){ ready=true; wake(2500); },state:()=>state(ps),splat:(...a)=>{splat(...a);wake(600)}};
if (!ok){ plain(); dispatchEvent(new Event('jh:film')); return; }
size(); ps=p; prog_(); clip(0,false); const t0=performance.now(); (function w(){ const c=clips[IDS[0]+'-d']; if ((room.ok&&c.ok)||performance.now()-t0>2500){ root.classList.add('on'); dispatchEvent(new Event('jh:film')); } else setTimeout(w,40); })();
})();
