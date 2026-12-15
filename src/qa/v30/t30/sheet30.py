# 第十季總表（給家長看）：iPad 截圖排成一張，下面標名稱（2026-12-08 星光工作室 Starlight Studio）
import sys,os
from PIL import Image,ImageDraw,ImageFont
D='/home/claude/w/s7_t30/qa/v30/t30/shots/'
F=ImageFont.truetype('/home/claude/w/s7_t30/font/GenSenRounded2TW-M.otf',22);FT=ImageFont.truetype('/home/claude/w/s7_t30/font/GenSenRounded2TW-M.otf',34)
items=[l.split('|') for l in open(sys.argv[1],encoding='utf-8').read().strip().split('\n')]
W,H=472,328;cols=4;pad=12;cap=34
rows=(len(items)+cols-1)//cols
out=Image.new('RGB',(cols*(W+pad)+pad,90+rows*(H+cap+pad)),'#2A2160')
d=ImageDraw.Draw(out);d.text((pad,18),'星光小冒險 3.0 第十季「星光世界之旅」整合測試總表（T30，2026-12-08，星光工作室 Starlight Studio）',font=FT,fill='#FFE7A0')
for i,(f,t) in enumerate(items):
  x=pad+(i%cols)*(W+pad);y=90+(i//cols)*(H+cap+pad)
  try:
    im=Image.open(D+f).convert('RGB');im.thumbnail((W,H));out.paste(im,(x+(W-im.width)//2,y+(H-im.height)//2))
  except Exception as e:d.text((x+10,y+10),'缺 '+f,font=F,fill='#FF8080')
  d.text((x+4,y+H+4),t,font=F,fill='#FFFFFF')
out.save(sys.argv[2],quality=84);print(sys.argv[2],out.size)
