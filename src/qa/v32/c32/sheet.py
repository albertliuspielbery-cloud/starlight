# C32 樣張總表：每章一列（iPad 升級前｜iPad 升級後｜iPhone 升級前｜iPhone 升級後）
from PIL import Image, ImageDraw, ImageFont
F='/home/claude/w/s7/font/GenSenRounded2TW-M.otf'
ft=ImageFont.truetype(F,34);fs=ImageFont.truetype(F,24);fx=ImageFont.truetype(F,20)
ROWS=[(1,'第一季　第 1 章 星光森林（2.7 白天版再加）'),(28,'第四季　第 28 章 星星和星座（夜景：保持夜晚、變亮）'),(43,'第七季　第 43 章 看醫生不害怕（室內）')]
IW,IH=720,500   # iPad 圖縮小
PW=int(390*IH/844);PH=IH
pad=16;lab=40
W=pad+ (IW+pad)*2 + (PW+pad)*2
H=90+len(ROWS)*(lab+28+IH+pad)+50
o=Image.new('RGB',(W,H),'#F6F0E6');d=ImageDraw.Draw(o)
d.text((pad,18),'星光小冒險 3.2　第 1～50 章場景升級　樣張（前後對照）',fill='#3A2A5A',font=ft)
d.text((pad,60),'2026-12-22　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）　左：iPad 1180×820　右：iPhone 390×844 直放　（題目是隨機抽的，每張不同）',fill='#6A5A7A',font=fx)
y=100
for c,name in ROWS:
  d.text((pad,y),name,fill='#3A2A5A',font=fs);y+=lab
  x=pad
  for vp,tag,cap in [('','before','iPad 升級前'),('','after','iPad 升級後'),('_ph','before','iPhone 前'),('_ph','after','iPhone 後')]:
    im=Image.open(f'shots/c{c}_{tag}{vp}.jpg')
    w,h=(IW,IH) if vp=='' else (PW,PH)
    o.paste(im.resize((w,h)),(x,y+28))
    d.text((x,y),cap,fill='#C0506A' if tag=='after' else '#5A6A8A',font=fx)
    x+=w+pad
  y+=28+IH+pad
d.text((pad,y+6),'做法：遠景空氣感、主光柔光和光束、地面草叢／光斑／地板倒影、牆面明暗和彩色裝飾、每章不同的生活小東西、前景框景（不擋題目卡、答案卡、角色）；霧和光都在角色後面；闖關暗紗調淡（夜景留一點）。',fill='#4A3A5A',font=fx)
o.save('c32_samples_v1.jpg',quality=86)
print(o.size)
