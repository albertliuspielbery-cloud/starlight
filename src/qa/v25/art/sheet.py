import sys,glob,os
from PIL import Image,ImageDraw,ImageFont
# python3 sheet.py out.jpg cols thumbW files...
out=sys.argv[1];cols=int(sys.argv[2]);tw=int(sys.argv[3]);files=sys.argv[4:]
ims=[]
for f in files:
    im=Image.open(f).convert('RGB');th=int(im.height*tw/im.width);ims.append((os.path.basename(f).rsplit('.',1)[0],im.resize((tw,th))))
th=max(i[1].height for i in ims);rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(cols*tw,rows*(th+18)),'white');d=ImageDraw.Draw(S)
try: font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13)
except: font=None
for k,(n,im) in enumerate(ims):
    x=(k%cols)*tw;y=(k//cols)*(th+18);S.paste(im,(x,y+18));d.text((x+4,y+2),n,fill='black',font=font)
S.save(out,quality=78)
