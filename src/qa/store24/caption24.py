# App 2.4 商店截圖（2026-12-01 星光工作室 Starlight Studio）：照 store20/caption20.py，照 1.3 起的 caption13.py 版型（紫色漸層、金色標題、白色小字副標、圓角金框＋陰影）
# 新做 3 張 × iPhone/iPad，換掉 1、3、5 號；另出 8 張總覽圖（新 3 張＋repo 現有 5 張）
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os,re
D=os.path.dirname(os.path.abspath(__file__))
FONT='/home/claude/w/s7/font/GenSenRounded2TW-M.otf'  # 台灣標準字形
OUT='/home/claude/w/present/v24/store_shots'
REPO='/home/claude/w/repo/appstore/screenshots/zh-Hant'
NEW={1:('q51','第九季：坐熱氣球探險地球','第五十一～五十五章包含在完整版・新寵物小駱駝'),
     3:('pz','世界大拼圖：把七大洲拼回去','遊樂園新遊戲・完成第五十二章後開放（包含在完整版）'),
     5:('brush','我的家新增浴室：學刷牙、洗澡','照順序刷牙、洗澡洗頭，也能幫寵物洗澡'),
     # 12-01 家長回饋：沿用的 2、4、6、7、8 號用 2.4 建置照原畫面重拍（old24.js），標題副標照舊；8 號是新的ㄓ筆順（教育部手冊）
     2:('o2','故事一小段一小段，邊玩邊聽','點一下朋友才往下說・朋友們都畫成全身'),
     4:('o4','寵物會長大，還會一起玩','寶寶、小時候、長大・寵物小屋好幾隻一起玩'),
     6:('o6','換裝間新增「臉」和化妝','換眼睛、眉毛、嘴巴・公主化淡妝、王子畫臉部彩繪'),
     7:('o7','房間跟著節日佈置','節日前三週自動掛上、節後一週收起・王子的藍色房間'),
     8:('o8','跟著筆順，寫注音和字母','先看示範、再描實線虛線，最後自己寫')}
BAD=re.compile('[ㄅ-ㄯˇˊˋ˙]|免費|NT\\$|\\$|元|星光少女|星光樂團|星光樂園')
for k,(r,c,s) in NEW.items(): assert not BAD.search(c+s) and not re.search('[A-Za-z]',c+s),(c,s)
from fontTools.ttLib import TTFont
_cm=TTFont(FONT).getBestCmap();_txt=''.join(c+s for r,c,s in NEW.values())+'★iPhone 6.9 吋 1320×2868iPad 13 吋 2064×2752（＝新做，其餘沿用現有）0123456789'
_miss=[ch for ch in set(_txt) if ch.strip() and ord(ch) not in _cm];assert not _miss,('字型缺字',_miss)
SIZE={'iphone':(1320,2868),'ipad':(2064,2752)}
def grad(w,h):
    im=Image.new('RGB',(w,h));dr=ImageDraw.Draw(im)
    a=(58,40,138);b=(122,62,170)
    for y in range(h):
        t=y/(h-1);dr.line([(0,y),(w,y)],fill=tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3)))
    return im
def rounded(im,r):
    m=Image.new('L',im.size,0);ImageDraw.Draw(m).rounded_rectangle([0,0,im.size[0]-1,im.size[1]-1],r,fill=255);return m
os.makedirs(OUT,exist_ok=True);allim=[]
for dev,(W,H) in SIZE.items():
    bg=grad(W,H)
    for i in range(1,9):
        if i not in NEW:
            allim.append((dev,i,Image.open(f'{REPO}/{dev}-{i}.png').convert('RGB')));continue
        k,cap,sub=NEW[i]
        # 12-01 協調者回饋：iPhone 3、5 號改拍畫面比較滿的那一步（拼完捲成地球、刷牙的大嘴巴），iPad 維持原本
        if dev=='iphone': k={'pz':'pzglobe','brush':'brushing'}.get(k,k)
        src=Image.open(f'{D}/raw/{dev}-{k}.png').convert('RGB')
        im=bg.copy();dr=ImageDraw.Draw(im)
        fs=int(W*(0.072 if dev=='iphone' else 0.05));f=ImageFont.truetype(FONT,fs)
        while dr.textlength(cap,font=f)>W*0.9:fs-=4;f=ImageFont.truetype(FONT,fs)
        top=int(H*0.045);tw=dr.textlength(cap,font=f)
        dr.text(((W-tw)/2+3,top+4),cap,font=f,fill=(30,16,70))
        dr.text(((W-tw)/2,top),cap,font=f,fill=(255,236,170))
        y0=top+fs+int(H*0.035)
        if sub:
            ss=int(fs*0.5);f2=ImageFont.truetype(FONT,ss)
            while dr.textlength(sub,font=f2)>W*0.92:ss-=2;f2=ImageFont.truetype(FONT,ss)
            sw2=dr.textlength(sub,font=f2)
            sy=top+fs+int(H*0.012);dr.text(((W-sw2)/2,sy),sub,font=f2,fill=(236,226,255))
            y0=sy+ss+int(H*0.022)
        avail=H-y0-int(H*0.03)
        sc=min(W*0.86/src.width,avail/src.height);sw,sh=int(src.width*sc),int(src.height*sc)
        s2=src.resize((sw,sh),Image.LANCZOS);x0=(W-sw)//2;r=int(W*0.05)
        sh_=Image.new('L',(W,H),0);ImageDraw.Draw(sh_).rounded_rectangle([x0,y0+18,x0+sw,y0+sh+18],r,fill=150)
        im.paste((20,10,50),(0,0),sh_.filter(ImageFilter.GaussianBlur(28)))
        im.paste(s2,(x0,y0),rounded(s2,r))
        ImageDraw.Draw(im).rounded_rectangle([x0,y0,x0+sw,y0+sh],r,outline=(255,220,140),width=max(3,W//300))
        im.save(f'{OUT}/{dev}-{i}.png',optimize=True);allim.append((dev,i,im));print(dev,i,im.size,fs,ss)
TH=640;rows=[]
for dev in ('iphone','ipad'):
    rows.append([(i,x.resize((x.width*TH//x.height,TH),Image.LANCZOS)) for d,i,x in allim if d==dev])
LW=max(sum(t.width for i,t in r)+16*(len(r)+1) for r in rows)
sheet=Image.new('RGB',(LW,(TH+80)*2+20),(40,28,90));dr=ImageDraw.Draw(sheet);fl=ImageFont.truetype(FONT,28)
for ri,(lab,r) in enumerate(zip(('iPhone 6.9 吋 1320×2868','iPad 13 吋 2064×2752'),rows)):
    y=10+ri*(TH+80);dr.text((16,y),lab+'（★＝這次用 2.4 建置重拍或新做）',font=fl,fill=(255,236,170));xx=16
    for n,t in r:
        sheet.paste(t,(xx,y+40));dr.text((xx+4,y+40+TH+4),('★' if n in NEW else '')+str(n),font=ImageFont.truetype(FONT,26),fill=(255,236,170) if n in NEW else (236,226,255));xx+=t.width+16
sheet.save(OUT+'/store_overview.png',optimize=True)
print('ok')
