# 3.1 收尾截圖總表（A31 2026-12-16）：跳格子 iPhone 橫放、ten31 答完、題號進度圓點
import os
from PIL import Image,ImageDraw,ImageFont
B=os.path.dirname(os.path.abspath(__file__))+'/shots/';D=B+'v/'
F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',22);FS=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',15)
H=230
def load(p):
    if not os.path.exists(p):print('沒有',p);return None
    im=Image.open(p).convert('RGB');s=H/im.size[1];return im.resize((int(im.size[0]*s),H))
rows=[('跳格子 iPhone 橫放：照數字跳／丟沙包（格子橫排，每格 48×56）',[B+'hop_num_phL.jpg',B+'hop_bag_phL.jpg']),
 ('跳格子 iPhone 橫放：拼注音；iPad 橫、iPhone 直（不變）',[B+'hop_pin_phL.jpg',B+'hop_num.jpg',B+'hop_num_ph.jpg']),
 ('ten31 答完（iPhone 橫：數字鈕移到右邊，圓點 44px）',[D+'t_ten31_9_2_after_phL.jpg',D+'t_ten31_9_2_after_pad.jpg',D+'t_ten31_9_2_after_ph.jpg']),
 ('題號進度圓點（第 51～65 章：深色圓角底、靠左下角）',[D+'frame_ch55_pad.jpg',D+'frame_ch55_ph.jpg',D+'frame_ch53_phL.jpg']),
 ('題號進度圓點（第 61～65 章題型）',[D+'t_seat31_form_pad.jpg',D+'t_seat31_form_ph.jpg',D+'t_seat31_form_phL.jpg'])]
W=1700;y0=50;img=Image.new('RGB',(W,y0+len(rows)*(H+34)+10),'#F4F0FA');d=ImageDraw.Draw(img)
d.text((16,10),'3.1 收尾（A31，2026-12-16）',fill='#3A2A6A',font=F)
for i,(lab,ps) in enumerate(rows):
    y=y0+i*(H+34);d.text((16,y),lab,fill='#3A2A6A',font=FS);x=16;y+=22
    for p in ps:
        im=load(p)
        if im is None:continue
        img.paste(im,(x,y));x+=im.size[0]+10
out=D+'A31_fix_board3.jpg';img.save(out,quality=78);print(out,img.size)
