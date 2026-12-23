import sys,subprocess,os
from PIL import Image,ImageDraw
# python3 mont.py out cols w suffix keys... ：把 raw/（或 DIR）的 svg 畫成一張
out,cols,w,sfx=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];K=sys.argv[5:];D=os.environ.get('DIR','raw')
from concurrent.futures import ThreadPoolExecutor
def r(k):
    p=f'off/_{k}_{sfx}.png';s=open(f'{D}/{k}_{sfx}.svg').read()
    import re
    def one(m):
        t=m.group(0);seen=set()
        def q(a):
            n=a.group(1)
            if n in seen:return ''
            seen.add(n);return a.group(0)
        return re.sub(r'\s([\w:-]+)="[^"]*"',q,t)
    s=re.sub(r'<[a-zA-Z][^>]*>',one,s);open(f'off/_{k}_{sfx}.svg','w').write(s);x=subprocess.run(['rsvg-convert','-w',str(w),f'off/_{k}_{sfx}.svg','-o',p],capture_output=True,text=True)
    if x.returncode:print(k,x.stderr[:200]);return Image.new('RGB',(w,w//2),'#f00')
    a=Image.open(p).convert('RGBA');b=Image.new('RGB',a.size,'#fff');b.paste(a,(0,0),a);return b
with ThreadPoolExecutor(4) as e:I=list(e.map(r,K))
h=max(i.height for i in I);o=Image.new('RGB',(cols*(w+4),-(-len(K)//cols)*(h+15)),'#fff');d=ImageDraw.Draw(o)
for i,k in enumerate(K):
    x,y=i%cols*(w+4),i//cols*(h+15);d.text((x+2,y+1),k,fill='#000');o.paste(I[i],(x,y+14))
o.save(out,quality=86);print(o.size)
