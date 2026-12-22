# C32 收尾小總表：每章 左＝改之前、右＝現在（iPad）＋iPhone 直放現在；下面是故事頁和分場景
from PIL import Image,ImageDraw,ImageFont
import os
F='/home/claude/w/s7/font/GenSenRounded2TW-M.otf';ft=ImageFont.truetype(F,34);fs=ImageFont.truetype(F,21);fx=ImageFont.truetype(F,18)
RV='/home/claude/w/s7_rv32/qa/v32/rv/r3/s/sc%02d_ipad.jpg'
P=14;W=2200;o=Image.new('RGB',(W,6000),'#F6F0E6');d=ImageDraw.Draw(o)
d.text((P,14),'星光小冒險 3.2　第 1～50 章場景　最後收尾（左＝改之前，中＝現在 iPad，右＝現在 iPhone 直放）',fill='#3A2A5A',font=ft)
d.text((P,60),'2026-12-22　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）',fill='#6A5A7A',font=fx);y=94
L=[(1,'第 1 章：樹幹棕色、樹葉和草地綠色'),(2,'第 2 章：湖水藍、岸邊草地綠、小房子彩色'),(5,'第 5 章：草地從薄荷綠換成草地綠'),(8,'第 8 章：松樹從藍色換成綠色'),(15,'第 15 章：草地綠、屋頂珊瑚紅'),(26,'第 26 章：花種在花盆裡'),
 (38,'第 38 章：蘑菇移到草地；iPhone 人物不站在溪裡'),(17,'第 17 章：車子紅燈、公車停線後；人物站人行道'),(31,'第 31 章：沙發離開窗戶'),(39,'第 39 章：桌子離開窗戶'),(11,'第 11 章：人物站人行道'),(49,'第 49 章：人物站草地')]
w,h=430,299;pw=138;CW=2*w+pw+2*6;gx=2
for i,(c,t) in enumerate(L):
    x=P+i%gx*(CW+30);yy=y+i//gx*(h+34);d.text((x,yy),t,fill='#3A2A5A',font=fs);yy+=28
    b=RV%c
    if c in(17,31,39) and os.path.exists(f'shots2/c{c}_before.jpg') and False:b=''
    o.paste(Image.open(b).resize((w,h),Image.LANCZOS),(x,yy));o.paste(Image.open(f'shots2/c{c}_after.jpg').resize((w,h),Image.LANCZOS),(x+w+6,yy));o.paste(Image.open(f'shots2/c{c}_after_ph.jpg').resize((pw,h),Image.LANCZOS),(x+2*w+12,yy))
y+=-(-len(L)//gx)*(h+34)+10
d.text((P,y),'故事頁：人物本來站在營火、溪水、馬路、自行車道上（上排改之前，下排現在）',fill='#3A2A5A',font=fs);y+=30
S=[('40_4','st4'),('40_6','st4'),('38_5','st3'),('17_5','st2'),('25_6','st2'),('11_4','st2'),('46_1','st5'),('47_3','st2'),('49_6','st2')];q=(W-P)//len(S)-P
for k in (0,1):
    for i,(n,dr) in enumerate(S):o.paste(Image.open(f'{"st" if k==0 else dr}/s{n}.jpg').resize((q,q),Image.LANCZOS),(P+i*(q+P),y))
    y+=q+8
y+=8;d.text((P,y),'故事分場景（上排改之前，下排現在）：捷運長椅離開排隊箭頭、茶几離開窗戶、木頭椅離營火遠一點、洗衣機和花盆離開陽台欄杆',fill='#3A2A5A',font=fs);y+=30
im=Image.open('s4/subs.jpg');o.paste(im,(P,y));y+=im.height+P
o=o.crop((0,0,W,y));o.save('c32_final.jpg',quality=84);print(o.size)
