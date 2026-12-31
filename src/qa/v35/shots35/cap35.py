# 3.0 商店截圖排版（R30 交叉審查 12-08 改：第 1、2、4、5 張英文字、第 3 張中文小字、第 6 張「每天玩多久」裁切框；M30，2026-12-08 星光工作室 Starlight Studio，著作權屬星光工作室）
# 3.1（M31，12/16）：從 cap30.py 抄來，第 4 張換成星光藝術節、第 7 張換成寵物小屋（蜜蜂、小倉鼠）。
# 3.2（12/22）：第 4 張換成身體小博士＋小牙醫、第 5 張小小攝影師換成去旅行拍照、第 7 張換成小無尾熊。
# 每張：上面「爸媽在意的好處」大標（{ } 裡的字用強調色）＋一行小字＋真實遊戲畫面（raw/<dev>-<key>.png）；需要時最下面加內購說明小字。
# 3.3（12/25）：全部重拍（畫面都重畫過）。第 1 張換第 73 章、第 4 張好朋友的心、第 5 張星光迷宮（新）、第 6 張積木塔／餅乾／小牙醫、第 8 張寵物遊戲室、第 9 張我的家、第 10 張大地圖。
# 3.5（2027/1/1）：全部用重畫後的畫面重拍。第 6 張換成四格（塗色本、積木塔、餅乾、小牙醫）、第 9 張換成換裝間（公主、王子）＋我的家。
# 用法：python3 cap35.py [張號,張號…]   輸出 $OUT（預設 /home/claude/w/store35/shots）/<lang>/<dev>-<n>.png ＋ 總表
# 字型：源泉圓體 TW。機器上只有 M（中）字重，標題用同色描邊加粗（仿粗體）；有 B 字重檔時把 FONT_B 指過去就好。
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os,re,sys
D=os.path.dirname(os.path.abspath(__file__));RAW=D+'/raw'
OUT=os.environ.get('OUT','/home/claude/w/store35/shots')
FONT_M=os.environ.get('FONT','/home/claude/w/s7/font/GenSenRounded2TW-M.otf')
FONT_B=os.environ.get('FONT_B','')  # 真的粗體檔（有的話）
FAUX=not (FONT_B and os.path.exists(FONT_B))
FT=FONT_B if not FAUX else FONT_M
SIZE={'iphone':(1320,2868),'ipad':(2064,2752)}
IAP={'zh':'第 6 章以後的內容，需由家長在家長專區購買完整版','en':'Chapter 6 onward requires the Full Version (in-app purchase)'}
# n: (版型, 原始畫面或卡片, iap, zh 標題, zh 小字, en 標題, en 小字)
# 版型：single＝一張真實畫面；hero＝一張畫面＋下面三個學習小圓卡；collage＝小遊戲拼貼；cards＝家長三張裁切放大的小卡
# 裁切框用 iPhone 畫面的 CSS 座標（440×956，原始圖 ×3）
CHIPS=[('zyb',(62,308,378,624),'注音','Zhuyin'),('abc',(168,358,386,576),'英文','ABC'),('clk',(120,295,320,495),'數學','Math')]
GAMES=[('color',{'iphone':(6,96,434,948),'ipad':(6,66,1026,1244)},'塗色本','Coloring book'),('tower',{'iphone':(20,118,420,940),'ipad':(20,250,1012,1350)},'蓋積木塔','Block tower'),('cookie',{'iphone':(34,106,412,785),'ipad':(120,122,1000,1078)},'做愛心餅乾','Heart cookies'),('dent',{'iphone':(18,192,422,940),'ipad':(40,250,992,1330)},'當小牙醫','Little dentist')]
HERO_CROP={'iphone':(33,92,407,632),'ipad':(36,94,996,1107)}  # 3.4：五個人在新城堡前面（第 75 章合照）
HERO_CS={'iphone':(0.27,0.1),'ipad':(0.17,0.08)}
PARENT=[('report',(28,195,412,423),'學習報告','Learning report'),('focus',(40,444,400,637),'指定加強練習','Focus practice'),('time',(52,326,390,612),'每天玩多久','Screen time')]
SPEC={
 1:('hero','five',0,'五個好朋友，一起去冒險\n{邊玩邊學注音、英文、數學}','給 4～6 歲・沒有廣告・可以離線玩','Five friends, one adventure\n{Zhuyin, ABCs & math}','In Traditional Chinese · No ads · Ages 4–6'),
 2:('single','write',1,'注音筆順\n照{教育部手冊}','先看示範、描一描，再自己寫','{Zhuyin stroke order},\nstep by step','Follows Taiwan\'s Ministry of Education handbook'),
 3:('cards',PARENT,0,'學了什麼、玩多久\n{爸媽都看得到}','學習報告・指定加強練習・每天最多玩幾分鐘','See what they learn\n{and how long they play}','Learning report · focus practice · daily limit'),
 4:('wish',('wish','wpar',None,'爸媽送的願望星','A star from you'),1,'做到了，就送他\n一顆{願望星}','好好吃飯、有禮貌、自己收玩具，星星掛在他的房間裡','Good job today?\n{Send a wish star}','For eating well, being polite and tidying up'),
 5:('duo',('mzbig','mzmap',{'iphone':(8,98,434,946),'ipad':(6,110,1028,1372)},'30 關大冒險','30 levels'),1,'迷宮大冒險\n{越走越大，越走越好玩}','每次的路都不一樣，迷路了寵物會帶路','Maze Adventure\n{gets bigger as you go}','A new path every time, and your pet can show the way'),
 6:('grid',GAMES,1,'闖關之外\n{還有好多小遊戲}','塗顏色、蓋高高、做餅乾、當小牙醫','{So many mini-games}\nto play','Color, build, bake and be a little dentist'),
 7:('single','help',0,'每一題都{念給孩子聽}\n答錯再試就好','不識字也能自己玩・沒有輸、不扣分','Every question\n{is read aloud}','Even pre-readers can play alone · No losing'),
 8:('single','play33',0,'寵物陪孩子\n{一起慢慢長大}','寵物有自己的遊戲室：溜滑梯、彈跳床、大球池','A pet that\n{grows up with them}','Slides, a trampoline and a ball pit to share'),
 9:('dress',('ward','ward-b','homed'),1,'衣服自己搭\n{房間自己佈置}','公主 84 套、王子 72 套衣服，還有自己的家和後院','Dress up\n{and decorate your home}','84 princess outfits, 72 prince outfits and a house to fill'),
 10:('single','map',1,'75 章故事\n{一步一步慢慢走}','身體、動物、交通、世界、交朋友，每章一個主題','75 chapters,\n{one step at a time}','Animals, the body, the world, friendship and more'),
}
WISHC={'iphone':((18,108,422,700),(20,60,420,700)),'ipad':((14,560,1018,1180),(200,200,832,1100))}   # 拍好以後照實際畫面調
HOMEC={'iphone':(18,108,422,938),'ipad':(18,131,1014,1358)}
BAD=re.compile('免費|NT\\$|\\$|價格|星光少女|星光樂團|星光樂園|free|price',re.I)
BG_TOP=(255,246,232);BG_BOT=(236,228,255)
INK=(52,36,130);ACC=(222,72,140);SUBC=(105,88,170);FOOT=(130,120,170)
def grad(w,h):
    im=Image.new('RGB',(w,h));dr=ImageDraw.Draw(im)
    for y in range(h):
        t=y/(h-1);dr.line([(0,y),(w,y)],fill=tuple(int(BG_TOP[i]+(BG_BOT[i]-BG_TOP[i])*t) for i in range(3)))
    # 淡淡的星星點點（固定位置，不搶畫面）
    import random;R=random.Random(7)
    for _ in range(60):
        x=R.choice([R.randrange(int(w*0.07)),w-1-R.randrange(int(w*0.07))]);y=R.randrange(int(h*0.2));r=R.choice([3,4,6])
        dr.ellipse([x-r,y-r,x+r,y+r],fill=(255,226,160) if R.random()<.6 else (226,214,255))
    return im
def parse(line):  # {強調}
    out=[];acc=False;buf=''
    for ch in line:
        if ch in '{}':
            if buf:out.append((buf,acc));buf=''
            acc=(ch=='{');continue
        buf+=ch
    if buf:out.append((buf,acc))
    return out
def tw(dr,segs,f):return sum(dr.textlength(s,font=f) for s,a in segs)
def draw_line(dr,y,segs,f,W,col,sw):
    x=(W-tw(dr,segs,f))/2
    for s,a in segs:
        c=ACC if a else col
        dr.text((x,y),s,font=f,fill=c,stroke_width=sw,stroke_fill=c);x+=dr.textlength(s,font=f)
def rounded(size,r):
    m=Image.new('L',size,0);ImageDraw.Draw(m).rounded_rectangle([0,0,size[0]-1,size[1]-1],r,fill=255);return m
def header(im,dev,lang,title,sub):
    W,H=im.size;dr=ImageDraw.Draw(im)
    lines=[parse(l) for l in title.split('\n')]
    fs=int(W*(0.085 if dev=='iphone' else 0.058))
    if lang=='en':fs=int(fs*0.92)
    f=ImageFont.truetype(FT,fs)
    while max(tw(dr,l,f) for l in lines)>W*0.9:fs-=4;f=ImageFont.truetype(FT,fs)
    sw=max(2,round(fs*0.022)) if FAUX else 0
    y=int(H*0.045);lh=int(fs*1.22)
    for l in lines:draw_line(dr,y,l,f,W,INK,sw);y+=lh
    ss=int(fs*0.46);f2=ImageFont.truetype(FT,ss)
    while dr.textlength(sub,font=f2)>W*0.9:ss-=2;f2=ImageFont.truetype(FT,ss)
    y+=int(fs*0.12);draw_line(dr,y,[(sub,False)],f2,W,SUBC,max(1,int(ss*0.02)) if FAUX else 0);y+=int(ss*1.3)
    return y+int(H*0.022),fs
def framed(im,src,x0,y0,r,b,rot=0,shadow=110):
    """把一張圖加白框、圓角、陰影貼上（可微微旋轉）"""
    W,H=im.size;sw_,sh_=src.size
    card=Image.new('RGBA',(sw_+2*b,sh_+2*b),(0,0,0,0));ImageDraw.Draw(card).rounded_rectangle([0,0,sw_+2*b-1,sh_+2*b-1],r+b,fill=(255,255,255,255))
    card.paste(src,(b,b),rounded(src.size,r))
    if rot:card=card.rotate(rot,resample=Image.BICUBIC,expand=True)
    cx,cy=x0+sw_/2,y0+sh_/2;px,py=int(cx-card.width/2),int(cy-card.height/2)
    a=card.split()[3];sh=Image.new('L',(W,H),0);sh.paste(a.point(lambda v:shadow if v>0 else 0),(px,py+22))
    im.paste((70,50,140),(0,0),sh.filter(ImageFilter.GaussianBlur(30)))
    im.paste(card,(px,py),card)
    return px,py,card.width,card.height
def pill(im,x,y,text,fs,anchor='l'):
    dr=ImageDraw.Draw(im);f=ImageFont.truetype(FT,fs);w=dr.textlength(text,font=f);ph=int(fs*1.6);pw=int(w+fs*1.3)
    if anchor=='c':x=x-pw/2
    if anchor=='r':x=x-pw
    dr.rounded_rectangle([x,y,x+pw,y+ph],ph//2,fill=(255,214,120),outline=(255,255,255),width=max(3,fs//14))
    sw=max(1,round(fs*0.03)) if FAUX else 0
    dr.text((x+(pw-w)/2,y+(ph-fs)/2-fs*0.12),text,font=f,fill=INK,stroke_width=sw,stroke_fill=INK)
    return ph
def crop3(key,box,dev='iphone'):
    src=Image.open(f'{RAW}/{dev}-{key}.png').convert('RGB');k=3 if dev=='iphone' else 2
    return src.crop(tuple(int(v*k) for v in box))
def compose(dev,lang,n):
    kind,what,iap,zt,zs,et,es=SPEC[n];title,sub=(zt,zs) if lang=='zh' else (et,es)
    assert not BAD.search(title+sub),(title,sub)
    if lang=='en':assert not re.search('[\u3100-\u312f]',title+sub)
    W,H=SIZE[dev]
    im=grad(W,H);y0,fs=header(im,dev,lang,title,sub)
    li=0 if lang=='zh' else 1
    if kind in('single','hero'):
        src_p=f'{RAW}/{dev}-{what}.png'
        if not os.path.exists(src_p):print('  缺原始畫面',src_p);return None
        src=Image.open(src_p).convert('RGB')
        if kind=='hero':k_=3 if dev=='iphone' else 2;src=src.crop(tuple(int(v*k_) for v in HERO_CROP[dev]))
        cs=int(W*HERO_CS[dev][0]) if kind=='hero' else 0;ov=HERO_CS[dev][1] if kind=='hero' else 0
        extra=(int(cs*(1-ov))+int(fs*0.5)) if kind=='hero' else 0
        bottom=H-int(H*0.03)-extra
        sc=min(W*(0.9 if kind=='hero' else 0.86)/src.width,(bottom-y0)/src.height);sw_,sh_=int(src.width*sc),int(src.height*sc)
        if kind=='hero':y0+=max(0,(bottom-y0-sh_)//2)  # 上下置中
        s2=src.resize((sw_,sh_),Image.LANCZOS);x0=(W-sw_)//2
        framed(im,s2,x0,y0,int(sw_*(0.04 if kind=='hero' else 0.06)),max(6,W//160))
        if kind=='hero':
            gap=int(W*0.035);tot=3*cs+2*gap;cx0=(W-tot)//2;cy=y0+sh_-int(cs*ov)
            for k,(key,box,lz,le) in enumerate(CHIPS):
                c=crop3(key,box).resize((cs,cs),Image.LANCZOS);x=cx0+k*(cs+gap)
                framed(im,c,x,cy,int(cs*0.2),max(8,W//130),rot=(-3,2,-2)[k])
                pill(im,x+cs/2,cy+cs-int(fs*0.25),(lz,le)[li],int(fs*0.42),'c')
    elif kind=='duo':
        mk,ik,ibox,lz,le=what;src=Image.open(f'{RAW}/{dev}-{mk}.png').convert('RGB')
        inset=crop3(ik,ibox[dev],dev) if isinstance(ibox,dict) else crop3(ik,ibox)
        mw=W*(0.74 if dev=='iphone' else 0.7);bottom=H-int(H*0.035)
        sc=min(mw/src.width,(bottom-y0)/src.height);sw_,sh_=int(src.width*sc),int(src.height*sc)
        x0=int(W*0.05);framed(im,src.resize((sw_,sh_),Image.LANCZOS),x0,y0,int(sw_*0.06),max(6,W//160))
        iw=int(W*(0.43 if dev=='iphone' else 0.33));ih=int(inset.height*iw/inset.width)
        ix=W-int(W*0.04)-iw;iy=y0+sh_-ih-int(H*0.02)
        framed(im,inset.resize((iw,ih),Image.LANCZOS),ix,iy,int(iw*0.06),max(8,W//130),rot=-3)
        pill(im,ix+iw*0.5,iy-int(fs*0.42),(lz,le)[li],int(fs*0.46),'c')
    elif kind=='wish':  # 3.4 第 4 張：晚上的房間掛著願望星（iPad 畫面整間）＋爸媽送星星的卡片（iPhone 畫面）
        mk,ik,_,lz,le=what;b=max(8,W//130);a=crop3(mk,(17,142,1015,1312),'ipad');q=crop3(ik,(34,135,406,662));bottom=H-int(H*0.03)
        if dev=='iphone':
            avail=bottom-y0;h2=int(avail*0.47);w2=int(q.width*h2/q.height);h1=int(avail*0.62);w1=int(a.width*h1/a.height)
            if w1>W*0.92:w1=int(W*0.92);h1=int(a.height*w1/a.width)
            framed(im,a.resize((w1,h1),Image.LANCZOS),(W-w1)//2,y0,int(w1*0.04),b,rot=-1)
            x2,y2=int(W*0.045),bottom-h2
        else:
            h1=bottom-y0;w1=int(a.width*h1/a.height)
            if w1>W*0.82:w1=int(W*0.82);h1=int(a.height*w1/a.width)
            framed(im,a.resize((w1,h1),Image.LANCZOS),W-int(W*0.04)-w1,y0,int(w1*0.04),b)
            w2=int(W*0.41);h2=int(q.height*w2/q.width);x2,y2=int(W*0.035),bottom-h2-int(H*0.005)
        framed(im,q.resize((w2,h2),Image.LANCZOS),x2,y2,int(w2*0.05),b,rot=1.2)
        pill(im,x2+w2/2,y2-int(fs*0.42),(lz,le)[li],int(fs*0.46),'c')
    elif kind=='duo2':  # 3.4 第 9 張：白天的家、晚上的後院
        b=max(8,W//130);bottom=H-int(H*0.03);A=[crop3(k,HOMEC[dev],dev) for k in what]
        # 7.4.1（12/30）：家裡重新畫過，白天的家放前面看完整；晚上的後院在左上，主角和里歐都看得到
        r1,r2=(0.6,0.72) if dev=='iphone' else (0.62,0.57);nt=crop3(what[1],HOMEC['ipad'],'ipad');w1=int(W*r1);h1=int(A[0].height*w1/A[0].width);w2=int(W*r2);h2=int(nt.height*w2/nt.width)
        ny=y0+int(H*0.012) if dev=='iphone' else max(y0,bottom-h1-int(h2*0.345))   # iPad：右邊「寵物遊戲室」的名牌剛好在房子後面，不露一半；手機：整塊名牌都露出來
        framed(im,nt.resize((w2,h2),Image.LANCZOS),int(W*0.045),ny,int(w2*0.05),b,rot=1.5)
        framed(im,A[0].resize((w1,h1),Image.LANCZOS),W-int(W*0.045)-w1,bottom-h1,int(w1*0.05),b,rot=-1.2)
    elif kind=='dress':  # 3.5 第 9 張：上面公主、王子照鏡子，下面整棟房子（都用 iPad 畫面裁）
        b=max(8,W//130);bottom=H-int(H*0.03);box=(236,12,796,616) if dev=='iphone' else (12,12,1020,620)
        A=[crop3(k,box,'ipad') for k in what[:2]];hs=crop3(what[2],HOMEC['ipad'],'ipad');gap=int(W*0.035);w1=int((W*0.92-gap)/2);h1=int(A[0].height*w1/A[0].width)
        y2=y0+h1+int(H*0.022);h2=bottom-y2;w2=int(hs.width*h2/hs.height)
        if w2>W*0.92:w2=int(W*0.92);h2=int(hs.height*w2/hs.width)
        framed(im,hs.resize((w2,h2),Image.LANCZOS),(W-w2)//2,y2,int(w2*0.045),b)
        for k,c in enumerate(A):framed(im,c.resize((w1,h1),Image.LANCZOS),int(W*0.04)+k*(w1+gap),y0,int(w1*0.05),b,rot=(1.2,-1.2)[k])
    elif kind=='grid':  # 3.5 第 6 張：四個小遊戲排成 2×2
        b=max(8,W//130);gx=int(W*0.04);bottom=H-int(H*0.03);top=y0+int(fs*0.35);gy=int(fs*0.75);cw=int((W*0.92-gx)/2);ch=int((bottom-top-gy)/2)
        for k,(key,box,lz,le) in enumerate(what):
            c=crop3(key,box[dev],dev);r=cw/ch   # 裁成一樣的比例：太高的切下面、太寬的左右各切一點
            if c.width/c.height<r:c=c.crop((0,0,c.width,int(c.width/r)))
            else:nw=int(c.height*r);o=(c.width-nw)//2;c=c.crop((o,0,o+nw,c.height))
            x=int(W*0.04)+(k%2)*(cw+gx);y=top+(k//2)*(ch+gy);framed(im,c.resize((cw,ch),Image.LANCZOS),x,y,int(cw*0.05),b)
            pill(im,x+cw/2,y-int(fs*0.4),(lz,le)[li],int(fs*0.46),'c')
    elif kind=='heart':  # 第 4 張：故事圖＋題目卡
        mk,ik,ibox,lz,le=what;b=max(8,W//130);q=crop3(ik,ibox);bottom=H-int(H*0.03)
        a=crop3(mk,(24,196,416,632)) if dev=='iphone' else crop3(mk,(22,500,1010,1096),'ipad');r2=.94 if dev=='iphone' else .62
        avail=bottom-y0-int(fs*0.9);w1=int(W*(0.86 if dev=='iphone' else 0.8))
        k_=min(1,avail/(a.height*w1/a.width+q.height*(w1*r2)/q.width));w1=int(w1*k_);h1=int(a.height*w1/a.width);w2=int(w1*r2);h2=int(q.height*w2/q.width)
        framed(im,a.resize((w1,h1),Image.LANCZOS),(W-w1)//2-int(W*0.02),y0,int(w1*0.04),b,rot=-1.2)
        y2=y0+h1+int(fs*0.75);framed(im,q.resize((w2,h2),Image.LANCZOS),(W-w2)//2+int(W*0.02),y2,int(w2*0.05),b,rot=1.2)
        pill(im,W/2,y2-int(fs*0.42),(lz,le)[li],int(fs*0.46),'c')
    elif kind=='stack' and dev=='ipad':  # 第 9 張 iPad：整棟房子＋走進房間
        src=Image.open(f'{RAW}/ipad-home.png').convert('RGB');b=max(8,W//130);bottom=H-int(H*0.03)
        sc=min(W*0.78/src.width,(bottom-y0)/src.height);sw_,sh_=int(src.width*sc),int(src.height*sc);framed(im,src.resize((sw_,sh_),Image.LANCZOS),int(W*0.04),y0,int(sw_*0.05),b)
        pano=crop3('room2',(14,560,1018,1180),'ipad');w2=int(W*0.56);h2=int(pano.height*w2/pano.width);framed(im,pano.resize((w2,h2),Image.LANCZOS),W-int(W*0.04)-w2,bottom-h2-int(H*0.03),int(w2*0.04),b,rot=-2)
    elif kind=='stack':
        # 第 8 張：上面整個房間的全景（iPad 畫面的房間那一塊），下面走近看（iPhone 畫面的房間）
        pano=crop3('room2',(14,560,1018,1180),'ipad');near=crop3('home',(18,108,422,938),'iphone')
        b=max(8,W//130);pw=int(W*(0.9 if dev=='iphone' else 0.86));ph=int(pano.height*pw/pano.width)
        avail=H-int(H*0.03)-y0;nh=avail-ph-int(H*0.035);nw=int(near.width*nh/near.height)
        if nw>W*0.86:nw=int(W*0.86);nh=int(near.height*nw/near.width)
        framed(im,pano.resize((pw,ph),Image.LANCZOS),(W-pw)//2,y0,int(pw*0.03),b,rot=-1.2)
        framed(im,near.resize((nw,nh),Image.LANCZOS),(W-nw)//2,y0+ph+int(H*0.03),int(nw*0.05),b,rot=1.2)
    elif kind=='collage':
        cw=int(W*(0.78 if dev=='iphone' else 0.47));b=max(8,W//130)
        cards=[crop3(key,box,'ipad') for key,box,lz,le in what];hs=[int(c.height*cw/c.width) for c in cards]
        top=y0+int(fs*0.35);avail=H-int(H*0.03)-top;step=(avail-hs[-1])/(len(cards)-1)
        for k,(c,h) in enumerate(zip(cards,hs)):
            x=(W-cw)//2+int(W*0.035)*(-1 if k%2==0 else 1);y=int(top+k*step) if k<2 else int(top+avail-h)
            if k==1:y=int(top+hs[0]+(avail-hs[0]-hs[1]-hs[2])/2) if avail>sum(hs) else int(top+k*step)
            framed(im,c.resize((cw,h),Image.LANCZOS),x,y,int(cw*0.04),b,rot=(1.8,-1.8,1.5)[k])
            lab=what[k][2+li];pill(im,x+(cw*0.05 if k%2==0 else cw*0.95),y-int(fs*0.3),lab,int(fs*0.46),'l' if k%2==0 else 'r')
    elif kind=='cards' and dev=='ipad':
        # iPad：上面一張大的（學習報告），下面兩張並排
        cards=[crop3(key,box) for key,box,lz,le in what];gap=int(fs*0.7);lab_fs=int(fs*0.42);b=max(6,W//170)
        avail=H-int(H*0.03)-y0-2*gap;cw0=int(W*0.86);colw=int((cw0-int(W*0.04))/2)
        h0=int(cards[0].height*cw0/cards[0].width);hs=[int(c.height*colw/c.width) for c in cards[1:]]
        k_=min(1,avail/(h0+max(hs)));cw0=int(cw0*k_);colw=int(colw*k_);h0=int(h0*k_);hs=[int(h*k_) for h in hs]
        y=y0+gap+max(0,(avail-h0-max(hs))//2);x=(W-cw0)//2
        framed(im,cards[0].resize((cw0,h0),Image.LANCZOS),x,y,int(cw0*0.03),b);pill(im,x+int(cw0*0.03),y-int(lab_fs*1.05),'1  '+what[0][2+li],lab_fs,'l')
        y+=h0+gap
        for k,c in enumerate(cards[1:]):
            xx=x+k*(colw+(cw0-2*colw));framed(im,c.resize((colw,hs[k]),Image.LANCZOS),xx,y,int(colw*0.04),b)
            pill(im,xx+int(colw*0.04),y-int(lab_fs*1.05),f'{k+2}  '+what[k+1][2+li],lab_fs,'l')
    elif kind=='cards':
        cards=[crop3(key,box) for key,box,lz,le in what];gap=int(fs*0.62);lab_fs=int(fs*0.42)
        avail=H-int(H*0.03)-y0-gap*len(cards)
        s_=min(W*(0.9 if dev=='iphone' else 0.62)/max(c.width for c in cards),avail/sum(c.height for c in cards))
        y=y0+gap;b=max(6,W//170)
        for k,c in enumerate(cards):
            c2=c.resize((int(c.width*s_),int(c.height*s_)),Image.LANCZOS);x=(W-c2.width)//2
            framed(im,c2,x,y,int(c2.width*0.04),b)
            pill(im,x+int(c2.width*0.04),y-int(lab_fs*1.05),f'{k+1}  '+what[k][2+li],lab_fs,'l')
            y+=c2.height+gap
    foot=IAP[lang] if (iap and os.environ.get('IAPNOTE')) else ''  # 12-08 協調者：截圖不要出現購買字樣（預設不加）
    if foot:
        dr=ImageDraw.Draw(im);f3=ImageFont.truetype(FONT_M,int(W*0.02));fw=dr.textlength(foot,font=f3);dr.text(((W-fw)/2,H-int(H*0.025)),foot,font=f3,fill=FOOT)
    return im
def main():
    want=[int(x) for x in sys.argv[1].split(',')] if len(sys.argv)>1 else sorted(SPEC)
    # 字型缺字檢查
    from fontTools.ttLib import TTFont
    cm=TTFont(FT).getBestCmap();txt=''.join(''.join(v[3:]) for v in SPEC.values())+''.join(IAP.values())+''.join(a[2]+a[3] for a in CHIPS+GAMES+PARENT)+'123'
    miss=[c for c in set(txt) if c.strip() and c not in '{}\n' and ord(c) not in cm];assert not miss,('缺字',miss)
    done={}
    for lang in ('zh','en'):
        os.makedirs(f'{OUT}/{lang}',exist_ok=True)
        for dev in SIZE:
            for n in want:
                im=compose(dev,lang,n)
                if im is None:continue
                assert im.size==SIZE[dev]
                p=f'{OUT}/{lang}/{dev}-{n}.png';im.save(p);done[(lang,dev,n)]=p;print(lang,dev,n,'ok')
    # 總表（含之前做好的）
    for lang in ('zh','en'):
        rows=[]
        for dev in SIZE:
            row=[]
            for n in range(1,11):
                p=f'{OUT}/{lang}/{dev}-{n}.png'
                if os.path.exists(p):
                    x=Image.open(p).convert('RGB');TH=560;row.append((n,x.resize((x.width*TH//x.height,TH),Image.LANCZOS)))
            rows.append((dev,row))
        if not any(r for d,r in rows):continue
        LW=max(sum(t.width+14 for n,t in r)+14 for d,r in rows);sheet=Image.new('RGB',(LW,2*(560+70)+10),(46,32,96));dr=ImageDraw.Draw(sheet);fl=ImageFont.truetype(FONT_M,26)
        for ri,(dev,r) in enumerate(rows):
            yy=8+ri*(560+70);dr.text((14,yy),('iPhone 6.9 吋 1320×2868' if dev=='iphone' else 'iPad 13 吋 2064×2752')+f'　{lang}',font=fl,fill=(255,236,170));xx=14
            for n,t in r:sheet.paste(t,(xx,yy+38));dr.text((xx+4,yy+38+560+2),str(n),font=fl,fill=(236,226,255));xx+=t.width+14
        sheet.save(f'{OUT}/overview_{lang}.jpg',quality=85);print('overview',lang)
main()
