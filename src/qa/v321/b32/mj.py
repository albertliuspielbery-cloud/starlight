import sys,os
from PIL import Image,ImageDraw
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);fs=sys.argv[4:]
I=[(os.path.basename(f)[:-4],Image.open(f).convert('RGB')) for f in fs if os.path.exists(f)]
h=max(int(i.height*w/i.width) for _,i in I);rows=-(-len(I)//cols);o=Image.new('RGB',(cols*(w+6),rows*(h+18)),'white');d=ImageDraw.Draw(o)
for n,(k,i) in enumerate(I):
    x,y=(n%cols)*(w+6),(n//cols)*(h+18);o.paste(i.resize((w,int(i.height*w/i.width)),Image.LANCZOS),(x,y+16));d.text((x+3,y+2),k,fill='black')
o.save(out);print(o.size,len(I))
