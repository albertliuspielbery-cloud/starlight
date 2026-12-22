# C32 每季對照總表：每季一張、每張兩章（iPad 升級前｜後、iPhone 直放 前｜後）
from PIL import Image, ImageDraw, ImageFont
F='/home/claude/w/s7/font/GenSenRounded2TW-M.otf'
ft=ImageFont.truetype(F,34);fs=ImageFont.truetype(F,24);fx=ImageFont.truetype(F,20)
SEAS=[('第一季（第 1～15 章）','s1',[(6,'第 6 章 海底王國：水面照下來的光、珊瑚、寶箱、貝殼'),(11,'第 11 章 小小職人街：桌椅、花台、腳踏車都在人行道，馬路和斑馬線空著')]),
 ('第二季（第 16～20 章）','s2',[(16,'第 16 章 時光恐龍谷（再加強）：火山口亮光和熔岩、前景大蕨葉、水晶和礦石、腳印旁的小花'),(17,'第 17 章 交通小城市：長椅和花台在人行道裡側，車道、斑馬線空著')]),
 ('第三季（第 21～25 章）','s3',[(22,'第 22 章 科學實驗室：窗光照到地板、牆面明暗；燒杯都在桌上和櫃子裡'),(25,'第 25 章 社區小幫手：遠山改成綠色；咖啡座、冰淇淋車、腳踏車在人行道，站牌前空著')]),
 ('第四季（第 26～30 章）','s4',[(26,'第 26 章 火箭出發：地磚質感、風向袋、衛星'),(30,'第 30 章 冰雪極地：海面和雪地閃光、冰屋、雪橇、釣魚洞、小旗')]),
 ('第五季（第 31～35 章）','s5',[(31,'第 31 章 我的存錢小豬：窗光、牆上的畫、吊盆；玩具都在地毯上'),(33,'第 33 章 廚房小幫手：窗光、地板倒影；刀和鍋不在地上')]),
 ('第六季（第 36～40 章）','s6',[(37,'第 37 章 昆蟲小世界：高草改成綠色的草葉加小花、蜂窩、莓果叢、藤蔓'),(40,'第 40 章 森林露營大會：柴堆、野餐墊、木頭椅離營火遠一點，帳篷門口空著')]),
 ('第七季（第 41～45 章）','s7',[(41,'第 41 章 搭捷運進城：長椅移到排隊箭頭後面，黃線和車門口空著'),(44,'第 44 章 動物園一日遊：冰淇淋車、長椅、氣球、花圃都在草地，步道空著')]),
 ('第八季（第 46～50 章）','s8',[(48,'第 48 章 游泳池：池邊走道空著，浮板靠牆，游泳圈在淺水區'),(49,'第 49 章 公園騎腳踏車：長椅、滑板車、球在草地，自行車道和步道空著')])]
IW,IH=720,500;PW=int(390*IH/844);PH=IH;pad=16;lab=40
for title,tag,rows in SEAS:
  W=pad+(IW+pad)*2+(PW+pad)*2;H=90+len(rows)*(lab+28+IH+pad)+20
  o=Image.new('RGB',(W,H),'#F6F0E6');d=ImageDraw.Draw(o)
  d.text((pad,18),f'星光小冒險 3.2　第 1～50 章場景升級　{title}　前後對照',fill='#3A2A5A',font=ft)
  d.text((pad,60),'2026-12-22　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）　左：iPad 1180×820　右：iPhone 390×844 直放　（題目隨機，每張不同）',fill='#6A5A7A',font=fx)
  y=100
  for c,name in rows:
    d.text((pad,y),name,fill='#3A2A5A',font=fs);y+=lab;x=pad
    for vp,t,cap in [('','before','iPad 升級前'),('','after','iPad 升級後'),('_ph','before','iPhone 前'),('_ph','after','iPhone 後')]:
      im=Image.open(f'shots2/c{c}_{t}{vp}.jpg');w,h=(IW,IH) if vp=='' else (PW,PH)
      o.paste(im.resize((w,h)),(x,y+28));d.text((x,y),cap,fill='#C0506A' if t=='after' else '#5A6A8A',font=fx);x+=w+pad
    y+=28+IH+pad
  o.save(f'c32_{tag}.jpg',quality=84)
print('ok')
