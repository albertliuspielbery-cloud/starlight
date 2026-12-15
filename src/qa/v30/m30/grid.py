# 在原始畫面上畫 CSS 座標格線（每 50），方便決定裁切範圍。M30 2026-12-08 星光工作室
import sys
from PIL import Image,ImageDraw,ImageFont
out=sys.argv[1];ims=[]
for f in sys.argv[2:]:
  im=Image.open(f).convert('RGB');sc=3 if im.width==1320 else 2
  im=im.resize((im.width//sc,im.height//sc));dr=ImageDraw.Draw(im)
  for x in range(0,im.width,50):dr.line([(x,0),(x,im.height)],fill=(255,0,0),width=1);dr.text((x+2,2),str(x),fill=(255,255,0))
  for y in range(0,im.height,50):dr.line([(0,y),(im.width,y)],fill=(0,255,0),width=1);dr.text((2,y+2),str(y),fill=(255,255,0))
  ims.append(im)
h=max(i.height for i in ims);S=Image.new('RGB',(sum(i.width+8 for i in ims),h),'white');x=0
for i in ims:S.paste(i,(x,0));x+=i.width+8
S.save(out,quality=85)
