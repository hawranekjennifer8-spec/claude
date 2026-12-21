import sys,json,glob,os
src0=open('img.py').read();exec(src0.split('# k: hero=')[0])
# GERADE: schiefe Fotos begradigen (gerade/fix.json)
from gerade import fix as _fix
_F=json.load(open('gerade/fix.json'));_src=src
def src(k,i):
    im=_src(k,i);f=_F.get(f'{k}:{i}')
    return _fix(im,*f) if f and not isinstance(i,str) else im

# hero: (Index, y-Lage Desktop, x-Mitte Handy, y-Mitte Handy)
S={
'werkstatt52':dict(hero=[(87,.55,.5,.5),(27,.5,.5,.5),(34,.5,.5,.5),(36,.5,.5,.5)],gal=[0,2,3,5,7,8,10,12,13,14,16,19,22,24,30,32,33,35,37,38,23,28]),
'gruenbau':dict(hero=[(5,.6,.5,.5),(4,.55,.5,.5),(13,.55,.5,.5),(0,.5,.4,.5)],gal=[2,3,7,9,10,11,14,20,22,23,24,25,30,32,36,37,39,40,41]),
'knofe':dict(hero=[(2,.6,.55,.5),(0,.5,.5,.5),(3,.5,.5,.5),(1,.5,.5,.5)],gal=[4,5,7,8,10,11]),
'krenz':dict(hero=[(2,.55,.5,.5),(8,.5,.45,.5),(24,.5,.45,.5),(42,.45,.5,.45)],gal=[6,7,9,10,18,19,21,23,28,31,36,45,47,3,11,25,46,44]),
'hagemann':dict(hero=[(0,.5,.4,.5),(1,.5,.5,.5),(8,.5,.25,.5)],gal=[13,14,15,16,17,18,19,20,21,22,23,25,26,27,30,34,35,37,38,40,41,42,43,45,46,47]),
'borowiec':dict(hero=[(0,.5,.5,.5),(1,.5,.5,.5),(2,.5,.5,.5),(3,.5,.5,.5)],gal=[7,8,9,10,11,13,14,15,17,19,20,21,22,23,24,25,27,29,31,36,37,38,39]),
'neher':dict(hero=[(10,.5,.5,.5),(9,.5,.5,.5),(5,.5,.5,.5),(0,.45,.5,.45)],gal=[1,2,3,4,6,7,8,11,12,14,16,17,18,19,20,21,22,23,25,26,28,29]),
'wenzel':dict(hero=[(0,.5,.5,.5),(7,.45,.5,.45),(13,.55,.5,.5),(3,.4,.5,.4)],gal=[1,4,5,6,8,10,11,12,14,26,28,29,30,32,33,34,36,37,38]),
'swh':dict(hero=[(0,.6,.5,.5),(1,.55,.5,.5),(10,.55,.5,.5),(2,.55,.5,.5)],gal=[3,5,6,8,9,11,13,14,16,17,18,19,20,22,24,28,29,30,32,33]),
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
L={'werkstatt52':Image.open('/tmp/lg5/w52.png'),'gruenbau':nobg(Image.open('raw/gruenbau/4fdb865f.png').resize((400,90),Image.LANCZOS),40),'knofe':Image.open('raw/knofe/d462e7c5.png'),'krenz':Image.open('raw/krenz/a6450cb4.jpg').crop((284,143,596,246)).resize((624,206),Image.LANCZOS),'hagemann':Image.open('raw/hagemann/ec155183.jpg').resize((471,180),Image.LANCZOS),'borowiec':Image.open('raw/borowiec/192a7f6f.jpg'),'swh':Image.open('raw/swh/eb4700c0.png'),'neher':Image.open('raw/neher/e9c52f7b.png'),'wenzel':nobg(Image.open('/tmp/lg5/wenzel.png').convert('RGB'),40)}
BG={}
for k,im in L.items():
    if k not in S and len(sys.argv)>1 and k not in sys.argv[1:]: continue
    if sys.argv[1:] and k not in sys.argv[1:]: continue
    im=tl(im);im.save(f'{O}/{k}/img/logo.png');s=max(im.size);q=Image.new('RGBA',(s,s),BG.get(k,(255,255,255,255)));q.alpha_composite(im,((s-im.width)//2,(s-im.height)//2));q.resize((96,96),Image.LANCZOS).save(f'{O}/{k}/img/favicon.png');print(k,im.size)
