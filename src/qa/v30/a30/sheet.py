import sys,glob,os
from PIL import Image,ImageDraw,ImageFont
fs=sorted(glob.glob('shots/*.jpg')) if len(sys.argv)<3 else sys.argv[2:]
out=sys.argv[1] if len(sys.argv)>1 else 'sheet.jpg'
W=590;H=410;cols=3
font=ImageFont.truetype('/home/claude/w/s7_a30/font/GenSenRounded2TW-M.otf',22)
rows=(len(fs)+cols-1)//cols
sh=Image.new('RGB',(cols*W,rows*(H+30)+50),'#F4EEFF');d=ImageDraw.Draw(sh)
d.text((10,10),'星光小冒險 3.0 第十季（A30）樣張 2026-12-08 星光工作室 Starlight Studio',fill='#4A2EA8',font=font)
for i,f in enumerate(fs):
    im=Image.open(f);im.thumbnail((W-10,H));x=(i%cols)*W+5;y=50+(i//cols)*(H+30)
    sh.paste(im,(x,y+28));d.text((x,y+2),os.path.basename(f)[:-4],fill='#3A2A6A',font=font)
sh.save(out,quality=82);print(out,sh.size)
