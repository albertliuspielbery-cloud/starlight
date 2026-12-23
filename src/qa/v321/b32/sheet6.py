# 其他部分總表（定版）
from PIL import Image,ImageDraw,ImageFont
import glob
D='/tmp/g33/';W=760;H=int(W*820/1180);P=14;LB=40;HD=64
F=ImageFont.truetype([f for f in glob.glob('/usr/share/fonts/**/*',recursive=True) if 'CJK' in f and f.endswith(('.ttc','.otf'))][0],26);F2=ImageFont.truetype(F.path,32)
R=[('雨林盪藤蔓','fn_vine_ipad'),('回收分類・公園','fn_recycle_park_ipad'),('回收分類・海邊','fn_recycle_beach_ipad'),('回收分類・廚房','fn_recycle_kitchen_ipad'),('回收分類・教室','fn_recycle_school_ipad'),('世界大拼圖','fn_puzzle_ipad'),('浮沉小水盆','fn_float_ipad'),('小小農場','fn_farm_ipad'),('英文動一動・貓頭鷹老師','fin_eact'),('泳池題','pool'),('小小郵差・雪村','ns_post_box_ipad'),('小小郵差・下雨','pr_post_rain_ipad')]
im=Image.new('RGB',(W*3+P*4,HD+4*(H+LB+P)+P),'#F6F1FF');d=ImageDraw.Draw(im);d.text((P,14),'星光小冒險 3.2 補齊（7.2.1）其他部分　iPad 截圖　星光工作室 2026-12-23',font=F2,fill='#3A2A6A')
for i,(t,k) in enumerate(R):
    x=P+(i%3)*(W+P);y=HD+(i//3)*(H+LB+P);d.text((x,y+2),t,font=F,fill='#5A3A9A');im.paste(Image.open(D+k+'.jpg').resize((W,H),Image.LANCZOS),(x,y+LB))
im.save('/home/claude/w/s7_b31/qa/v321/b32/B32_sheet6_others.jpg',quality=86);print(im.size)
