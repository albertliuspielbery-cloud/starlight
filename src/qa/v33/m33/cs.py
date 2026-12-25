import sys,os
from PIL import Image,ImageDraw,ImageFont
f=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',20,index=3)
out=sys.argv[1];n=int(sys.argv[2]);ks=sys.argv[3:]
W=300;H=652;R=-(-len(ks)//n)
s=Image.new('RGB',(n*(W+8),R*(H+34)),'white');d=ImageDraw.Draw(s)
for i,k in enumerate(ks):
    p='aud/'+k+'.jpg'
    if not os.path.exists(p): print('no',k);continue
    im=Image.open(p).convert('RGB').resize((W,H),Image.LANCZOS);x=(i%n)*(W+8);y=(i//n)*(H+34)
    s.paste(im,(x,y+30));d.text((x+4,y+2),k,font=f,fill='black')
s.save(out,quality=85)
