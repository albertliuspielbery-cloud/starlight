# C32「安全檢查」總表：升級後的整張場景（iPad 闖關比例 1088×744，沒有題目卡和答案卡）
from PIL import Image,ImageDraw,ImageFont
F='/home/claude/w/s7/font/GenSenRounded2TW-M.otf';ft=ImageFont.truetype(F,34);fs=ImageFont.truetype(F,24);fx=ImageFont.truetype(F,19)
L=[(11,'小小職人街','桌椅、花台、腳踏車都在人行道；馬路和斑馬線空著'),(17,'交通小城市','長椅、花台在人行道裡側；車道、斑馬線、紅綠燈下空著'),(22,'科學實驗室','燒杯、燒瓶都在實驗桌和櫃子裡，地上沒有'),
(25,'社區小幫手','咖啡座、冰淇淋車、腳踏車在人行道；站牌前面空著'),(33,'廚房小幫手','刀在刀架、鍋在爐上，地上沒有刀鍋'),(40,'森林露營大會','柴堆、野餐墊、木頭椅離營火遠一點；帳篷門口空著'),
(41,'搭捷運進城','長椅移到排隊箭頭後面；黃線、車門口空著'),(46,'參觀消防局','車庫出口空著；滅火器靠牆、前面沒有東西'),(48,'游泳池的哨子聲','池邊走道空著；浮板靠牆放，沒有玻璃'),
(49,'公園騎腳踏車','長椅、滑板車、球都在草地；自行車道、步道空著'),(50,'居家安全小偵探','沙發往右移離開窗戶；玩具、繪本只在地毯上')]
W,H=640,438;P=16;cols=3;rows=-(-len(L)//cols);o=Image.new('RGB',(P+cols*(W+P),104+rows*(H+66+P)),'#F6F0E6');d=ImageDraw.Draw(o)
d.text((P,16),'星光小冒險 3.2　第 1～50 章場景升級　安全檢查（升級後整張場景，iPad 比例）',fill='#3A2A5A',font=ft)
d.text((P,62),'2026-12-22　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）',fill='#6A5A7A',font=fx)
for i,(c,n,t) in enumerate(L):
  x=P+i%cols*(W+P);y=104+i//cols*(H+66+P);d.text((x,y),f'第 {c} 章 {n}',fill='#3A2A5A',font=fs);d.text((x,y+33),t,fill='#2E7A52',font=fx);o.paste(Image.open(f'safety/c{c}.jpg').resize((W,H),Image.LANCZOS),(x,y+62))
o.save('c32_safety.jpg',quality=86);print(o.size)
