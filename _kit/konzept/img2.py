import sys,re,json,io,os
from PIL import Image,ImageOps
src0=open('img.py').read();exec(src0.split('# k: hero=')[0])
def trim(im,b): w,h=im.size;return im.crop((int(b[0]*w),int(b[1]*h),int(b[2]*w),int(b[3]*h)))
S={
'wohnkamine':dict(r=3/4,hero=[(10,.5),(16,.5),(14,.5),(17,.5),(13,.5)],gal=[0,8,11,12,18,2,6,15,36,43,38,47,44,41,5]),
'balz':dict(r=3/2,hero=[(32,.5),(38,.5),(37,.5),(41,.5)],gal=[6,26,34,35,36,23,21,19,13,16,40,45,43,33,10,5]),
'hormuth':dict(r=3/4,hero=[(38,.5),(1,.4),(45,.5),(39,.5),(10,.5)],gal=[0,40,47,14,4,15,17,44,43,12,20,34,37,11,18,19,36,32]),
'likos':dict(r=3/4,hero=[(14,.4),(44,.5),(41,.5),(9,.5),(45,.4)],gal=[3,8,4,13,1,42,43,28,35,37,10,23,16,11,25,7]),
'ebert':dict(r=4/3,hero=[(29,.5),(5,.5),(26,.5),(45,.5)],gal=[14,16,19,21,17,40,39,41,30,13,9,20,28,8,22,37,11,12,34]),
'baugest':dict(r=4/3,hero=[(18,.5),(31,.5),(21,.5),(11,.5)],gal=[11,29,19,22,4,7,6,33,46,40,1,2,17,47,16,36,39,34,30]),
'benninghaus':dict(r=4/3,hero=[(20,.5),(41,.5),(24,.6),(35,.5),(39,.5)],gal=[10,30,31,34,38,33,32,40,23,43,42]),
'utlu':dict(r=4/3,hero=[(1,.5,(.06,.0,.94,.88)),(26,.75),(6,.4),(4,.5)],gal=[17,40,34,0,29,35,38,32,11,7,15,10,42,18,39,47,9,8]),
'mobilack':dict(r=3/2,hero=[(24,.5),(14,.5),(9,.5),(35,.5)],gal=[26,11,42,19,31,37,38,34,16,28,20,23,15,12,22]),
}
D=json.load(open('sizes.json'))
for k,c in S.items():
    P=f'{O}/{k}/img';os.makedirs(P,exist_ok=True);D[k]={}
    for n,q in enumerate(c['hero'],1):
        im=src(k,q[0]);im=trim(im,q[2]) if len(q)>2 else im
        im=fit(im,c['r'],q[1]);W=min(1800 if c['r']>1 else 1280,im.width);im=im.resize((W,round(W/c['r'])),Image.LANCZOS);im.save(f'{P}/h{n}.webp',quality=82,method=6)
    for i in c['gal']:
        im=src(k,i);im.thumbnail((1500,1500),Image.LANCZOS);im.save(f'{P}/g{i}.webp',quality=78,method=6);D[k][i]=im.size
    fit(Image.open(f'{P}/h1.webp').convert('RGB'),1200/630).resize((1200,630)).save(f'{P}/og.jpg',quality=82)
json.dump(D,open('sizes.json','w'))
def tl(im): im=im.convert('RGBA');return im.crop(im.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox())
D;h5=src('hormuth',5);h5.crop((0,0,1100,500)).save('/tmp/h5.png')
L={'wohnkamine':'ecc829e7','balz':'1d2a4aa1','likos':'dcd77b5c','ebert':'228355d4','baugest':'b87e89fa','benninghaus':'5c3efd35','utlu':'47246262','mobilack':'658bffd9','hormuth':'16877083'}
import glob
for k,f in L.items():
    im=tl(Image.open(glob.glob(f'raw/{k}/{f}.*')[0]));im.thumbnail((900,400),Image.LANCZOS);im.save(f'{O}/{k}/img/logo.png',optimize=True);print(k,im.size)
    s=max(im.size);q=Image.new('RGBA',(s,s),(40,40,44,255) if k in('balz','benninghaus') else (255,255,255,255));q.alpha_composite(im,((s-im.width)//2,(s-im.height)//2));q.resize((96,96),Image.LANCZOS).save(f'{O}/{k}/img/favicon.png')
# echter Sandstein von Balz als Platte
src('balz',33).crop((0,0,10,10));src('balz',40).save('/tmp/b40.png');src('balz',44).save('/tmp/b44.png')
