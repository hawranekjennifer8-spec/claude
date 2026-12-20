# Fotos zuschneiden/skalieren: python3 img.py
import json,os,io
from PIL import Image,ImageOps,ImageEnhance,ImageChops
import numpy as np
O='/home/claude/claude'
KJ={}
def src(k,i):
    if isinstance(i,str): return ImageOps.exif_transpose(Image.open(f'raw/{k}/{i}'))
    if k not in KJ: KJ[k]=json.load(open(f'raw/{k}/_keep.json'))
    return ImageOps.exif_transpose(Image.open(f'raw/{k}/{KJ[k][i][0]}')).convert('RGB')
def fit(im,r,oy=.5,ox=.5):
    w,h=im.size
    if w/h>r: nw=round(h*r);x=round((w-nw)*ox);return im.crop((x,0,x+nw,h))
    nh=round(w/r);y=round((h-nh)*oy);return im.crop((0,y,w,y+nh))
# k: hero=[(idx,ratio,oy,drehung)], gal=[idx oder (idx,drehung)]
S={
'azizi':dict(r=4/3,hero=[(5,.5,0),(7,.5,0),(2,.5,0),(3,.5,0)],gal=[54,53,45,6,63,64,43,61,44,14,51,60]),
'bensmann':dict(r=3/2,hero=[(3,.6,0),(9,.0,0),(2,.3,0),(45,.4,0),(46,.5,0)],gal=[7,6,5,11,14,13,4,26,47,0,17,20,15,22,1]),
'stenger':dict(r=1920/770,hero=[(2,.5,0),(1,.5,0),(3,.5,0)],gal=[15,12,14,16,17,18,19,20,21,13,9,8]),
'klarein':dict(r=4/3,hero=[(21,.5,0),(43,.5,0),(31,.5,0),(19,.5,0)],gal=[16,17,26,27,29,18,35,37,39,38,45,1,3,15,47,33]),
'moellers':dict(r=16/9,hero=[(24,.55,0),(43,.5,0),(45,.5,0),(60,.5,0)],gal=[25,11,12,19,20,70,72,55,94,97,85,49,52,109,115,117]),
'rubino':dict(r=4/3,hero=[(6,.5,0),(16,.5,0),(19,.5,0),(23,.5,0),(25,.5,0)],gal=[28,30,29,32,33,37,38,36,31,34,21,42]),
'becherer':dict(r=3/4,hero=[(4,.5,0),(3,.5,0),(8,.4,0),(1,.5,0),(2,.5,-1.2)],gal=[21,22,19,24,28,20,7,12,6,27,10]),
}
def trim_rot(im,a):
    if not a: return im
    w,h=im.size;r=im.rotate(a,Image.BICUBIC);import math
    d=math.tan(math.radians(abs(a)));return r.crop((int(h*d),int(w*d),int(w-h*d),int(h-w*d)))
D={}
for k,c in S.items():
    P=f'{O}/{k}/img';os.makedirs(P,exist_ok=True);D[k]={}
    for n,(i,oy,a) in enumerate(c['hero'],1):
        im=fit(trim_rot(src(k,i),a),c['r'],oy);W=min(1800 if c['r']>1 else 1280,im.width);im=im.resize((W,round(W/c['r'])),Image.LANCZOS);im.save(f'{P}/h{n}.webp',quality=82,method=6)
    for i in c['gal']:
        im=src(k,i);im.thumbnail((1500,1500),Image.LANCZOS);im.save(f'{P}/g{i}.webp',quality=78,method=6);D[k][i]=im.size
    h=Image.open(f'{P}/h1.webp').convert('RGB');fit(h,1200/630).resize((1200,630)).save(f'{P}/og.jpg',quality=82)
json.dump(D,open('sizes.json','w'))
# Logos, freigestellt, Originaldatei
def tl(im):
    im=im.convert('RGBA');return im.crop(im.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox())
def keyw(im):  # Weiß -> transparent
    a=np.asarray(im.convert('RGB')).astype(float);al=255-a.min(2);f=np.maximum(al,1)[...,None]/255;c=np.clip((a-255*(1-f))/f,0,255);return Image.fromarray(np.dstack([c,al]).astype('uint8'),'RGBA')
import cairosvg
L={'azizi':src('azizi','64a2f527.png'),'bensmann':src('bensmann','logo.png'),'stenger':Image.open(io.BytesIO(cairosvg.svg2png(url='raw/stenger/2c4aac6c.svg',output_width=900))),'klarein':None,'moellers':src('moellers','5d4ce668.png'),'rubino':src('rubino','7c7bc879.png'),'becherer':src('becherer','a4ee31f2.png')}
for f,u,a in json.load(open('raw/klarein/_map.json')):
    if f.endswith('svg') and f not in('0968b3d1.svg','ac6afd3b.svg'): print('klarein svg',f,u[-60:])
L['klarein']=src('klarein','29741119.png')
for k,im in L.items():
    im=im.convert('RGBA')
    if im.getchannel('A').getextrema()[0]>250: im=keyw(im)
    im=tl(im);im.thumbnail((900,400),Image.LANCZOS);im.save(f'{O}/{k}/img/logo.png',optimize=True);print(k,im.size)
    s=max(im.size);q=Image.new('RGBA',(s,s),(255,255,255,255));q.alpha_composite(im,((s-im.width)//2,(s-im.height)//2));q.resize((96,96),Image.LANCZOS).save(f'{O}/{k}/img/favicon.png')
# Echtes Eichenholz aus Becherers eigenem Foto (Tischplatte)
w=src('becherer',19);w.crop((760,130,1560,480)).save('/tmp/wood.png')
