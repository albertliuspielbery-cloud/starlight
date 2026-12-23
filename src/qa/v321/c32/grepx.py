# 靜態找十字：在原始碼裡找十二點十字路徑、兩條交叉線、兩個同色長方形（全部檔案）
import re,glob
N=r'(?:-?[\d.]+|\$\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\})'
P12=re.compile(r'd="M\s*'+N+r'[ ,]+'+N+r'\s*(?:[hvHV]\s*-?'+N+r'\s*){9,13}[Zz]?"')
LN=re.compile(r'M\s*'+N+r'[ ,]+'+N+r'\s*([hvHV])\s*'+N+r'\s*M\s*'+N+r'[ ,]+'+N+r'\s*([hvHV])\s*'+N)
LL=re.compile(r'M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*[Ll]\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*[Ll]\s*(-?[\d.]+)[ ,]+(-?[\d.]+)')
RC=re.compile(r'<rect x="('+N+r')" y="('+N+r')" width="('+N+r')" height="('+N+r')"[^>]*?fill="([^"]+)"[^>]*/>\s*<rect x="('+N+r')" y="('+N+r')" width="('+N+r')" height="('+N+r')"[^>]*?fill="([^"]+)"')
RF=re.compile(r"R\((-?[\d.]+),(-?[\d.]+),([\d.]+),([\d.]+),('[^']+'|\w+)[^)]*\)\s*\+\s*R\((-?[\d.]+),(-?[\d.]+),([\d.]+),([\d.]+),('[^']+'|\w+)")
def num(a):
    try:return [float(x) for x in a]
    except: return None
for f in ['base/index.html']+sorted(glob.glob('patches/*.py'))+sorted(glob.glob('mods/*.js')):
    for i,l in enumerate(open(f,encoding='utf-8',errors='ignore'),1):
        H=[]
        for m in P12.finditer(l):H.append(('P12',m))
        for m in LN.finditer(l):
            if m[1].lower()!=m[2].lower():H.append(('LN',m))
        for re_,t in ((RC,'RC'),(RF,'RF')):
            for m in re_.finditer(l):
                if m[5]!=m[10]:continue
                v=num(m.group(1,2,3,4,6,7,8,9))
                if v:
                    a,b=v[:4],v[4:];s=max(a[2:])
                    if abs(a[0]+a[2]/2-b[0]-b[2]/2)<.14*s and abs(a[1]+a[3]/2-b[1]-b[3]/2)<.14*s and (a[2]-a[3])*(b[2]-b[3])<0 and .6<max(b[2:])/s<1.7:H.append((t,m))
                else:H.append((t+'?',m)) if m[3]!=m[8] and '{' in m[0] and False else None
        for t,m in H:
            a=max(0,m.start()-60);print(f'{f}:{i} {t} | {l[a:m.end()+70].strip()}')
