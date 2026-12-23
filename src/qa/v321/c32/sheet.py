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
S=lambda nm,k:(nm,f'before/{k}.jpg',f'sub/{k}.jpg')
T=[S('第 41 章　捷運月台','metro41door'),S('第 42 章　圖書館兒童區','library42kids'),S('第 43 章　看牙齒','clinic43dent'),S('第 44 章　大象區','zoo44ele'),S('第 45 章　美術館大廳','museum45lobby'),S('第 46 章　消防車','fire46truck'),S('第 47 章　派出所櫃台','police47desk'),S('第 48 章　泳池暖身','pool48warm'),S('第 50 章　家裡的廚房','home50b'),S('第 35 章　晚上的市集','market35night'),('第 3 章　故事裡的舞會廳','night_b/hall.jpg','night/hall.jpg'),('第 14 章　闖關畫面','stage/c14_ipad_b.jpg','stage3/c14_ipad.jpg')]
sheet('c33_12.jpg','星光小冒險　舊場景補齊　前後對照（抽 12 張）',T,2,600)
import json
N={'metro41':'41 捷運','library42':'42 圖書館','clinic43':'43 診所','zoo44':'44 動物園','museum45':'45 美術館','fire46':'46 消防局','police47':'47 派出所','pool48':'48 泳池','park49':'49 公園','home50':'50 家裡'}
import glob,os
A=[]
for p in sorted(glob.glob('before/*.jpg')):
    k=os.path.basename(p)[:-4];A.append((k,p,f'sub/{k}.jpg'))
for k in ['metro41','library42','clinic43','museum45','fire46','police47','pool48','home50','mood14','creek38','zoo44','park49']: A.append((k+'（主場景）',f'mainb/{k}.jpg',f'mainv/{k}.jpg'))
for k in 'forest lake hall museum rainbow sea cloud ice candy space street school15 town'.split(): A.append((k+'（故事夜景）',f'night_b/{k}.jpg',f'night/{k}.jpg'))
for c in (3,9): A.append((f'第 {c} 章闖關',f'stage/c{c}_ipad_b.jpg',f'stage3/c{c}_ipad.jpg'))
A.sort(key=lambda t:0)
sheet('c33_all.jpg',f'星光小冒險　舊場景補齊　全部 {len(A)} 張前後對照',A,4,300,84)
