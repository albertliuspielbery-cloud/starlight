# 第三階段樣張總表：python3 qa/v32/d32/sheet_p3.py（星光工作室 2026-12-22）
from PIL import Image,ImageDraw,ImageFont
import pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2]
F=lambda s:ImageFont.truetype(str(R/'font/GenSenRounded2TW-M.otf'),s)
W=1960;PAD=16;rows=[]
def row(title,items,h):rows.append((title,items,h))
row('小修｜房間窗外：縮圖先放圓章、選了風景自動打開窗簾',[('w3_medal_phone','剛打開：先看到圓章'),('w3_ready','畫好的換成風景（最近去過的排前面）'),('w3_open','窗簾拉上時選風景 → 自動打開')],430)
row('旅行地圖：一季一頁，破過的章節是圓章，第一個地方免費，之後 1 顆大寶石',[('cm_menu_ipad','開始選單多一張卡'),('cm_map_ipad','iPad'),('cm_map_s1','第一季'),('cm_map_phone','iPhone')],370)
row('三個不同季的地點（iPad）：每次去，朋友和動作都不一樣',[('cs_1_ipad','第一季 星光森林'),('cs_20_ipad','第二季 運動場'),('cs_42_ipad','第七季 圖書館')],430)
row('三個不同季的地點（iPhone 直放）',[('cs_1_phone','第一季'),('cs_20_phone','第二季'),('cs_42_phone','第七季'),('cs_66_phone','第十二季'),('cs_12_phone','第一季 台灣海邊')],620)
row('拍照：對準、快門、照片洗出來、朋友開心跳',[('cm_aim_ipad','對準朋友'),('cm_dev1_ipad','拍到了'),('cm_glow','太久沒拍到會發光')],430)
row('最後一張：和朋友合照 → 挑相框、貼貼紙 → 蓋旅行小章 → 相簿',[('cm_all_ipad','一起合照'),('cm_deco_ipad','相框和貼紙'),('cm_end_ipad','旅行小章')],430)
row('iPhone 直放：拍照、合照、相框貼紙、結束、相簿',[('cm_dev1_phone','拍照'),('cm_all_phone','合照'),('cm_deco_phone','相框貼紙'),('cm_end_phone','結束'),('cm_album_phone','相簿')],620)
row('站位安全：站在人行道、草坡、池邊平台，和馬路、鐵軌、水邊用樹籬或柵欄隔開',[('cs_12_ipad','第 12 章 台灣海邊'),('cs_17_ipad','第 17 章 交通小城市'),('cg_48_ipad','第 48 章 游泳池')],430)
row('大人比例：咩咩阿姨、保育員、老師比小朋友高；第 15、25 章白天版',[('cg_66_ipad','第 66 章 合照'),('cg_44_ipad','第 44 章 合照'),('cs_25_ipad','第 25 章 白天')],430)
row('大寶石開新地方、手機橫放',[('cm_ask','用 1 顆大寶石打開'),('cm_go_land','手機橫放 拍照'),('cm_deco_land','手機橫放 相框貼紙')],330)
ims=[];y=90
for t,it,h in rows:
    a=[(Image.open(H/f'{n}.jpg'),c) for n,c in it];ws=[i.width*h/i.height for i,_ in a];tot=sum(ws)+PAD*(len(a)-1);k=min(1,(W-2*PAD)/tot);ims.append((t,a,h*k,y));y+=44+h*k+34
o=Image.new('RGB',(W,int(y+PAD)),'#FFF9F0');d=ImageDraw.Draw(o);d.text((PAD,18),'星光小冒險 3.2｜小小攝影師「去旅行拍照」＋窗外小修　2026-12-22　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）',font=F(28),fill='#5A3E9A')
for t,a,h,yy in ims:
    d.text((PAD,yy),t,font=F(24),fill='#3A2A55');x=PAD
    for i,c in a:
        w=int(i.width*h/i.height);o.paste(i.convert('RGB').resize((w,int(h)),Image.LANCZOS),(x,int(yy+40)));d.text((x,yy+42+h),c,font=F(19),fill='#7A5A9A');x+=w+PAD
o.save(H/'sample_d32_p3.jpg',quality=84);print(o.size)
