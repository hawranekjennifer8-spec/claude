# Schiefe Fotos finden und begradigen: Neigung + stürzende Linien aus senkrechten Kanten (LSD), Korrektur per Perspektive
import cv2,numpy as np,json,sys
from PIL import Image
def measure(im):
    g=np.asarray(im.convert('L'));h,w=g.shape;s=1000/max(h,w)
    g=cv2.resize(g,(int(w*s),int(h*s)),interpolation=cv2.INTER_AREA);H,W=g.shape
    L=cv2.createLineSegmentDetector(0).detect(g)[0]
    if L is None: return None
    X=[];Y=[];Wt=[]
    for x1,y1,x2,y2 in L.reshape(-1,4):
        dx,dy=x2-x1,y2-y1;ln=np.hypot(dx,dy)
        if ln<H*.06: continue
        if dy<0: dx,dy=-dx,-dy
        ang=np.degrees(np.arctan2(-dx,dy))  # >0: oben nach rechts geneigt (top x - bottom x)
        # top x minus bottom x: bottom = larger y
        ang=np.degrees(np.arctan2((x1 if y1<y2 else x2)-(x2 if y1<y2 else x1),abs(dy)))
        if abs(ang)>14: continue
        X.append(((x1+x2)/2-W/2)/W);Y.append(ang);Wt.append(ln)
    if len(X)<6 or sum(Wt)<H*1.2: return None
    X,Y,Wt=map(np.array,(X,Y,Wt))
    for _ in range(3):
        A=np.c_[np.ones_like(X),X]*np.sqrt(Wt)[:,None];c=np.linalg.lstsq(A,Y*np.sqrt(Wt),rcond=None)[0]
        r=np.abs(Y-(c[0]+c[1]*X));k=r<max(1.2,np.percentile(r,70))
        X,Y,Wt=X[k],Y[k],Wt[k]
        if len(X)<6: return None
    return float(c[0]),float(c[1]),int(len(X)),float(Wt.sum()/H)
def fix(im,a,b,kb=1.0):
    W,H=im.size;tL=-H*np.tan(np.radians(a-kb*b/2));tR=-H*np.tan(np.radians(a+kb*b/2))
    src=np.float32([[0,0],[W,0],[W,H],[0,H]]);dst=np.float32([[tL,0],[W+tR,0],[W,H],[0,H]])
    M=cv2.getPerspectiveTransform(src,dst);ar=np.asarray(im.convert('RGB'))
    o=cv2.warpPerspective(ar,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT)
    x0=int(np.ceil(max(0,tL)))+2;x1=int(np.floor(min(W,W+tR)))-2
    # Höhe so beschneiden, dass das Seitenverhältnis bleibt
    return Image.fromarray(o[:,x0:x1])
