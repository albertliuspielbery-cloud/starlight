import os
# 3.5 App 預覽影片（2027-01-01）：全部用 3.5 的新畫面重錄；心情題換成換裝間和塗色本。
# 3.4 App 預覽影片（2026-12-30，從 3.3 抄來）：開頭換新首頁、迷宮換成大迷宮、積木塔換成願望星，其他段用 3.3 的錄影（畫面沒變）
# 3.0 App 預覽影片組裝（M30，2026-12-08 星光工作室 Starlight Studio，著作權屬星光工作室）第 2 輪
# 真實 App 錄影（vid/<scene>/f_*.jpg＋times.json）→ 每段一個 mp4（30fps、886x1920、H.264 High 4.0、veryfast）→ concat → 加立體聲 AAC 256k 音軌
# 版面：最上面一條不透明字幕帶（整支影片都在，240px，字 84px，最多兩行）；App 畫面裁掉最上面一條狀態列，縮放放在字幕帶下面，左右補深色。
# 用法：python3 build_vid.py zh|en
import json,os,subprocess,sys
from PIL import Image,ImageDraw,ImageFont
D=os.path.dirname(os.path.abspath(__file__));V=D+'/vid';TMP=D+'/vtmp'
OUT=os.environ.get('OUT','/home/claude/w/store35/video')
FONT=os.environ.get('FONT','/home/claude/w/s7/font/GenSenRounded2TW-M.otf')
W,H,FPS=886,1920,30
BAND=240;BG='0x1C1440'
ENC=['-c:v','libx264','-preset','veryfast','-profile:v','high','-level','4.0','-pix_fmt','yuv420p','-b:v','9M','-minrate','9M','-maxrate','9M','-bufsize','9M','-x264-params','nal-hrd=cbr','-r',str(FPS)]
# 段落：資料夾、開始（App 秒）、長度、中文字幕、英文字幕、選項（te＝剪到這裡，後面停在最後一格；crop＝放大區域 x,y,w,h（錄影像素））
SCENES=[  # 3.5（2027/1/1）
 ('title',0.20,1.5,'給 4～6 歲的學習冒險','Learn Zhuyin and\nTraditional Chinese',{}),
 ('zy',   0.25,2.1,'邊玩邊學\n注音、英文、數學','Plus ABCs & math,\nall through play',{}),
 ('write',0.50,4.9,'注音筆順\n照教育部手冊','Zhuyin stroke order,\nstep by step',{}),
 ('help', 1.40,3.4,'答錯沒關係\n寵物會幫忙','No losing.\nTheir pet helps.',{}),
 ('wish', 0.60,3.0,'做到了\n就送他一顆願望星','Good job today?\nSend a wish star',{'full':1}),
 ('mzbig',2.40,2.8,'迷宮大冒險\n30 關，越走越大','Maze Adventure:\n30 levels to explore',{'full':1}),
 ('ward', 0.35,2.7,'公主、王子\n衣服自己搭','Dress up\nyour own way',{'full':1}),
 ('color',0.20,2.3,'塗色本\n喜歡什麼顏色都可以','A coloring book\nfull of friends',{'full':1}),
 ('play33',5.70,2.0,'寵物有自己的遊戲室','A playroom\nfor their pets',{'full':1}),
 ('report',0.95,1.9,'家長看得到學習報告','A learning report\nfor parents',{}),
 ('map',  0.10,3.0,'75 章故事\n一起去冒險吧！',"75 chapters.\nLet's go!",{'end':1,'full':1})
]
END={'zh':[('星光小冒險',132,(255,233,170)),('沒有廣告・可以離線玩',72,(255,255,255)),('給 4～6 歲的\n注音、英文、數學冒險',54,(236,228,255)),('部分章節需由家長購買完整版',42,(214,204,246))],
     'en':[('Starlight Adventure:\nZhuyin',86,(255,233,170)),('No ads. Works offline.',62,(255,255,255)),('In Traditional Chinese,\nfor ages 4–6',52,(236,228,255)),('Some chapters require the full\nversion, purchased by a parent',40,(214,204,246))]}
def fit(dr,t,size,maxw):
    while True:
        f=ImageFont.truetype(FONT,size)
        if max(dr.textlength(x,font=f) for x in t.split('\n'))<=maxw or size<24:return f,size
        size-=2
def caption_png(text,path):
    im=Image.new('RGBA',(W,H),(0,0,0,0));dr=ImageDraw.Draw(im)
    dr.rectangle([0,0,W,BAND],fill=(36,22,92,255));dr.rectangle([0,BAND-5,W,BAND],fill=(255,214,120,255))
    lines=text.split('\n');f,s=fit(dr,text,84,W-70);lh=int(s*1.22);tot=lh*len(lines)-int(s*0.22)
    y=(BAND-5-tot)/2-s*0.08;sw=max(1,round(s*0.025))
    for l in lines:
        tw=dr.textlength(l,font=f);dr.text(((W-tw)/2,y),l,font=f,fill=(255,233,170,255),stroke_width=sw,stroke_fill=(255,233,170,255));y+=lh
    im.save(path)
def end_png(lang,path,cap):
    caption_png(cap,path);im=Image.open(path);dr=ImageDraw.Draw(im)
    dr.rectangle([0,BAND,W,H],fill=(20,12,52,90))
    rows=[]
    for t,sz,c in END[lang]:
        f,s=fit(dr,t,sz,W-130)
        for l in t.split('\n'):rows.append((l,f,s,c))
    hh=sum(int(s*1.42) for l,f,s,c in rows)+100;y0=int(BAND+(H-BAND-hh)*0.42)
    dr.rounded_rectangle([36,y0,W-36,y0+hh],56,fill=(36,22,92,238),outline=(255,214,120,255),width=4)
    y=y0+48
    for l,f,s,c in rows:
        w_=dr.textlength(l,font=f);sw=max(1,round(s*0.025))
        dr.text(((W-w_)/2,y),l,font=f,fill=c+(255,),stroke_width=sw,stroke_fill=c+(255,));y+=int(s*1.42)
    im.save(path)
def run(cmd):
    r=subprocess.run(cmd,capture_output=True,text=True)
    if r.returncode!=0:print(r.stderr[-2000:]);raise SystemExit('ffmpeg 失敗')
def scene(lang,k,st,dur,cap,opt,i):
    d=f'{V}/{k}'
    if not os.path.exists(d+'/times.json'):print('  缺錄影',k);return None
    meta=json.load(open(d+'/times.json'));meta=meta if isinstance(meta,dict) else {'slow':1,'t':meta};K=meta['slow'];T=[(t-meta['t'][0])/K for t in meta['t']]
    te=opt.get('te',st+dur);n=len(T);files=[f'{d}/f_{j:05d}.jpg' for j in range(n)]
    lst=f'{TMP}/{k}.txt';L=[];last=None
    for j in range(n):
        if T[j]>te:break
        a=T[j];b=T[j+1] if j+1<n and T[j+1]<=te else st+dur+0.5
        a2,b2=max(a,st),min(b,st+dur)
        if b2<=a2:continue
        L.append(f"file '{files[j]}'\nduration {b2-a2:.4f}");last=files[j]
    L.append(f"file '{last}'");open(lst,'w').write('\n'.join(L)+'\n')
    out=f'{TMP}/{lang}_{i:02d}_{k}.mp4';tmp=out[:-4]+'.part.mp4'
    cw,ch=W-68,H-BAND  # 818x1680
    if 'crop' in opt:x,y,w,h=opt['crop'];pre=f'crop={w}:{h}:{x}:{y},'
    else:pre='crop=886:1820:0:100,'
    if opt.get('full'):pre=''
    fo='' if opt.get('end') else f',fade=out:st={dur-0.2:.2f}:d=0.2:color={BG}'
    fw=round(886*ch/1920/2)*2 if opt.get('full') else cw;px=(W-fw)//2
    vf=f'{pre}scale={fw}:{ch}:flags=lanczos,pad={W}:{H}:{px}:{BAND}:color={BG},fps={FPS},format=yuv420p,setsar=1,fade=in:st=0:d=0.2:color={BG}{fo}'
    cp=f'{TMP}/cap_{lang}_{k}.png'
    if opt.get('end'):
        end_png(lang,cp,cap);bp=f'{TMP}/band_{lang}.png';caption_png(cap,bp)
        # 結尾卡淡入時字幕帶不跟著淡：先疊只有字幕帶的圖，再疊會淡入的結尾卡
        fc=f'[0:v]{vf}[v];[2:v]format=rgba[b];[v][b]overlay=0:0[vb];[1:v]format=rgba,fade=in:st=0.1:d=0.5:alpha=1[c];[vb][c]overlay=0:0:shortest=1,format=yuv420p[o]'
        cmd=['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',lst,'-framerate',str(FPS),'-loop','1','-t',f'{dur:.3f}','-i',cp,'-framerate',str(FPS),'-loop','1','-t',f'{dur:.3f}','-i',bp,'-filter_complex',fc,'-map','[o]','-t',f'{dur:.3f}']+ENC+[tmp]
    else:
        caption_png(cap,cp)
        fc=f'[0:v]{vf}[v];[1:v]format=rgba[c];[v][c]overlay=0:0:shortest=1,format=yuv420p[o]'
        cmd=['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',lst,'-framerate',str(FPS),'-loop','1','-t',f'{dur:.3f}','-i',cp,'-filter_complex',fc,'-map','[o]','-t',f'{dur:.3f}']+ENC+[tmp]
    run(cmd);os.replace(tmp,out);return out
def main():
    lang=sys.argv[1] if len(sys.argv)>1 else 'zh'
    os.makedirs(TMP,exist_ok=True);os.makedirs(OUT,exist_ok=True);parts=[]
    for i,(k,st,dur,zc,ec,opt) in enumerate(SCENES):
        o=scene(lang,k,st,dur,zc if lang=='zh' else ec,opt,i)
        if o:parts.append(o)
    cl=f'{TMP}/{lang}_all.txt';open(cl,'w').write(''.join(f"file '{p}'\n" for p in parts))
    v=f'{TMP}/{lang}_v.mp4';run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',cl,'-c','copy',v+'.part.mp4']);os.replace(v+'.part.mp4',v)
    out=f'{OUT}/preview_{lang}.mp4';tmp=out[:-4]+'.part.mp4'
    run(['ffmpeg','-y','-v','error','-i',v,'-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-ac','2','-ar','48000','-shortest','-movflags','+faststart',tmp]);os.replace(tmp,out)
    r=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration,bit_rate:stream=codec_name,profile,level,width,height,r_frame_rate,channels,sample_rate,bit_rate','-of','compact',out],capture_output=True,text=True);print(r.stdout)
main()
