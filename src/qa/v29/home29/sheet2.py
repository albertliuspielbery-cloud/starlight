from PIL import Image,ImageDraw,ImageFont
F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',24,index=2)
pad=[('s_pad_1hall.jpg','1 我的家・屋子裡（iPad）'),('f_pad_yard.jpg','2 後院：寵物小屋＋農場同一畫面'),('roam_pad_pethouse.jpg','3 寵物小屋：寵物各自走來走去'),('roam_pad_title.jpg','4 首頁：寵物在主角旁走動'),
 ('up2_pad_farm.jpg','5 小小農場：場景變大、會動的小生命'),('up2_pad_piggy5.jpg','6 存錢小豬：三張彩色大卡'),('up2_pad_craft23.jpg','7 手作小工坊：彩旗、窗、色紙架'),('f_land_yard.jpg','8 手機橫放・後院')]
ph=[('f_ph_yard.jpg','9 iPhone 後院'),('f_se_hall.jpg','10 SE 屋子裡'),('f_ph_bath24.jpg','11 浴室下方地板'),('s_ph_7big.jpg','12 收藏品沒圖→分類圖示')]
W,H=560,389;PW,PH=250,541
im=Image.new('RGB',(W*4+20,H*2+PH+3*44+20),'#F6F0FF');d=ImageDraw.Draw(im)
for i,(f,t) in enumerate(pad):
  x=10+(i%4)*W;y=10+(i//4)*(H+44)
  try:a=Image.open(f).resize((W-10,H-10));im.paste(a,(x,y+40))
  except Exception as e:print(e)
  d.text((x,y+4),t,font=F,fill='#4A2E7A')
y0=10+2*(H+44)
for i,(f,t) in enumerate(ph):
  x=10+i*(PW+30)
  try:a=Image.open(f).resize((PW,PH));im.paste(a,(x,y0+40))
  except Exception as e:print(e)
  d.text((x,y0+4),t,font=F,fill='#4A2E7A')
d.text((10+4*(PW+30),y0+60),'2.9 我的家連起來 第二張樣張\n2026-12-05 星光工作室 Starlight Studio\n著作權與 IP 屬於星光工作室',font=F,fill='#4A2E7A')
im.save('sheet_home29_v2.jpg',quality=82)
