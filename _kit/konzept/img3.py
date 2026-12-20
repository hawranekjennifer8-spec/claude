import sys,json,glob,os
src0=open('img.py').read();exec(src0.split('# k: hero=')[0])
# hero: (Index, y-Lage Desktop, x-Mitte Handy, y-Mitte Handy)
S={
'ehrath':dict(hero=[(22,.5,.45,.5),(31,.6,.5,.5),(15,.45,.55,.5),(14,.6,.5,.5)],gal=[12,11,18,24,8,5,9,29,30,46,27,0,17,16,28]),
'gerspacher':dict(hero=[(9,.5,.66,.5),(7,.5,.4,.5),(4,.5,.5,.5),(8,.45,.5,.5)],gal=[6,34,37,38,36,28,42,22,5,10,40,18]),
'straube':dict(hero=[(0,.62,.5,.6),(3,.5,.5,.5),(2,.5,.45,.5),(14,.25,.5,.45)],gal=[7,1,6,12,9,8,11,10,13,4]),
'markowski':dict(hero=[(26,.55,.5,.5),(34,.6,.62,.5),(42,.5,.55,.5),(33,.5,.55,.5)],gal=[4,3,6,27,9,38,45,29,43,11,5,47,39]),
'koelnkamine':dict(hero=[(11,.62,.48,.5),(7,.6,.45,.5),(23,.6,.45,.5),(33,.7,.55,.5)],gal=[2,9,18,8,20,10,16,24,26,25,15,44,45]),
'robertas':dict(hero=[(22,.5,.28,.5),(20,.5,.6,.5),(15,.55,.5,.5),(19,.55,.4,.5)],gal=[12,13,4,17,3,5,8,18,16,25,2,10,33]),
'ferataj':dict(hero=[(0,.6,.5,.5),(2,.75,.45,.55),(40,.5,.5,.5),(15,.6,.55,.5)],gal=[5,13,21,17,43,1,36,42,25]),
}
D=json.load(open('sizes.json'))
for k in sys.argv[1:] or S:
    c=S[k];P=f'{O}/{k}/img';os.makedirs(P,exist_ok=True);D[k]={}
    for n,(i,y,mx,my) in enumerate(c['hero'],1):
        im=src(k,i);w,h=im.size
        f=im.copy();f.thumbnail((1900,1900),Image.LANCZOS);f.save(f'{P}/f{n}.webp',quality=80,method=6)
        d=im if w/h>1.2 else fit(im,1.55,{3:.42,14:.33}.get(i,.4))
        W=min(2400,max(d.width,1900));d=d.resize((W,round(W*d.height/d.width)),Image.LANCZOS);d.save(f'{P}/h{n}.webp',quality=80,method=6)
        r=.95;cw,ch=(round(h*r),h) if w/h>r else (w,round(w/r));x=min(max(0,round(mx*w-cw/2)),w-cw);yy=min(max(0,round(my*h-ch/2)),h-ch)
        m=im.crop((x,yy,x+cw,yy+ch));m=m.resize((1170,round(1170/r)),Image.LANCZOS);m.save(f'{P}/m{n}.webp',quality=78,method=6)
        print(k,n,im.size,'Handy-Ausschnitt',round(x/w,3),round(yy/h,3),round(cw/w,3),round(ch/h,3))
    for i in c['gal']:
        im=src(k,i);im.thumbnail((1500,1500),Image.LANCZOS);im.save(f'{P}/g{i}.webp',quality=78,method=6);D[k][i]=im.size
    fit(Image.open(f'{P}/h1.webp').convert('RGB'),1200/630).resize((1200,630)).save(f'{P}/og.jpg',quality=82)
json.dump(D,open('sizes.json','w'))
def tl(im): im=im.convert('RGBA');return im.crop(im.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox())
def koeln():
    im=Image.open('raw/koelnkamine/99be2c3a.jpg').convert('RGB');return im
L={'ehrath':'raw/ehrath/cf6a7722.png','gerspacher':'lg_gersp.png','straube':'raw/straube/c1aa0bae.png','markowski':'raw/markowski/4ef64d8b.png','robertas':'raw/robertas/ad7bf52e.png','ferataj':'raw/ferataj/6fabb2e8.png'}
for k,f in L.items():
    im=tl(Image.open(f));im.save(f'{O}/{k}/img/logo.png');s=max(im.size);q=Image.new('RGBA',(s,s),{'gerspacher':(42,26,22,255),'straube':(33,27,0,255)}.get(k,(255,255,255,255)));q.alpha_composite(im,((s-im.width)//2,(s-im.height)//2));q.resize((96,96),Image.LANCZOS).save(f'{O}/{k}/img/favicon.png');print(k,im.size)
koeln().crop((700,0,1956,640)).save('/tmp/kk.png')
