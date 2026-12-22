from PIL import Image,ImageDraw,ImageFont
import os,glob
B='/home/claude/w/s7/qa/v32/b32/';SW='/tmp/sw/';R='/home/claude/w/s7_rv32/qa/v32/rv/r3/s/'
fp=[p for p in glob.glob('/usr/share/fonts/**/NotoSansCJK*',recursive=True) if 'Bold' in p or 'Regular' in p]
F=lambda s:ImageFont.truetype(sorted(fp)[-1],s,index=3 if sorted(fp)[-1].endswith('ttc') else 0)
NM=dict(check66='66 健康檢查室',sense66='66 感覺探索角',gate66='66 門口（早上）',gym67='67 律動教室',field67='67 操場',sunny67='67 小陽台',snack68='68 點心餐桌',slide68='68 食物滑水道',wash68='68 洗手台',gate68='68 門口（放學）',bath69='69 家裡浴室',class69='69 星星班教室',bathN69='69 晚上的浴室',night70='70 晚上的房間',morning70='70 早上的房間',cert70='70 頒獎')
MAIN='check66 sense66 gym67 field67 snack68 slide68 bath69 class69 night70 morning70'.split()
OTH='gate66 sunny67 wash68 gate68 bathN69 cert70'.split()
W=1900;o=Image.new('RGB',(W,9000),'white');d=ImageDraw.Draw(o);y=16
def head(t):
    global y
    d.rounded_rectangle((16,y,W-16,y+42),12,fill='#8C7CE6');d.text((32,y+6),t,font=F(22),fill='white');y+=54
d.text((18,y),'星光小冒險 3.2　第 66～70 章場景修正（B32）',font=F(30),fill='#3A2A5A');d.text((18,y+42),'2026-12-22　星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製）　實際 App 截圖',font=F(16),fill='#6A5A8A');y+=80
head('① 三個問題：修改前 → 修改後（iPad）')
def crop(p,b,h):
    i=Image.open(p).convert('RGB').crop(b);return i.resize((int(i.width*h/i.height),h),Image.LANCZOS)
x=18
for t,a,c,b in [('前景小熊',R+'sc70_ipad.jpg',SW+'night70_ipad.jpg',(47,640,347,810)),('長頸鹿身高尺',R+'sc66_ipad.jpg',SW+'check66_ipad.jpg',(47,180,307,540)),('水果籃',R+'sc66L3_ipad.jpg',SW+'sense66_ipad.jpg',(47,700,347,810))]:
    for q,p in (('前',a),('後',c)):
        h=300 if t!='長頸鹿身高尺' else 300;im=crop(p,b,h) if t!='長頸鹿身高尺' else crop(p,b,h)
        if im.width>330: im=im.resize((330,int(im.height*330/im.width)))
        o.paste(im,(x,y));d.text((x,y+304),f'{t}（{q}）',font=F(17),fill='#3A2A5A');x+=im.width+12
y+=342
def grid(keys,t):
    global y
    head(t);x=18;hh=226
    for i,k in enumerate(keys):
        ws=[]
        for vp in('ipad','ph','land'):
            p=SW+f'{k}_{vp}.jpg'
            if not os.path.exists(p):print('no',p);continue
            im=Image.open(p).convert('RGB');h=hh if vp!='land' else 208;im=im.resize((int(im.width*h/im.height),h),Image.LANCZOS)
            ws.append(im)
        cx=x
        for im in ws:o.paste(im,(cx,y));cx+=im.width+6
        d.text((x,y+hh+2),NM.get(k,k)+'　iPad／iPhone 直放／橫放',font=F(16),fill='#3A2A5A')
        x+=944
        if i%2:x=18;y+=hh+34
    if len(keys)%2:y+=hh+34
grid(MAIN,'② 闖關會用到的 10 張場景（每張三種畫面）')
grid(OTH,'③ 故事頁、故事屋用的 6 張（借闖關畫面檢查）')
head('④ 故事頁：場景不放前排小朋友；咩咩阿姨比主角高（公主、王子各 45 頁＋結局都看過，這裡放挑過的）')
R0='/home/claude/w/s7_rv32/qa/v32/rv/r3/s/'
x=18;d.text((18,y),'修改前',font=F(17),fill='#C0506A');y+=26
def row(fs,h,lab=None):
    global y
    x=18
    for f,t in fs:
        if not os.path.exists(f):print('no',f);continue
        im=Image.open(f).convert('RGB');w=int(im.width*h/im.height)
        if x+w>W-10:x=18;y+=h+30
        o.paste(im.resize((w,h),Image.LANCZOS),(x,y));d.text((x,y+h+2),t,font=F(15),fill='#3A2A5A');x+=w+8
    y+=h+32
row([(R0+f'story{a}.jpg',t) for a,t in [('66_06','66 小豬裙子露出來'),('67_05','67 小狗被蓋住'),('68_08','68 裙子下露粉紅裙'),('68_09','68 頭上長熊耳朵'),('69_04','69 露老鼠身體'),('70_02','70 睡覺卻是白天'),('70_09','70 阿姨比公主矮')]],250)
d.text((18,y),'修改後',font=F(17),fill='#2E8A5A');y+=26
row([(SW+f's{a}_princess_ipad.jpg',t) for a,t in [('66_06','66-6'),('67_05','67-5'),('68_08','68-8'),('68_09','68-9'),('69_04','69-4'),('70_02','70-2'),('70_09','70-9')]],250)
row([(SW+f's{a}_prince_ipad.jpg',t) for a,t in [('66_06','王子 66-6'),('67_02','王子 67-2 教室'),('68_08','王子 68-8'),('70_04','王子 70-4 晚上'),('70_99','王子 70 結局頁')]]+[(SW+'s67_09_princess_ipad.jpg','67 牛奶加邊'),(SW+'s69_07_princess_ipad.jpg','69 紗布加邊')],250)
row([(SW+f's{a}_princess_ipad.jpg',t) for a,t in [('61_08','61 樂隊在台上'),('62_02','62'),('63_09','63'),('64_09','64 觀眾坐後排'),('65_06','65'),('65_09','65 謝幕')]]+[(SW+'s61_02_prince_ipad.jpg','61 開場')],250)
row([(SW+f's{a}_princess_land.jpg',t) for a,t in [('66_01','橫放 66-1'),('68_08','橫放 68-8'),('70_09','橫放 70-9')]]+[(SW+f's{a}_princess_ph.jpg',t) for a,t in [('66_01','直放 66-1'),('70_09','直放 70-9')]],230)
head('⑤ 小客人：咩咩阿姨比主角高；手機橫放看明信片時主角和客人先退場；王子眼罩頭髮不壓平')
row([(SW+'v70_prince_ipad.jpg','iPad 咩咩阿姨來玩'),(SW+'v70_princess_ph.jpg','iPhone 直放'),(SW+'v66_princess_land.jpg','iPhone 橫放'),(SW+'v70_princess_land.jpg','iPhone 橫放'),(SW+'dress_prince.jpg','王子眼罩')],260)
o.crop((0,0,W,y)).save(B+'B32_sheet4_scenes.jpg',quality=84);print(W,y)
