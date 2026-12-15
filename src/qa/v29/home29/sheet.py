from PIL import Image,ImageDraw,ImageFont
import sys
F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',26,index=2)
pad=[('s_pad_0gate.jpg','1 遊樂園「我的家」第一張卡：走走我的家'),('s_pad_1hall.jpg','2 屋子裡：房間、存錢小豬、浴室、收藏櫃、手作'),('s_pad_2door.jpg','3 點門：主角走過去、門打開'),('s_pad_3room.jpg','4 進房間（原本功能不變），返回鍵寫「回我的家」'),
 ('s_pad_4walk.jpg','5 走到後門→後院（寵物跟著走）'),('s_pad_5farm.jpg','6 後院：寵物小屋、小小農場'),('s_pad_6cab.jpg','7 收藏櫃：分類大圖示，「新」'),('s_pad_7big.jpg','8 點收藏品看大圖')]
ph=[('s_ph_1hall.jpg','9 iPhone 直放'),('s_ph_4walk.jpg','10 iPhone 直放走路'),('s_ph_5farm.jpg','11 iPhone 後院'),('s_ph_6cab.jpg','12 iPhone 收藏櫃')]
W,H=560,389;PW,PH=250,541
im=Image.new('RGB',(W*4+20,H*2+PH+3*44+20),'#F6F0FF');d=ImageDraw.Draw(im)
for i,(f,t) in enumerate(pad):
  x=10+(i%4)*W;y=10+(i//4)*(H+44)
  try:a=Image.open(f).resize((W-10,H-10));im.paste(a,(x,y+40))
  except Exception as e:pass
  d.text((x,y+4),t,font=F,fill='#4A2E7A')
y0=10+2*(H+44)
for i,(f,t) in enumerate(ph):
  x=10+i*(PW+30)
  try:a=Image.open(f).resize((PW,PH));im.paste(a,(x,y0+40))
  except Exception as e:pass
  d.text((x,y0+4),t,font=F,fill='#4A2E7A')
d.text((10+4*(PW+30),y0+60),'2.9 我的家連起來＋收藏櫃 樣張\n2026-12-05 星光工作室 Starlight Studio\n著作權與 IP 屬於星光工作室',font=F,fill='#4A2E7A')
im.save(sys.argv[1],quality=82)
