# 樣張總表：改前／改後
from PIL import Image,ImageDraw,ImageFont
import glob
D='/tmp/g33/';W=760;H=int(W*820/1180);PAD=14;LB=40;HEAD=64
F=ImageFont.truetype([f for f in glob.glob('/usr/share/fonts/**/*',recursive=True) if 'CJK' in f and f.endswith(('.ttc','.otf'))][0],26);F2=ImageFont.truetype(F.path,32)
R=[('星光舞台（星空）','stage_night_1'),('小小郵差（晴天）','post_sun'),('動物園（小小攝影師）','zoo_0'),('腳踏車小路（晴天）','bike_sun_m'),('圖鑑・動物朋友','dex'),('故事屋・故事書','house')]
cw=W*2+PAD*3;im=Image.new('RGB',(cw*2+PAD,HEAD+3*(H+LB+PAD)+PAD),'#F6F1FF');d=ImageDraw.Draw(im)
d.text((PAD,14),'星光小冒險 3.2 補齊（7.2.1）樣張　左＝改之前，右＝改之後　iPad 實機截圖　星光工作室 2026-12-23',font=F2,fill='#3A2A6A')
for i,(t,k) in enumerate(R):
    x=(i%2)*(cw+PAD)+PAD;y=HEAD+(i//2)*(H+LB+PAD)
    d.text((x,y+2),t,font=F,fill='#5A3A9A')
    for j,p in enumerate(['old','n']):
        q=Image.open(f'{D}{p}_{k}_ipad.jpg').resize((W,H),Image.LANCZOS);im.paste(q,(x+j*(W+PAD),y+LB))
        d.rectangle([x+j*(W+PAD),y+LB,x+j*(W+PAD)+74,y+LB+36],fill='#8A84A8' if j==0 else '#F07A9C');d.text((x+j*(W+PAD)+10,y+LB+2),['改前','改後'][j],font=F,fill='#FFFFFF')
im.save('/home/claude/w/s7_b31/qa/v321/b32/B32_sheet5_samples.jpg',quality=87);print(im.size)
