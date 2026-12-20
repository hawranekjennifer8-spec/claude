/* Material-Bühne – J.H. Digital Atelier. Der Firmenname wird zum Material (WebGL, ohne Bibliothek). */
(() => {
const root = document.getElementById('top'), cv = document.getElementById('msCanvas'); if (!root || !cv) return;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
const $ = id => document.getElementById(id);
const V = '?v=1';
const W = [
 {id:'eiche', b:'Handwerk', m:'Eiche', p:1, ui:'d', bg:'#2E2118', ac:'#E6C79C', font:s=>`700 ${s}px Bodoni`, ls:.012, up:.034, hint:'Beweg das Licht', claim:'Gute Arbeit sieht man.', cta:'Termin anfragen', nav:['Leistungen','Projekte','Kontakt']},
 {id:'mehl', b:'Restaurant', m:'Mehl', p:1, ui:'l', bg:'#14171A', ac:'#F0E6D6', font:s=>`italic 800 ${s}px Bodoni`, ls:.012, up:.034, hint:'Wisch durchs Mehl', claim:'Heute Abend? Bei uns.', cta:'Tisch reservieren', nav:['Karte','Über uns','Reservieren']},
 {id:'crema', b:'Café', m:'Crema', p:0, ui:'l', bg:'#2C170C', ac:'#F3DFC4', font:s=>`800 ${s}px Jost`, ls:-.035, up:0, hint:'Rühr den Schaum um', claim:'Der erste Schluck zählt.', cta:'Karte ansehen', nav:['Karte','Zum Mitnehmen','Kontakt']},
 {id:'serum', b:'Beauty', m:'Serum', p:1, ui:'d', bg:'#7A3D2A', ac:'#FBDDC9', font:s=>`700 ${s}px Jost`, ls:.02, up:.045, hint:'Fahr durchs Serum', claim:'Eine Stunde nur für deine Haut.', cta:'Termin buchen', nav:['Behandlungen','Preise','Termin']},
 {id:'leinen', b:'Studio', m:'Leinen', p:0, ui:'d', bg:'#4D443A', ac:'#EDE2D0', font:s=>`500 ${s}px Bodoni`, ls:.015, up:.03, hint:'Streich über den Stoff', claim:'Stärker werden. In Ruhe.', cta:'Kurs buchen', nav:['Kurse','Studio','Preise']},
 {id:'satin', b:'', m:'Satin', p:1, ui:'l', bg:'#4A0D14', ac:'#F6DCD3', font:s=>`500 ${s}px Bodoni`, ls:-.005, up:.016, hint:'Streich über den Satin', claim:'Websites, die man fühlt.', cta:'Projekt anfragen', nav:['Websites','Marken','Kontakt']}
];
const HOME = W.length-1; /* eigene Marke: so startet die Seite */
const inp = $('lvName'), chips = $('lvChips'), hint = $('msHint');
let cur = HOME, ready = false;
{ const h = /^#entwurf=([^;]*);?(\w*)/.exec(location.hash); if (h){ try { inp.value = decodeURIComponent(h[1].replace(/\+/g,' ')).slice(0,28); } catch(_){}
  const k = W.findIndex(w=>w.id===h[2] || w.b.toLowerCase().replace('é','e')===h[2]); if (k>=0 && k<HOME) cur = k; if (inp.value) $('msEye').textContent = 'Eine Skizze von J.H. Digital Atelier'; } }
const name = () => inp.value.trim().replace(/\s+/g,' ') || (cur===HOME ? 'Digital Atelier' : 'Dein Name');
/* Start: Leistungen. Nur beim persönlichen Link einer Branche: Materialwahl. */
const trade = cur !== HOME;
if (trade) chips.innerHTML = W.slice(0,HOME).map((w,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===cur}"><span><b>${w.b}</b><small>${w.m}</small></span></button>`).join('');
else { chips.setAttribute('aria-label','Leistungen'); chips.innerHTML = [['websites','Websites'],['shops','Shops'],['apps','Apps'],['animation','Animation'],['seo','SEO & Google'],['conversion','Conversion']].map(([h,t])=>`<a href="#l-${h}">${t.replace('&','&amp;')}</a>`).join(''); }

/* ---------- WebGL ---------- */
const gl = cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
const FS = `precision highp float;
uniform sampler2D uA,uB,uMA,uMB,uHA,uHB,uT,uN; uniform vec2 uR,uL,uO; uniform float uAa,uBa,uIa,uIb,uX,uTime,uWa,uWb,uSa,uSb;
varying vec2 v;
vec2 cover(vec2 p,float ia){ float a=uR.x/uR.y; vec2 s=a>ia?vec2(1.,ia/a):vec2(a/ia,1.); return (p-.5)*s+.5; }
vec3 N(vec2 p){ return texture2D(uN,p).rgb; }
float rev(float x,float w,float n){ return smoothstep(0.,.22,w*1.45-x-n*.22); }
vec3 mat(float id,vec2 p,sampler2D bg,sampler2D M,sampler2D H,float ia,float w,float S){
  vec2 asp=vec2(uR.x/uR.y,1.), px=S/150./uR; float sk=clamp(S/uR.y*5.,.25,1.3); vec4 t=texture2D(uT,p); vec2 vel=(t.gb-.5)*2.*sk; float tr=t.r;
  vec3 n1=N(p*asp*1.7), n2=N(p*uR/(S*.8)+.37), n3=N(p*uR/256.);
  float r=rev(p.x,w,n1.g);
  vec2 ld=(uL-p)*asp; float ll=length(ld); vec3 L=normalize(vec3(ld,.42)); vec2 sd=ld/(ll+.25);
  float e=1.6;
  if(id<.5){ /* Eiche geschnitzt */
    float m=texture2D(M,p).r*r; float h=texture2D(H,p).r*r;
    float gx=texture2D(H,p+vec2(px.x*e,0.)).r-texture2D(H,p-vec2(px.x*e,0.)).r, gy=texture2D(H,p+vec2(0.,px.y*e)).r-texture2D(H,p-vec2(0.,px.y*e)).r;
    vec2 g=vec2(gx,gy)*r*5.5;
    vec3 n=normalize(vec3(g*m*1.5,1.)); float d=dot(n,L), f=L.z;
    vec3 c=texture2D(bg,cover(p,ia)).rgb;
    vec3 cut=texture2D(bg,cover(p+sd*px*5.+vec2(.013,.021),ia)).rgb*vec3(1.02,.9,.76);
    float ao=.86-.3*smoothstep(.3,1.,h); float sh=m*(1.-texture2D(M,p+sd*px*9.).r);
    float sh2=m*(1.-texture2D(H,p+sd*px*16.).r);
    vec3 inn=cut*ao*clamp(1.+(d-f)*1.75,.42,1.55)*(1.-.34*sh-.3*sh2);
    c=mix(c,inn,m);
    float rim=(1.-m)*texture2D(M,p+sd*px*1.6).r*r; c+=rim*vec3(.22,.18,.12)*(1.-smoothstep(.2,.9,ll)*.5);
    float spot=exp(-ll*ll*2.2); c*=.8+.34*spot; return c; }
  if(id<1.5){ /* Mehl auf Schiefer */
    vec2 q=p-vel*tr*.05; float h=texture2D(H,q).r*r, wd=texture2D(H,q).g*r;
    float away=smoothstep(.06,.55,tr);
    float f=smoothstep(.36,.66,h+(n2.g-.5)*.34+(n3.r-.5)*.3); f*=1.-away*.97;
    float gr=N(p*uR/256.+.5).r; float dust=smoothstep(.93-wd*.5-away*wd*.35,1.,gr)*smoothstep(.015,.3,wd+away*.12*wd);
    vec3 c=texture2D(bg,cover(p,ia)).rgb;
    float s1=texture2D(H,q+sd*px*7.).r*r*(1.-away); c*=1.-.45*s1*(1.-f);
    vec2 k=vec2(1.2)/256.; float hx=N((p*uR/256.)*.42+k*vec2(1,0)).g-N((p*uR/256.)*.42-k*vec2(1,0)).g, hy=N((p*uR/256.)*.42+k*vec2(0,1)).g-N((p*uR/256.)*.42-k*vec2(0,1)).g;
    float ex=texture2D(H,q+vec2(px.x*2.,0.)).r-texture2D(H,q-vec2(px.x*2.,0.)).r, ey=texture2D(H,q+vec2(0.,px.y*2.)).r-texture2D(H,q-vec2(0.,px.y*2.)).r;
    vec3 n=normalize(vec3(-vec2(hx,hy)*3.2-vec2(ex,ey)*5.,1.)); float d=max(dot(n,L),0.);
    vec3 fl=vec3(.965,.945,.905)*(.46+.62*d)*(.9+.14*n3.b);
    c=mix(c,fl,clamp(f*.97+dust*.75,0.,1.)); return c; }
  if(id<2.5){ /* Crema + Milchschaum */
    vec2 fl=(vec2(n1.g,n1.b)-.5)*.008; vec2 q=p-vel*tr*.17+fl*(1.+tr*5.);
    vec2 pr=vec2(-vel.y,vel.x)*tr*.03; q+=pr*sin(n1.g*9.);
    vec3 c=texture2D(bg,cover(p-vel*tr*.07+fl*.4,ia)).rgb;
    float h=texture2D(H,q).r*r, wd=texture2D(H,q).g*r;
    float f=smoothstep(.40,.56,h+(n2.g-.5)*.12);
    float halo=smoothstep(.12,.5,h+(n2.g-.5)*.2)*(1.-f); c=mix(c,vec3(.80,.58,.36),halo*.5);
    float ex=texture2D(H,q+vec2(px.x*2.,0.)).r-texture2D(H,q-vec2(px.x*2.,0.)).r, ey=texture2D(H,q+vec2(0.,px.y*2.)).r-texture2D(H,q-vec2(0.,px.y*2.)).r;
    vec3 n=normalize(vec3(-vec2(ex,ey)*2.6+(n3.rg-.5)*.16,1.)); float d=max(dot(n,L),0.);
    float bub=smoothstep(.72,.95,N(p*uR/256.*.62).b);
    vec3 fo=vec3(.985,.945,.875)*(.66+.4*d)-bub*vec3(.05,.075,.11); fo=mix(fo,vec3(.86,.68,.47),(1.-smoothstep(.5,.85,h))*.45);
    c=mix(c,fo,f*.97); return c; }
  if(id<3.5){ /* Serum, gewölbt und lichtbrechend */
    vec2 q=p-vel*tr*.045; float wob=tr*.12*sin(uTime*7.-length((p-uL)*asp)*38.);
    float s=2.2; float h=texture2D(H,q).r*r+wob*.2;
    float gx=texture2D(H,q+vec2(px.x*s,0.)).r-texture2D(H,q-vec2(px.x*s,0.)).r, gy=texture2D(H,q+vec2(0.,px.y*s)).r-texture2D(H,q-vec2(0.,px.y*s)).r;
    vec2 g=vec2(gx,gy)*r; g+=vel*tr*.05;
    float b=smoothstep(.385,.455,h); float dome=smoothstep(.4,1.,h);
    vec3 n=normalize(vec3(-g*13.,.55+dome)); 
    vec3 c=texture2D(bg,cover(p,ia)).rgb;
    float sw=texture2D(H,p+sd*px*15.).g*r, sn=smoothstep(.2,.8,texture2D(H,p+sd*px*8.).r*r); c*=1.-.42*sn*(1.-b)-.16*sw*(1.-b);
    float ca=smoothstep(.35,.8,texture2D(H,p+sd*px*13.).r*r)*(1.-b); c+=ca*vec3(.20,.10,.035);
    vec3 re=texture2D(bg,cover(p+n.xy*.032,ia)).rgb; vec3 ge=re*mix(vec3(1.02,.90,.76),vec3(.98,.74,.50),dome);
    float back=max(dot(normalize(vec3(g*13.,.6)),L),0.); ge+=vec3(.30,.19,.09)*pow(back,3.)*(1.-dome*.45);
    vec3 hv=normalize(L+vec3(0.,0.,1.)); float sp=pow(max(dot(n,hv),0.),90.)*1.1+pow(max(dot(n,normalize(vec3(-.55,-.7,.62))),0.),34.)*.5;
    float ed=1.-smoothstep(.455,.62,h); ge*=1.-ed*.16; ge+=sp*vec3(1.,.97,.92);
    c=mix(c,ge,b); return c; }
  if(id>4.5){ /* Kirschroter Satin, Schrift aus cremefarbenem Satin */
    vec2 tg=vec2(texture2D(uT,p+vec2(.03,0.)).r-texture2D(uT,p-vec2(.03,0.)).r,texture2D(uT,p+vec2(0.,.045)).r-texture2D(uT,p-vec2(0.,.045)).r);
    vec2 q=p-tg*.012-vel*tr*.014; float m=texture2D(M,q).r*r, h=texture2D(H,q).r;
    float gx=texture2D(H,q+vec2(px.x*2.,0.)).r-texture2D(H,q-vec2(px.x*2.,0.)).r, gy=texture2D(H,q+vec2(0.,px.y*2.)).r-texture2D(H,q-vec2(0.,px.y*2.)).r;
    vec3 c=texture2D(bg,cover(p-tg*.03,ia)).rgb; float lum=dot(c,vec3(.45,.35,.2));
    float fd=dot(normalize(vec3(-tg*1.5,1.)),L)-L.z; c*=clamp(1.+fd*1.5,.45,1.7); c+=vec3(.16,.05,.05)*pow(max(fd,0.),1.5);
    c*=.82+.34*exp(-ll*ll*1.5);
    float s1=texture2D(M,q+sd*px*3.5).r*r, s2=texture2D(H,q+sd*px*10.).r*r; c*=1.-(.42*s1+.34*s2)*(1.-m);
    vec3 n=normalize(vec3(-vec2(gx,gy)*2.6-tg*1.2,1.)); float d=dot(n,L)-L.z;
    float k=clamp(.86+lum*.4+d*.5,.55,1.05); vec3 cr=mix(vec3(.74,.47,.42),vec3(.99,.94,.885),smoothstep(.5,.98,k))*(.95+.06*exp(-ll*ll*2.));
    return mix(c,cr,m); }
  /* Leinen, geprägt */
  float s=1.9; float wv=tr*.5; vec2 q=p+vel*tr*.012;
  float gx=texture2D(H,q+vec2(px.x*s,0.)).r-texture2D(H,q-vec2(px.x*s,0.)).r, gy=texture2D(H,q+vec2(0.,px.y*s)).r-texture2D(H,q-vec2(0.,px.y*s)).r;
  vec2 tg=vec2(texture2D(uT,p+vec2(.02,0.)).r-texture2D(uT,p-vec2(.02,0.)).r,texture2D(uT,p+vec2(0.,.03)).r-texture2D(uT,p-vec2(0.,.03)).r);
  vec3 n=normalize(vec3(-vec2(gx,gy)*r*3.4-tg*.9,1.)); float d=dot(n,L)-L.z;
  vec3 c=texture2D(bg,cover(q-tg*.012,ia)).rgb; float m=texture2D(M,q).r*r;
  float so=texture2D(H,q+sd*px*9.).r*r*(1.-m);
  c*=clamp(1.+d*1.15,.5,1.4); c*=1.-so*.26; c=mix(c,c*vec3(1.1,1.09,1.07)+.035,m); c*=.9+.16*exp(-ll*ll*1.6); return c; }
void main(){ vec3 b;
  if(uX>=1.) b=mat(uIb,v,uB,uMB,uHB,uBa,uWb,uSb);
  else { vec2 a=vec2(uR.x/uR.y,1.); float n=N(v*a*1.1).g+.35*N(v*a*4.).g; float R=length(a)*1.25; float k=uX*(R+.35)-length((v-uO)*a)-n*.34+.12; float s=smoothstep(0.,.035,k);
    if(s<=0.) b=mat(uIa,v,uA,uMA,uHA,uAa,uWa,uSa); else if(s>=1.) b=mat(uIb,v,uB,uMB,uHB,uBa,uWb,uSb);
    else b=mix(mat(uIa,v,uA,uMA,uHA,uAa,uWa,uSa),mat(uIb,v,uB,uMB,uHB,uBa,uWb,uSb),s);
    b*=1.-.35*smoothstep(-.09,0.,k)*(1.-s); }
  float g=N(v*uR/256.+fract(uTime*.0)).r-.5; b+=g*.022; gl_FragColor=vec4(b,1.); }`;
const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
let U = {}, ok = !!gl, prog;
function setup(){
  const sh = (t,s)=>{ const o = gl.createShader(t); gl.shaderSource(o,s); gl.compileShader(o); if (!gl.getShaderParameter(o,gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(o)); return o; };
  prog = gl.createProgram(); gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS)); gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog,gl.LINK_STATUS)) { ok = false; return; } gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  'uA uB uMA uMB uHA uHB uT uN uR uL uO uAa uBa uIa uIb uX uTime uWa uWb uSa uSb'.split(' ').forEach(n=>U[n]=gl.getUniformLocation(prog,n)); }
const tex = (src,o={}) => { const t = o.t || gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
  if (src.data && src.w) gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,src.w,src.h,0,gl.RGBA,gl.UNSIGNED_BYTE,src.data); else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  const w = o.rep ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR); return t; };
/* nahtloses Rauschen: R weiß, G weich, B mittel */
function noise(){ const n = 256, d = new Uint8Array(n*n*4); let s = 7; const rnd = ()=>((s = (s*16807)%2147483647)/2147483647);
  const lay = c => { const g = Float32Array.from({length:c*c},rnd); return (x,y)=>{ x*=c/n; y*=c/n; const i=x|0,j=y|0,f=x-i,k=y-j,u=f*f*(3-2*f),w=k*k*(3-2*k),q=(a,b)=>g[(b%c)*c+a%c]; return (q(i,j)*(1-u)+q(i+1,j)*u)*(1-w)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*w; }; };
  const a=lay(8),b=lay(16),c=lay(32),e=lay(64),f=lay(128);
  for (let y=0;y<n;y++) for (let x=0;x<n;x++){ const o=(y*n+x)*4; d[o]=rnd()*255; d[o+1]=255*(a(x,y)*.45+b(x,y)*.27+c(x,y)*.16+e(x,y)*.12); d[o+2]=255*(c(x,y)*.4+e(x,y)*.35+f(x,y)*.25); d[o+3]=255; }
  return {data:d,w:n,h:n}; }

/* ---------- Name → Maske + weiche Höhen ---------- */
const tc = document.createElement('canvas'), tx = tc.getContext('2d',{willReadFrequently:false}), hc = document.createElement('canvas'), hx = hc.getContext('2d',{willReadFrequently:true});
function breaks(words){ const n = words.length, out = []; if (n > 5) words = [words.slice(0,n-4).join(' '),...words.slice(n-4)]; const k = words.length-1;
  for (let b=0;b<1<<k;b++){ const l=[words[0]]; for (let i=0;i<k;i++) (b>>i&1) ? l.push(words[i+1]) : l[l.length-1]+=' '+words[i+1]; out.push(l); } return out; }
function layout(w, txt, W_, H_, rect){ const best = {s:0}; const ls = w.ls; tx.font = w.font(100);
  const wid = t => { const m = tx.measureText(t); return Math.max(m.width, (m.actualBoundingBoxLeft||0)+(m.actualBoundingBoxRight||0)) + ls*100*(t.length-1); };
  breaks(txt.split(' ')).forEach(l=>{ const mw = Math.max(...l.map(wid)); const s = Math.min(rect.w/mw*100, rect.h/(l.length*.98+.16), H_*.5); if (s > best.s*1.04){ best.s=s; best.l=l; } }); return best; }
function drawText(w, txt, W_, H_, rect, scale){
  tc.width = Math.round(W_*scale); tc.height = Math.round(H_*scale); tx.setTransform(scale,0,0,scale,0,0); tx.fillStyle='#000'; tx.fillRect(0,0,W_,H_);
  const b = layout(w,txt,W_,H_,rect); tx.font = w.font(b.s); tx.fillStyle='#fff'; tx.textBaseline='alphabetic'; const ls = w.ls*b.s, can = 'letterSpacing' in tx; if (can) tx.letterSpacing = ls+'px';
  const lh = b.s*.98, y0 = rect.y + rect.h/2 - lh*(b.l.length-1)/2 + b.s*.33;
  b.l.forEach((t,i)=>{ const x = rect.x+(rect.w-tx.measureText(t).width)/2; if (w.up){ tx.strokeStyle='#fff'; tx.lineJoin='round'; tx.lineWidth=b.s*w.up; tx.strokeText(t,x,y0+i*lh); } tx.fillText(t,x,y0+i*lh); }); if (can) tx.letterSpacing='0px';
  /* zwei Weichheitsgrade, klein gerechnet */
  const hs = Math.min(1, 900/Math.max(W_,H_)), hw = Math.round(W_*hs), hh = Math.round(H_*hs); hc.width=hw; hc.height=hh; hx.imageSmoothingQuality='high'; hx.drawImage(tc,0,0,hw,hh);
  const im = hx.getImageData(0,0,hw,hh), d = im.data, N_ = hw*hh; let A = new Float32Array(N_); for (let i=0;i<N_;i++) A[i]=d[i*4];
  const str = b.s*hs, r1 = Math.max(1,Math.round(str*(w.id==='serum'?.036:w.id==='crema'?.026:.022))), r2 = Math.max(3,Math.round(str*.11));
  const blur = (src,r)=>{ let a=src,t=new Float32Array(N_); const pass=(s,o,n,m,sn,sm)=>{ const k=1/(2*r+1); for(let j=0;j<m;j++){ let acc=0; const at=i=>i<0||i>=n?0:s[j*sm+i*sn]; for(let i=-r;i<=r;i++)acc+=at(i); for(let i=0;i<n;i++){ o[j*sm+i*sn]=acc*k; acc+=at(i+r+1)-at(i-r);} } };
    for(let q=0;q<2;q++){ const u=new Float32Array(N_); pass(a,t,hw,hh,1,hw); pass(t,u,hh,hw,hw,1); a=u; } return a; };
  const B1=blur(A,r1), B2=blur(A,r2); for (let i=0;i<N_;i++){ d[i*4]=B1[i]; d[i*4+1]=B2[i]; d[i*4+2]=0; d[i*4+3]=255; } hx.putImageData(im,0,0); return b; }

/* ---------- Spur des Fingers ---------- */
const TW=72, TH=48, TR=new Float32Array(TW*TH*3), TB=new Uint8Array(TW*TH*4);
function splat(x,y,vx,vy,f=1){ const a=cssW/cssH, rad=Math.max(.045,Math.min(.13,(B?B.S:150)/cssH*.6)); for(let j=0;j<TH;j++)for(let i=0;i<TW;i++){ const dx=((i+.5)/TW-x)*a,dy=(j+.5)/TH-y,g=Math.exp(-(dx*dx+dy*dy)/(rad*rad))*f; if(g<.01)continue; const o=(j*TW+i)*3; TR[o]=Math.min(1,TR[o]+g*.5); TR[o+1]+=(vx-TR[o+1])*g*.6; TR[o+2]+=(vy-TR[o+2])*g*.6; } }
function trail(dt){ const slow = W[cur].id==='mehl' ? .8 : W[cur].id==='crema' ? .62 : 1.5, k=Math.exp(-dt*slow), q=Math.exp(-dt*(W[cur].id==='crema'?.5:1.6)); let e=0; for(let i=0;i<TW*TH;i++){ const o=i*3; TR[o]*=k; TR[o+1]*=q; TR[o+2]*=q; e=Math.max(e,TR[o]); TB[i*4]=TR[o]*255; TB[i*4+1]=128+Math.max(-1,Math.min(1,TR[o+1]))*127; TB[i*4+2]=128+Math.max(-1,Math.min(1,TR[o+2]))*127; TB[i*4+3]=255; } return e; }

/* ---------- Zustand ---------- */
let cssW=1, cssH=1, dpr=1, T={}, imgs={}, A=null, B=null, X=1, org=[.5,.8], L=[.3,.2], Lt=[.3,.2], t0=performance.now(), last=t0, awake=0, vis=true, wA=1, wB=0, writeSpeed=1;
const key = (w,port) => w.id + (w.p && port ? '-p' : '');
const load = k => imgs[k] || (imgs[k] = new Promise((res,rej)=>{ const im = new Image(); im.decoding='async'; im.onload=()=>res(im); im.onerror=rej; im.src=`img/stage/${k}.webp${V}`; }));
const bgTex = async k => { const im = await load(k); if (!T[k]) T[k] = {t:tex(im),a:im.naturalWidth/im.naturalHeight}; return T[k]; };
const freeRect = () => { const c = root.querySelector('.ms-pin').getBoundingClientRect(), a = root.querySelector('.ms-head').getBoundingClientRect(), b = root.querySelector('.ms-dock').getBoundingClientRect();
  const top = a.bottom-c.top+cssH*.035, bot = b.top-c.top-cssH*(touch?.06:.035); const mx = cssW*(cssW<700?.045:.1); return {x:mx,y:top,w:cssW-2*mx,h:Math.max(80,bot-top)}; };
let RECT = null;
function mk(i, txt, s){ const w = W[i], o = s || {}; o.i=i; o.txt=txt; const sc = Math.min(dpr*1.1, 2048/Math.max(cssW,cssH)); o.S=drawText(w,txt,cssW,cssH,RECT,sc).s; o.M=tex(tc,{t:o.M}); o.H=tex(hc,{t:o.H}); return o; }
function draw(now){ gl.useProgram(prog); gl.viewport(0,0,cv.width,cv.height); const b=B, a=A||B; const bind=(u,t,n)=>{ gl.activeTexture(gl.TEXTURE0+n); gl.bindTexture(gl.TEXTURE_2D,t); gl.uniform1i(U[u],n); };
  bind('uA',a.bg.t,0); bind('uB',b.bg.t,1); bind('uMA',a.M,2); bind('uMB',b.M,3); bind('uHA',a.H,4); bind('uHB',b.H,5); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D,T.trail); gl.uniform1i(U.uT,6); bind('uN',T.noise,7);
  gl.uniform2f(U.uR,cssW,cssH); gl.uniform2f(U.uL,L[0],L[1]); gl.uniform2f(U.uO,org[0],org[1]); gl.uniform1f(U.uAa,a.bg.a); gl.uniform1f(U.uBa,b.bg.a); gl.uniform1f(U.uIa,a.i); gl.uniform1f(U.uIb,b.i); gl.uniform1f(U.uX,X); gl.uniform1f(U.uTime,(now-t0)/1000); gl.uniform1f(U.uWa,wA); gl.uniform1f(U.uWb,wB); gl.uniform1f(U.uSa,a.S); gl.uniform1f(U.uSb,b.S); gl.drawArrays(gl.TRIANGLES,0,3); }
const wake = (ms=1500) => { awake = Math.max(awake, performance.now()+ms); if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
let raf = 0, ghostT = -1;
const ease = x => x<.5 ? 4*x*x*x : 1-Math.pow(-2*x+2,3)/2;
let xT = 1, frames = [], low = 0;
function loop(now){ raf = 0; if (!B || !vis || document.hidden) return; const dt = Math.min(.05,(now-last)/1000); last = now;
  if (xT < 1){ xT = Math.min(1,xT+dt/1.35); X = ease(xT); if (xT>=1){ if (A){ spare = A; A = null; } } }
  if (wB < 1 && X > .3) wB = Math.min(1,wB+dt/1.7);
  if (ghostT >= 0){ ghostT += dt; const u = ghostT/3.4; if (u >= 1) ghostT = -1; else { const r = RECT, x=(r.x+r.w*(.04+.92*u))/cssW, y=(r.y+r.h*(.5+.17*Math.sin(u*7)))/cssH; splat(x,y,.55,.4*Math.cos(u*7),.34); Lt=[x,y-.12]; } }
  const kL = 1-Math.exp(-dt*5); L[0]+=(Lt[0]-L[0])*kL; L[1]+=(Lt[1]-L[1])*kL;
  const e = trail(dt); tex({data:TB,w:TW,h:TH},{t:T.trail}); draw(now);
  /* Auflösung senken, falls das Gerät nicht mitkommt */
  if (dt > .034) low++; else low = Math.max(0,low-.5); if (low > 24 && dpr > .75 && !window.__lock){ dpr *= .8; low = 0; cv.width=Math.round(cssW*dpr); cv.height=Math.round(cssH*dpr); }
  if (now < awake || xT < 1 || wB < 1 || ghostT >= 0 || e > .02 || Math.abs(Lt[0]-L[0])+Math.abs(Lt[1]-L[1]) > .002) raf = requestAnimationFrame(loop); }
let spare = null, seq = 0;
async function show(i, from){ const my = ++seq; const w = W[i], port = cssW < cssH; cur = i; ui(i);
  if (!ok) { plain(); return; } const bg = await bgTex(key(w,port)); if (my !== seq) return;
  const s = mk(i,name(),spare || {}); spare = null; s.bg = bg; s.port = port;
  if (!B || reduce || !from){ if (B) spare = B; B = s; A = null; X = xT = 1; wB = reduce ? 1 : 0; }
  else { if (A) spare = A; A = B; wA = wB; B = s; org = from; X = 0; xT = 0; wB = 0; }
  snapped = ''; ghostT = reduce ? -1 : -1; if (!reduce) { clearTimeout(gT); gT = setTimeout(()=>{ if (!busy){ ghostT = 0; wake(3600); } }, from ? 2900 : 2300); }
  if (reduce){ L=[.28,.12]; trail(1); tex({data:TB,w:TW,h:TH},{t:T.trail}); draw(performance.now()); } else wake(2500);
  const nx = W[i===HOME ? 0 : (i+1)%HOME]; (window.requestIdleCallback||setTimeout)(()=>load(key(nx,port)).catch(()=>{})); }
let gT = 0, busy = false;
/* Ersatz ohne 3D: Foto des Materials + Name in CSS */
function plain(){ const w=W[cur], f=$('msPlain'), p=innerWidth<innerHeight; root.querySelector('.ms-screen').style.backgroundImage=`url(img/stage/${key(w,p)}.webp${V})`; f.textContent=name(); const c=root.querySelector('.ms-pin'); cssW=c.clientWidth; cssH=c.clientHeight; const R=freeRect(); f.style.top=R.y+'px'; f.style.height=R.h+'px'; f.style.left=R.x+'px'; f.style.width=R.w+'px'; const b=layout(w,name(),cssW,cssH,R); f.style.fontSize=b.s*.96+'px'; f.innerHTML=''; b.l.forEach(t=>{ const e=document.createElement('span'); e.textContent=t; f.append(e); }); }
function rewrite(){ if (!ok) { plain(); return; } if (!B) return; RECT = freeRect(); mk(B.i,name(),B); snapped=''; if (wB < .95) wB = Math.max(wB,.6); if (reduce) draw(performance.now()); else wake(900); sideText(); }
function size(){ const p = root.querySelector('.ms-pin'); const w = p.clientWidth, h = p.clientHeight; if (w===cssW && Math.abs(h-cssH) < 90 && RECT && touch) return false; cssW=w; cssH=h; dpr = Math.min(devicePixelRatio||1, w<700 ? 1.75 : w>2000 ? 1 : 1.4); cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr); cv.style.width=w+'px'; cv.style.height=h+'px'; RECT=freeRect(); return true; }

/* ---------- Oberfläche ---------- */
let uT=0;
function sideText(){ const w = W[cur]; root.querySelectorAll('[data-n]').forEach(e=>e.textContent=name()); root.querySelectorAll('[data-claim]').forEach(e=>e.textContent=w.claim); root.querySelectorAll('[data-cta]').forEach(e=>e.textContent=w.cta); const n = root.querySelector('.ms-site nav'); n.innerHTML = w.nav.map(x=>`<span>${x}</span>`).join(''); }
function ui(i){ const w = W[i]; root.style.setProperty('--bg',w.bg); root.style.setProperty('--ac',w.ac); root.dataset.w = w.id; clearTimeout(uT); const sw=()=>{ root.dataset.ui = w.ui; document.documentElement.dataset.heroUi = w.ui; }; B && !reduce ? uT=setTimeout(sw,620) : sw();
  chips.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i)); const b = trade && chips.children[i]; if (b) chips.scrollTo({left:b.offsetLeft-(chips.clientWidth-b.offsetWidth)/2,behavior:reduce?'auto':'smooth'});
  hint.textContent = w.hint; hint.classList.remove('in'); void hint.offsetWidth; hint.classList.add('in'); sideText(); }
const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]; };
chips.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b)return; const r=b.getBoundingClientRect(); show(+b.dataset.i===cur ? HOME : +b.dataset.i, at({clientX:r.left+r.width/2,clientY:r.top+r.height/2})); });
let ty=0; inp.addEventListener('input',()=>{ cancelAnimationFrame(ty); ty=requestAnimationFrame(rewrite); });
$('lvForm').addEventListener('submit',e=>{ e.preventDefault(); inp.blur(); if (!reduce && B){ wB=0; wake(2200); } });
let lp = null;
const hit = root.querySelector('.ms-pin'); hit.addEventListener('pointermove',e=>{ if (reduce || !B || story > .04) return; const [x,y]=at(e), n=performance.now(); Lt=[x,y-.1]; if (lp && n-lp[2] < 120){ const k=Math.max(8,n-lp[2]); const vx=(x-lp[0])/k*260, vy=(y-lp[1])/k*260; if (!e.target.closest('.ms-dock')){ const st=Math.min(6,1+Math.hypot(x-lp[0],y-lp[1])*18|0); for(let i=1;i<=st;i++) splat(lp[0]+(x-lp[0])*i/st,lp[1]+(y-lp[1])*i/st,vx,vy,.75/Math.sqrt(st)); busy=true; ghostT=-1; hint.classList.add('done'); } } lp=[x,y,n]; wake(1200); },{passive:true});
hit.addEventListener('pointerdown',e=>{ if (reduce || !B || e.target.closest('.ms-dock') || story > .04) return; const [x,y]=at(e); lp=[x,y,performance.now()]; Lt=[x,y-.1]; splat(x,y,0,-.35,.9); wake(1500); },{passive:true});
$('lvGo').addEventListener('click',take); $('msGo2').addEventListener('click',take);
function take(){ const n = inp.value.trim(); if (!n) return; const f = document.querySelector('.ct-form'), u=f.elements.unternehmen, m=f.elements.nachricht; u.value=cur===HOME ? n : n+' · '+W[cur].b; if (!m.value.trim() || m.dataset.auto){ m.value=`Ich habe auf deiner Website „${n}“ ${cur===HOME?'':`in ${W[cur].m} `}gesehen und möchte wissen, wie meine Marke und meine Website aussehen könnten.`; m.dataset.auto=1; } }
new IntersectionObserver(es=>es.forEach(e=>{ vis=e.isIntersecting; if(vis) wake(300); })).observe(root);
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) wake(300); });
let rs=0; addEventListener('resize',()=>{ clearTimeout(rs); rs=setTimeout(()=>{ if (!ok) plain(); if (size()){ if (ok && B){ const p=cssW<cssH; if (p!==B.port) show(cur); else { mk(B.i,name(),B); snapped=''; wake(400); if (reduce) draw(performance.now()); } } } },160); });

/* ---------- Scroll-Story: aus dem Namen wird eine Marke ---------- */
let story = 0, snapped = '';
async function snap(){ const k = cur+name(); if (!ok || !B || snapped===k || xT<1) return; snapped = k; const w = W[cur]; const keep=[cssW,cssH,cv.width,cv.height,L.slice(),wB,RECT,B];
  let pbg; try { pbg = await bgTex(key(w,true)); await bgTex(key(w,false)); } catch(_){ return; } if (B!==keep[7] || xT<1 || snapped!==k){ snapped=''; return; }
  const sv=TB.slice(); for(let i=0;i<TW*TH;i++){ TB[i*4]=0; TB[i*4+1]=TB[i*4+2]=128; } tex({data:TB,w:TW,h:TH},{t:T.trail});
  root.querySelectorAll('[data-snap]').forEach(c=>{ const [sw,sh]=c.dataset.snap.split('x').map(Number); cssW=sw; cssH=sh; cv.width=sw*1.5; cv.height=sh*1.5; const r=c.dataset.r.split(',').map(Number); RECT={x:sw*r[0],y:sh*r[1],w:sw*r[2],h:sh*r[3]}; const S_=drawText(w,name(),sw,sh,RECT,1.5).s;
    const s={i:cur,S:S_,M:tex(tc),H:tex(hc),bg:sw<sh?pbg:T[key(w,false)]}; const b0=B; B=s; L=[.22,.06]; wB=1; draw(performance.now()); c.width=sw*1.5; c.height=sh*1.5; c.getContext('2d').drawImage(cv,0,0); B=b0; gl.deleteTexture(s.M); gl.deleteTexture(s.H); });
  [cssW,cssH,cv.width,cv.height]=keep; L=keep[4]; wB=keep[5]; RECT=keep[6]; TB.set(sv); tex({data:TB,w:TW,h:TH},{t:T.trail}); draw(performance.now()); }
window.__stage = { i:()=>cur, show, snap, set p(v){ story=v; if (v>.02) snap(); if (v<.04) wake(200); } , get ok(){ return ok; }, get busy(){ return xT<1||wB<1; }, splat:(...a)=>{ splat(...a); wake(600); } };

(async()=>{ if (ok){ setup(); if (ok){ T.noise=tex(noise(),{rep:1}); TB.fill(128); T.trail=tex({data:TB,w:TW,h:TH}); } }
  cv.addEventListener('webglcontextlost',e=>{ e.preventDefault(); ok=false; root.classList.add('no-gl'); });
  ui(cur); if (!ok) root.classList.add('no-gl');
  try { await Promise.all(['700 80px Bodoni','italic 800 80px Bodoni','800 80px Jost','500 80px Bodoni'].map(f=>document.fonts.load(f,'Aä'))); } catch(_){}
  size(); RECT=freeRect(); try { await show(cur); } catch(_){ root.classList.add('no-gl'); } ready=true; root.classList.add('on'); dispatchEvent(new Event('jh:stage')); })();
})();
