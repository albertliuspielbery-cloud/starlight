# 線稿總表／示範圖：把 tmp/*.svg 轉 png 排在一起、標名稱
import json,subprocess,sys
from PIL import Image,ImageDraw,ImageFont
T='/home/claude/w/s7_col25/qa/v25/col25/tmp/';O='/home/claude/w/s7_col25/qa/v25/col25/'
info=json.load(open(T+'info.json'))
F=ImageFont.truetype('/home/claude/w/s7_col25/font/GenSenRounded2TW-M.otf',22);Fs=ImageFont.truetype('/home/claude/w/s7_col25/font/GenSenRounded2TW-M.otf',16)
def png(name,size=360):
    subprocess.run(['rsvg-convert','-b','#FFFFFF','-w',str(size),'-h',str(size),T+name+'.svg','-o',T+name+'.png'],check=True);return Image.open(T+name+'.png').convert('RGB')
def grid(kind,ids,cols,out,title,size=360):
    rows=(len(ids)+cols-1)//cols;cw,ch=size+30,size+64
    im=Image.new('RGB',(cols*cw+30,rows*ch+80),'#FFF8F0');d=ImageDraw.Draw(im)
    d.text((24,18),title,fill='#3A2A5C',font=F)
    for j,(pid,n,nr,nf) in enumerate(ids):
        x=30+(j%cols)*cw;y=64+(j//cols)*ch
        im.paste(png(pid+'_'+kind,size),(x,y));d.rectangle([x-1,y-1,x+size,y+size],outline='#D8C8F0',width=2)
        d.text((x,y+size+8),f'{pid}　{n}（{nf} 塊）',fill='#3A2A5C',font=Fs)
    im.save(O+out);print(O+out)
sel=sys.argv[1] if len(sys.argv)>1 else 'line'
if sel=='line':grid('line',info,3,'col25_sheet_line.png','2.5 塗色本新頁 9 張線稿（2026-12-03 星光工作室 Starlight Studio，著作權屬星光工作室）')
if sel=='demo':
    want=sys.argv[2].split(',') if len(sys.argv)>2 else [i[0] for i in info]
    grid('demo',[i for i in info if i[0] in want],len(want) if len(want)<4 else 3,'col25_demo.png','塗好色的示範（2026-12-03 星光工作室 Starlight Studio）',480)
if sel=='gift':grid('gift',info,5,'col25_gift_icons.png','禮物小圖 G25ART（2026-12-03 星光工作室）',160)
