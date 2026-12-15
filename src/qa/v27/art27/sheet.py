# 樣張總表：前後對照（2026-12-04 星光工作室 Starlight Studio）
import sys
from PIL import Image,ImageDraw,ImageFont
F=ImageFont.truetype('/home/claude/w/s7_art27/font/GenSenRounded2TW-M.otf',30)
F2=ImageFont.truetype('/home/claude/w/s7_art27/font/GenSenRounded2TW-M.otf',40)
def sheet(rows,out,title):
    w,h=1180//2,820//2;pad=50
    W=Image.new('RGB',(w*2+30,90+len(rows)*(h+pad)),'#FFFFFF');d=ImageDraw.Draw(W)
    d.text((20,20),title,font=F2,fill='#4A2F90')
    for i,(a,b,la,lb) in enumerate(rows):
        y=90+i*(h+pad)
        d.text((10,y),la,font=F,fill='#B0305A');d.text((w+30,y),lb,font=F,fill='#20885A')
        W.paste(Image.open(a).resize((w,h)),(0,y+42));W.paste(Image.open(b).resize((w,h)),(w+30,y+42))
    W.save(out,quality=85)
NM={2:'月亮湖小鎮',5:'彩虹城堡',8:'冰雪城堡',11:'小小職人街',25:'社區小幫手'}
rows=[(f'before_{c:02d}.jpg',f'after_{c:02d}.jpg',f'前：第 {c} 章 {NM[c]}',f'後：白天版') for c in [2,5,8,11,25]]
sheet(rows,'sheet_bg_前後對照.jpg','ART27 題目背景 前後對照（iPad 1180×820，星光工作室 2026-12-04）')
rows=[(f'before_princess_{c}_1180.jpg',f'after_princess_{c}_1180.jpg',f'前：第 {c} 章大結局',f'後：重畫') for c in [5,10]]
sheet(rows,'sheet_大結局_前後對照.jpg','ART27 大結局 前後對照（星光工作室 2026-12-04）')
NM2={39:'颱風和地震',47:'派出所',53:'高山河流',26:'火箭出發',54:'四個地方'}
rows=[('bike_princess_1181_on.jpg','bike_princess_1180_on.jpg','前：腳踏車安全帽特寫（另一張臉）','後：公主本人的臉'),
      ('bike_princess_1181_on.jpg','bike_prince_1180_on.jpg','前：王子版也是同一張臉','後：王子本人的臉')]
rows+=[(f'before_{c:02d}.jpg',f'after_{c:02d}.jpg',f'前：第 {c} 章 {NM2[c]}',f'後：補遠景、前景') for c in [39,47,53,26]]
sheet(rows,'sheet_其他_前後對照.jpg','ART27 腳踏車主角臉、偏空場景補東西（星光工作室 2026-12-04）')
