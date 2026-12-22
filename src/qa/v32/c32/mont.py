# 把大圖拼起來看（每張標 key，0.1 一格的淡格線方便對位置）：python3 mont.py OUT.jpg COLS W dir key,key…  GRID=1 畫格線
import sys,os
from PIL import Image,ImageDraw,ImageFont
out,cols,w,d,ks=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],sys.argv[5].split(',')
ft=ImageFont.truetype('/home/claude/w/s7/font/GenSenRounded2TW-M.otf',18)
ims=[Image.open(f'{d}/{k}.jpg') for k in ks];h=round(w*ims[0].height/ims[0].width);rows=-(-len(ks)//cols)
o=Image.new('RGB',(cols*(w+6),rows*(h+26)),'#FFF');dr=ImageDraw.Draw(o)
for i,(k,im) in enumerate(zip(ks,ims)):
  x,y=(i%cols)*(w+6),(i//cols)*(h+26);o.paste(im.resize((w,h),Image.LANCZOS),(x,y+24));dr.text((x+2,y+1),k,fill='#000',font=ft)
  if os.environ.get('GRID')=='1':
    for j in range(1,10):
      dr.line([(x+w*j/10,y+24),(x+w*j/10,y+24+h)],fill=(255,0,120),width=1);dr.line([(x,y+24+h*j/10),(x+w,y+24+h*j/10)],fill=(255,0,120),width=1)
o.save(out,quality=85);print(o.size)
