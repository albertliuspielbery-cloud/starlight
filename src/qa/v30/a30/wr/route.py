# 路線：照我給的路點（照教育部筆順），每 1.5 格取一點，吸到最近的骨架點（4 格內），再化簡
import json,math,sys
SK=json.load(open('skel.json'))
def dense(wp,step=1.5):
    out=[wp[0]]
    for a,b in zip(wp,wp[1:]):
        d=math.dist(a,b);n=max(1,int(d/step))
        for k in range(1,n+1):out.append([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])
    return out
def snap(p,sk,r=4):
    best=None;bd=r
    for q in sk:
        d=math.dist(p,q)
        if d<bd:bd=d;best=q
    return list(best) if best else p
def rdp(pts,eps=.45):
    if len(pts)<3:return pts
    a,b=pts[0],pts[-1];L=math.dist(a,b) or 1e-9
    def dd(p):return abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/L
    i,m=max(((i,dd(p)) for i,p in enumerate(pts[1:-1],1)),key=lambda t:t[1])
    if m>eps:return rdp(pts[:i+1],eps)[:-1]+rdp(pts[i:],eps)
    return [a,b]
def route(ch,strokes,keep_ends=True):
    sk=SK[ch];out=[]
    for wp in strokes:
        d=dense(wp);s=[snap(p,sk) for p in d]
        if keep_ends:s[0]=wp[0];s[-1]=wp[-1]
        # 去掉重複
        t=[s[0]]
        for p in s[1:]:
            if math.dist(p,t[-1])>.3:t.append(p)
        t=rdp(t)
        out.append([[round(x,1),round(y,1)] for x,y in t])
    return out
