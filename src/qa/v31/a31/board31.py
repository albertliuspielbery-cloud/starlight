# 審查修正截圖總表（A31 2026-12-15）：每一列＝一個畫面，左到右 iPad 橫、iPhone 直、iPhone 橫
import os,sys
from PIL import Image,ImageDraw,ImageFont
D=os.path.dirname(os.path.abspath(__file__))+'/shots/v/'
R2=os.path.dirname(os.path.abspath(__file__))+'/shots/r2/'
F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',22)
FS=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',15)
H=210
def load(p,w=None):
    if not p or not os.path.exists(p):return None
    im=Image.open(p).convert('RGB');s=H/im.size[1] if im.size[1]>150 else 1.0;return im.resize((max(1,int(im.size[0]*s)),max(1,int(im.size[1]*s))))
def board(rows,out,title):
    W=1500;y0=50;img=Image.new('RGB',(W,y0+len(rows)*(H+34)+10),'#F4F0FA');d=ImageDraw.Draw(img)
    d.text((16,10),title,fill='#3A2A6A',font=F)
    for i,(lab,ps) in enumerate(rows):
        y=y0+i*(H+34);d.text((16,y),lab,fill='#3A2A6A',font=FS);x=16;y+=22
        for p in ps:
            im=load(p)
            if im is None:continue
            img.paste(im,(x,y));x+=im.size[0]+10
    img.save(out,quality=78);print(out,img.size)
def three(n,after=False):
    s='_after' if after else ''
    return [D+n+s+'_pad.jpg',D+n+s+'_ph.jpg',D+n+s+'_phL.jpg']
T=[('train31 選圖卡（答完，▶ 在左下）',three('t_train31_ㄇㄠ_ㄕㄨ',True)),('ten31 數字鈕（答完）',three('t_ten31_9_2',True)),
   ('pv31:ten 十格框、方塊',three('t_pv31_ten')),('pv31:build 十條和一塊',three('t_pv31_build_23')),('seat31:form 隊形',three('t_seat31_form')),
   ('seat31:who 座位表（不透明、排號清楚、4 欄）',three('t_seat31_who')),('seat31 第61章 bands61 場景',three('seat_lv1')),
   ('tally31:paint 顏料罐',three('t_tally31_paint')),('tally31:beat 拍手、踏腳',three('t_tally31_beat')),('clk31 長針鈕',three('t_clk31_10')),
   ('order31:paint 新順序',three('t_order31_paint')),('ph31:p 一個目標字母',three('t_ph31_p'))]
O=[('第64章章末：得到小倉鼠豆豆',three('end64_pet')),('上方列（iPhone 直：寶石 200／1234、大寶石 0／24）',[D+'hud_stage_ph.jpg',D+'hud_stage_big_ph.jpg',D+'hud_world_ph.jpg',D+'hud_world_big_ph.jpg']),
   ('跳格子：格子清楚、都在地面上',three('hop_num')),('小小廚師選單',three('chef_menu')),('寶石袋',three('bag_open')),
   ('框景不放在題目列（第55章、第53章）',[D+'frame_ch55_pad.jpg',D+'frame_ch55_ph.jpg',D+'frame_ch55_phL.jpg',D+'frame_ch53_ph.jpg']),
   ('第65章結局頁、季完結',[D+'fin_story0_phL.jpg',D+'fin65_c_pad.jpg',D+'fin65_c_ph.jpg',D+'fin65_c_phL.jpg']),
   ('存錢小豬關掉（我的家）、家長設定說明、重開回到第46章',[R2+'home_pigoff.jpg',R2+'parent_gem31_65.jpg',R2+'reopen_ch46_nocache.jpg'])]
board(T,D+'A31_fix_board1.jpg','3.1 審查修正（A31）：新題型　左 iPad 橫｜中 iPhone 直｜右 iPhone 橫')
board(O,D+'A31_fix_board2.jpg','3.1 審查修正（A31）：其他畫面')
