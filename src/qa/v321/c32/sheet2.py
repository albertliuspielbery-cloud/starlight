from PIL import Image,ImageDraw,ImageFont
F='/home/claude/w/s7_c32/font/GenSenRounded2TW-M.otf';f=lambda s:ImageFont.truetype(F,s)
def sheet(out,title,items,cols,w,q=88):
    h=w//2;gap=10;cw=w*2+gap;top=96;rh=h+34
    rows=-(-len(items)//cols);W=cols*(cw+26)+26;H=top+rows*(rh+16)+46
    O=Image.new('RGB',(W,H),'#FBF7FF');d=ImageDraw.Draw(O)
    d.text((26,16),title,font=f(30),fill='#4A3A7A');d.text((26,56),'左邊＝改之前（7.2.0）　右邊＝改之後（7.2.1）',font=f(18),fill='#7A6AA0')
    for i,(nm,a,b) in enumerate(items):
        x=26+i%cols*(cw+26);y=top+i//cols*(rh+16);d.text((x,y),nm,font=f(18),fill='#3A2A5A')
        for j,p in enumerate((a,b)):
            im=Image.open(p).convert('RGB')
            if im.width/im.height<1.9:   # 闖關畫面：直接縮，放在中間
                r=h/im.height;im=im.resize((round(im.width*r),h),Image.LANCZOS);bg=Image.new('RGB',(w,h),'#1B1650');bg.paste(im,((w-im.width)//2,0));im=bg
            else: im=im.resize((w,h),Image.LANCZOS)
            O.paste(im,(x+j*(w+gap),y+27))
    d.text((26,H-34),'2026-12-23　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）',font=f(17),fill='#7A6AA0');O.save(out,quality=q);print(out,O.size)

N={1:'星光森林',2:'月亮湖小鎮',4:'魔法博物館',5:'彩虹城堡',6:'海底王國',7:'雲朵天空城',8:'冰雪城堡',10:'星空神殿',11:'小小職人街',12:'台灣環島之旅',13:'環遊世界',15:'回到天空',16:'時光恐龍谷',17:'交通小城市',18:'開心農場',19:'節日和家人',20:'星光運動會',21:'星光小超市',22:'科學實驗室',23:'植物小花園',24:'環保小尖兵',25:'社區小幫手',26:'火箭出發',27:'月亮探險',28:'星星和星座',29:'地底挖化石',30:'冰雪極地',31:'我的存錢小豬',32:'小小文具店',33:'廚房小幫手',34:'好朋友的生日會',35:'週末小市集',36:'熱帶雨林',37:'昆蟲小世界',39:'颱風和地震',40:'森林露營大會'}
K={1:'d27_1',2:'d27_2',4:'d27_4',5:'d27_5',6:'d27_6',7:'d27_7',8:'d27_8',10:'d27_10',11:'d27_11',12:'taiwan',13:'world13',15:'d27_15',16:'dino',17:'traffic17',18:'farm',19:'festival19',20:'sports',21:'market',22:'lab',23:'garden',24:'recycle',25:'d27_25',26:'spacebase',27:'moon',28:'observatory',29:'digsite',30:'polar30',31:'home31',32:'stationery32',33:'kitchen33',34:'party34',35:'market35',36:'rainforest36',37:'meadow37',39:'safety39',40:'camp40'}
T=lambda c:(f'第 {c} 章　{N[c]}',f'day_b/{K[c]}.jpg',f'day/{K[c]}.jpg')
sheet('c33b_12.jpg','星光小冒險　第 1～40 章闖關場景補齊　前後對照（抽 12 張）',[T(c) for c in (2,5,8,12,16,18,22,26,29,32,36,39)],2,600)
sheet('c33b_36.jpg','星光小冒險　第 1～40 章闖關場景補齊　全部 36 章前後對照',[T(c) for c in N],3,420,86)
# 真的闖關畫面：1～50 章、第 62～70 章放在一起
import os
def grid(out,title,items,cols,w):
    im0=Image.open(items[0][1]);h=round(w*im0.height/im0.width);rows=-(-len(items)//cols);W=cols*(w+14)+14;H=70+rows*(h+34)+44
    O=Image.new('RGB',(W,H),'#FBF7FF');d=ImageDraw.Draw(O);d.text((14,16),title,font=f(30),fill='#4A3A7A')
    for i,(nm,p) in enumerate(items):
        x=14+i%cols*(w+14);y=70+i//cols*(h+34);d.text((x,y),nm,font=f(17),fill='#3A2A5A');O.paste(Image.open(p).convert('RGB').resize((w,h),Image.LANCZOS),(x,y+25))
    d.text((14,H-34),'2026-12-23　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）',font=f(17),fill='#7A6AA0');O.save(out,quality=86);print(out,O.size)
grid('c33b_stage50.jpg','星光小冒險　第 1～50 章闖關畫面（iPad，補齊以後）',[(f'第 {c} 章',f'stage8/c{c}_ipad.jpg') for c in range(1,51)],7,360)
