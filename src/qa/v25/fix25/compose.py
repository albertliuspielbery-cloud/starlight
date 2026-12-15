# 前後對照總表（2026-12-03 星光工作室 Starlight Studio）
from PIL import Image,ImageDraw,ImageFont
import os
names=[('stage_02','第2章 題目畫面（暗紗50%→30%）'),('stage_21','第21章 題目畫面（沒改，對照用）'),('stage_33','第33章 題目畫面（白天淡紗）'),('stage_41','第41章 題目畫面（白天淡紗）'),('map_22','第22章 章節地圖（白紗50%→14%）'),('park_chef5','小小廚師（紗66%→約35%）'),('park_fossil26','挖化石（紗66%→約35%）'),('park_piggy5','存錢小豬（借第31章客廳）'),('park_puzzle9','世界大拼圖（借第52章南極企鵝那頁）'),('park_eact','英文動一動（借第20章運動會）'),('park_craft23','手作小工坊（借第45章兒童畫展）'),('ans_queue','排隊題（改用畫好的動物）'),('ans_share','分餅乾題（改用畫好的動物）'),('ans_traffic','紅綠燈題（車改用畫好的圖）')]
F='/usr/share/fonts/opentype/noto/NotoSansCJK-DemiLight.ttc';font=ImageFont.truetype(F,30)
rows=[]
for n,t in names:
  b=[f for f in ['before/'+n+'.png','before/'+n+'.jpg'] if os.path.exists(f)][0]
  A=Image.open(b).convert('RGB').resize((590,410));B=Image.open('after/'+n+'.jpg').convert('RGB').resize((590,410))
  im=Image.new('RGB',(1200,460),'white');d=ImageDraw.Draw(im);d.text((10,6),t+'　左＝改前　右＝改後',fill='black',font=font)
  im.paste(A,(5,48));im.paste(B,(605,48));rows.append(im)
for i in range(0,len(rows),5):
  part=rows[i:i+5];S=Image.new('RGB',(1200,460*len(part)+40),'white');d=ImageDraw.Draw(S)
  for j,r in enumerate(part):S.paste(r,(0,460*j))
  d.text((10,460*len(part)+4),'2026-12-03 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）',fill='gray',font=ImageFont.truetype(F,22))
  S.save(f'compare_{i//5+1}.jpg',quality=82)
