# 第四輪小修截圖（A31 2026-12-16）：進度圓點、跳格子主角
import os
from PIL import Image,ImageDraw,ImageFont
B=os.path.dirname(os.path.abspath(__file__))+'/shots/';D=B+'v/'
F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',22);FS=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',15)
H=300
def load(p):
    im=Image.open(p).convert('RGB');s=H/im.size[1];return im.resize((int(im.size[0]*s),H))
rows=[('進度圓點 iPhone 直（第61章、第65章、第55章）：小一點、半透明、貼左下角',[D+'t_train31_ㄇㄠ_ㄕㄨ_ph.jpg',D+'t_seat31_form_ph.jpg',D+'frame_ch55_ph.jpg',D+'t_seat31_who_pad.jpg']),
 ('進度圓點 iPhone 橫（seat31、ten31、pv31）：在左下角',[D+'t_seat31_who_phL.jpg',D+'t_ten31_9_2_phL.jpg']),
 ('',[D+'t_pv31_build_23_phL.jpg',D+'frame_ch55_phL.jpg']),
 ('跳格子丟沙包：iPhone 直主角整個在畫面裡；iPad、iPhone 橫',[B+'hop_bag_ph.jpg',B+'hop_num_ph.jpg',B+'hop_bag.jpg',B+'hop_bag_phL.jpg'])]
W=1900;y0=50;img=Image.new('RGB',(W,y0+len(rows)*(H+34)+10),'#F4F0FA');d=ImageDraw.Draw(img)
d.text((16,10),'3.1 第四輪小修（A31，2026-12-16）',fill='#3A2A6A',font=F)
for i,(lab,ps) in enumerate(rows):
    y=y0+i*(H+34);d.text((16,y),lab,fill='#3A2A6A',font=FS);x=16;y+=22
    for p in ps:
        if not os.path.exists(p):print('沒有',p);continue
        im=load(p);img.paste(im,(x,y));x+=im.size[0]+10
out=D+'A31_fix_board4.jpg';img.save(out,quality=80);print(out,img.size)
