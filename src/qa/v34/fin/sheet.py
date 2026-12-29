import sys
from PIL import Image,ImageDraw
out=sys.argv[1];H=int(sys.argv[2]);cols=int(sys.argv[3]);L=sys.argv[4:];ims=[]
for n in L:
    a=Image.open(next(q for q in (f'/tmp/cz/{n}.png',f'/tmp/cz/f/{n}.jpg') if __import__('os').path.exists(q))).convert('RGB');a=a.resize((round(a.width*H/a.height),H));ImageDraw.Draw(a).rectangle((0,0,6*len(n)+8,14),fill='black');ImageDraw.Draw(a).text((4,1),n,fill='yellow');ims.append(a)
rows=[ims[i:i+cols] for i in range(0,len(ims),cols)];W=max(sum(a.width+8 for a in r) for r in rows);o=Image.new('RGB',(W,(H+8)*len(rows)),'white');y=0
for r in rows:
    x=0
    for a in r:o.paste(a,(x,y));x+=a.width+8
    y+=H+8
o.save(out,quality=88);print(o.size)
