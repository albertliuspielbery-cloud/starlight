# 第九季題型用的簡化大洲輪廓（2026-11-28 星光工作室 Starlight Studio）
# 來源：qa/globe/geo.json（Natural Earth 1:110m，公有領域；台灣 1:50m），解碼後每洲各自展開經度、簡化、丟掉太小的島。
# 輸出 dev/geo9.json：{cont:{k:[[lon*2,lat*2,...],...]}, tw:[...]}，經緯度乘 2 取整（0.5 度）。
import json,math,sys
H='/home/claude/w/s7_s9types/'
G=json.load(open(H+'qa/globe/geo.json'))
AL='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
def decode(s,q):
    out=[]
    for part in s.split(' '):
        v=[];n=0;sh=0
        for ch in part:
            c=AL.index(ch);n+=(c&31)*(2**sh);sh+=5
            if not (c&32):
                v.append(-(n+1)/2 if n%2 else n/2);n=0;sh=0
        m=len(v)//2;x=y=0;pts=[]
        for i in range(m):
            x+=v[2*i];y+=v[2*i+1];pts.append((x/q,y/q))
        if m>=3:out.append(pts)
    return out
CEN={'as':95,'eu':18,'af':20,'na':260,'sa':300,'oc':150,'an':0}
def unwrap(r,c):
    o=[];x0=None
    for lon,lat in r:
        x=lon
        if x0 is None:
            while x-c>180:x-=360
            while x-c<-180:x+=360
        else:
            while x-x0>180:x-=360
            while x-x0<-180:x+=360
        x0=x;o.append((x,lat))
    return o
def area(r):
    a=0
    for i in range(len(r)):
        x1,y1=r[i];x2,y2=r[(i+1)%len(r)];a+=x1*y2-x2*y1
    return abs(a)/2
def dp(pts,eps):
    if len(pts)<3:return pts
    def rec(a,b):
        (x1,y1),(x2,y2)=pts[a],pts[b];dx,dy=x2-x1,y2-y1;L=math.hypot(dx,dy) or 1e-9
        mi=-1;md=0
        for i in range(a+1,b):
            x,y=pts[i];d=abs(dy*x-dx*y+x2*y1-y2*x1)/L
            if d>md:md=d;mi=i
        if md>eps:return rec(a,mi)[:-1]+rec(mi,b)
        return [pts[a],pts[b]]
    # 環：從最遠兩點切成兩段
    n=len(pts);far=max(range(n),key=lambda i:(pts[i][0]-pts[0][0])**2+(pts[i][1]-pts[0][1])**2)
    A=rec(0,far);B=rec(far,n-1) if far<n-1 else [pts[far]]
    return A[:-1]+B
eps=float(sys.argv[1]) if len(sys.argv)>1 else .7
MINA={'as':1.5,'eu':1.2,'af':1.5,'na':2,'sa':1.5,'oc':1.2,'an':4}
out={'cont':{},'tw':None}
for k,c in CEN.items():
    rings=decode(G['cont'][k],G['q']);keep=[]
    for r in rings:
        u=unwrap(r,c)
        if k=='an':
            u=[(x,max(y,-89.5)) for x,y in u]
        if area(u)<MINA[k]:continue
        s=dp(u,eps if area(u)>40 else eps*.6)
        if len(s)<4:continue
        keep.append(s)
    keep.sort(key=lambda r:-area(r))
    out['cont'][k]=[[v for p in r for v in (round(p[0]*2),round(p[1]*2))] for r in keep]
    print(k,len(rings),'->',len(keep),sum(len(r) for r in keep),'pts',file=sys.stderr)
# 南極洲在平面地圖上畫成一條帶子：每 5 度經度取最北的緯度（-26～350）
allp=[(lon%360,lat) for r in decode(G['cont']['an'],G['q']) for lon,lat in r]
band=[]
for x in range(-26,351,5):
    xs=[lat for lon,lat in allp if min(abs(lon-x%360),360-abs(lon-x%360))<=4]
    band.append(round(max(xs)*2) if xs else -140)
out['anb']=band
# 台灣（1:50m）
g=G['ctry']['tw'];tr=decode(g['r'],g['q']);tr.sort(key=lambda r:-area(r));t=dp(tr[0],.05)
out['tw']=[v for p in t for v in (round(p[0]*20)/20,round(p[1]*20)/20)]
print('tw',len(t),file=sys.stderr)
json.dump(out,open(H+'dev/geo9.json','w'),separators=(',',':'))
print(len(json.dumps(out,separators=(',',':'))),'bytes',file=sys.stderr)
