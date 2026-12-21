import sys,json,glob,os
src0=open('img.py').read();exec(src0.split('# k: hero=')[0])
# hero: (Index, y-Lage Desktop, x-Mitte Handy, y-Mitte Handy)
S={
'bodenschmiede':dict(hero=[(8,.6,.5,.5),(23,.62,.42,.5),(30,.6,.36,.5),(1,.4,.72,.5)],gal=[5,12,13,15,17,18,20,21,33,34,35,37,10,11,24,26]),
'hoftischlerei':dict(hero=[(8,.4,.45,.5),(1,.6,.5,.5),(33,.6,.5,.5),(12,.5,.5,.5)],gal=[32,34,22,23,24,17,21,9,5,7,3,14,20,35,37,2]),
'bredenbruecher':dict(hero=[(15,.6,.4,.5),(28,.6,.5,.5),(14,.5,.45,.5),(30,.6,.5,.5)],gal=[5,6,10,11,13,21,22,24,25,29,32,36,38,41,0,12]),
'gille':dict(hero=[(2,.6,.45,.5),(3,.62,.5,.5),(16,.5,.6,.5),(12,.55,.5,.5)],gal=[1,7,10,11,13,14,17,9,0,4]),
'jafliesen':dict(hero=[(7,.6,.5,.5),(5,.6,.5,.5),(6,.5,.6,.5),(0,.35,.62,.4)],gal=[17,11,21,26,27,28,29,30,12,24,25,22,10,14]),
'fliesenhasan':dict(hero=[(9,.7,.5,.5),(5,.55,.5,.5),(1,.6,.5,.5),(15,.5,.4,.5)],gal=[0,2,3,6,7,12,13,14,16,19,20,21,22,23,28,10]),
'gmgarten':dict(hero=[(10,.6,.5,.5),(29,.5,.45,.5),(11,.6,.4,.5),(26,.6,.5,.5)],gal=[3,4,13,14,15,16,19,20,21,24,27,28,31,38,39,34]),
}
D=json.load(open('sizes.json'))
for k in sys.argv[1:] or S:
    c=S[k];P=f'{O}/{k}/img';os.makedirs(P,exist_ok=True);D[k]={}
    for n,(i,y,mx,my) in enumerate(c['hero'],1):
        im=src(k,i);w,h=im.size
        f=im.copy();f.thumbnail((1900,1900),Image.LANCZOS);f.save(f'{P}/f{n}.webp',quality=80,method=6)
        d=im if w/h>1.2 else fit(im,1.55,y)
        W=min(2400,max(d.width,1900));d=d.resize((W,round(W*d.height/d.width)),Image.LANCZOS);d.save(f'{P}/h{n}.webp',quality=80,method=6)
        r=.95;cw,ch=(round(h*r),h) if w/h>r else (w,round(w/r));x=min(max(0,round(mx*w-cw/2)),w-cw);yy=min(max(0,round(my*h-ch/2)),h-ch)
        m=im.crop((x,yy,x+cw,yy+ch));m=m.resize((1170,round(1170/r)),Image.LANCZOS);m.save(f'{P}/m{n}.webp',quality=78,method=6)
        print(k,n,im.size,'Handy-Ausschnitt',round(x/w,3),round(yy/h,3),round(cw/w,3),round(ch/h,3))
    for i in c['gal']:
        im=src(k,i);im.thumbnail((1500,1500),Image.LANCZOS);im.save(f'{P}/g{i}.webp',quality=78,method=6);D[k][i]=im.size
    fit(Image.open(f'{P}/h1.webp').convert('RGB'),1200/630).resize((1200,630)).save(f'{P}/og.jpg',quality=82)
json.dump(D,open('sizes.json','w'))
def tl(im): im=im.convert('RGBA');return im.crop(im.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox())
from PIL import ImageOps
def nobg(im,tol=40):
    im=im.convert('RGBA');px=im.load();w,h=im.size;bg=px[2,2][:3]
    from collections import deque
    seen=set();q=deque([(0,0),(w-1,0),(0,h-1),(w-1,h-1)])
    while q:
        x,y=q.popleft()
        if (x,y) in seen or not(0<=x<w and 0<=y<h): continue
        seen.add((x,y));p=px[x,y]
        if sum(abs(p[c]-bg[c]) for c in range(3))>tol: continue
        px[x,y]=(0,0,0,0);q.extend([(x+1,y),(x-1,y),(x,y+1),(x,y-1)])
    return im
L={'bodenschmiede':Image.open('raw/bodenschmiede/c9f83266.png'),'hoftischlerei':Image.open('raw/hoftischlerei/6beb0842.png'),'bredenbruecher':Image.open('/tmp/lg/bred.png'),'gille':Image.open('raw/gille/2cf41f58.png'),'fliesenhasan':Image.open('raw/fliesenhasan/cb87c483.png'),'jafliesen':nobg(Image.open('/tmp/lg/ja.png')),'gmgarten':nobg(Image.open('/tmp/lg/gm.png'),60)}
BG={'bodenschmiede':(28,24,22,255),'hoftischlerei':(40,34,28,255)}
for k,im in L.items():
    if k not in S and len(sys.argv)>1 and k not in sys.argv[1:]: continue
    if sys.argv[1:] and k not in sys.argv[1:]: continue
    im=tl(im);im.save(f'{O}/{k}/img/logo.png');s=max(im.size);q=Image.new('RGBA',(s,s),BG.get(k,(255,255,255,255)));q.alpha_composite(im,((s-im.width)//2,(s-im.height)//2));q.resize((96,96),Image.LANCZOS).save(f'{O}/{k}/img/favicon.png');print(k,im.size)
