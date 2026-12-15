# 把遊戲字型的字畫在 0～100 格上（注音：粉圓，1 格＝11.5 字型單位，外框置中 50,50），輸出 png 和骨架點
import sys,json
from PIL import Image,ImageDraw,ImageFont
from fontTools.ttLib import TTFont
import numpy as np
from skimage.morphology import skeletonize
F='/home/claude/w/s7_a30/font/Huninn.ttf'
tt=TTFont(F);upm=tt['head'].unitsPerEm
S=8 # px per grid unit
def render(ch,unit=11.5):
    size=int(upm/unit*S)  # font px so that 11.5 units = 1 grid = S px
    font=ImageFont.truetype(F,size)
    im=Image.new('L',(100*S,100*S),0);d=ImageDraw.Draw(im)
    bb=d.textbbox((0,0),ch,font=font)
    w,h=bb[2]-bb[0],bb[3]-bb[1]
    x=50*S-w/2-bb[0];y=50*S-h/2-bb[1]
    d.text((x,y),ch,fill=255,font=font)
    return im
out={}
for ch in sys.argv[1:]:
    im=render(ch);a=np.array(im)>128
    sk=skeletonize(a)
    ys,xs=np.nonzero(sk)
    out[ch]=[[round(x/S,1),round(y/S,1)] for x,y in zip(xs,ys)]
    # 圖：字形淡色＋骨架紅＋格線（每 10）
    rgb=Image.merge('RGB',[im.point(lambda v:255-v*0.5)]*3)
    d=ImageDraw.Draw(rgb)
    for k in range(0,101,10):
        d.line([(k*S,0),(k*S,100*S)],fill=(200,220,255));d.line([(0,k*S),(100*S,k*S)],fill=(200,220,255))
        d.text((k*S+2,2),str(k),fill=(0,0,200));d.text((2,k*S+2),str(k),fill=(0,0,200))
    for x,y in zip(xs,ys):d.point((x,y),fill=(255,0,0))
    rgb.save(f'g_{ord(ch):x}.png')
json.dump(out,open('skel.json','w'))
print('ok',list(out))
