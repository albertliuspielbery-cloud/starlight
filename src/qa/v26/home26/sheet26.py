# 樣張總表：手作 3 種（作品＋剪紙虛線）＋塗色頁 2 張（線稿＋示範上色）。直接把 SVG 轉 png 排版（不開遊戲）
import json,subprocess,os
from PIL import Image,ImageDraw,ImageFont
H=os.path.dirname(os.path.abspath(__file__));T=H+'/tmp/'
FT='/home/claude/w/s7_home26/font/GenSenRounded2TW-M.otf'
F=ImageFont.truetype(FT,26);Fm=ImageFont.truetype(FT,20);Fs=ImageFont.truetype(FT,16)
def png(name,size):
    subprocess.run(['rsvg-convert','-b','#FFFFFF','-w',str(size),'-h',str(size),T+name+'.svg','-o',T+name+'.png'],check=True);return Image.open(T+name+'.png').convert('RGB')
def craft_sheet():
    S=300;items=[('stars26','星座吊飾（第 28 章 飛鼠咻咻送）'),('hat26','生日派對帽（第 34 章 兔兔送，不放蠟燭）'),('butterfly26','紙蝴蝶（第 37 章 瓢蟲點點送）')]
    W=3*(S+40)+40;im=Image.new('RGB',(W,2*S+210),'#FFF8F0');d=ImageDraw.Draw(im)
    d.text((30,18),'2.6 手作小工坊新作品 3 種（2026-12-03 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）',fill='#3A2A5C',font=Fm)
    for j,(k,n) in enumerate(items):
        x=40+j*(S+40)
        im.paste(png(k+'_work',S),(x,60));d.rectangle([x-1,59,x+S,60+S],outline='#D8C8F0',width=2)
        d.text((x,60+S+8),n,fill='#3A2A5C',font=Fs)
        im.paste(png(k+'_cut',S//2),(x,S+110));d.text((x+S//2+12,S+150),'剪紙步驟：\n沿著虛線剪下',fill='#6A4AB0',font=Fs)
    im.save(H+'/sheet_craft26.png');print(H+'/sheet_craft26.png')
def col_sheet():
    S=420;info=json.load(open(T+'info.json'))
    W=2*(2*S+30)+60;im=Image.new('RGB',(W,S+130),'#FFF8F0');d=ImageDraw.Draw(im)
    d.text((30,18),'2.6 塗色本新頁 2 張：左線稿、右示範上色（2026-12-03 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）',fill='#3A2A5C',font=Fm)
    for j,(pid,n,nr,nf) in enumerate(info):
        x=30+j*(2*S+60)
        for i,kind in enumerate(['line','demo']):
            im.paste(png(pid+'_'+kind,S),(x+i*(S+20),60));d.rectangle([x+i*(S+20)-1,59,x+i*(S+20)+S,60+S],outline='#D8C8F0',width=2)
        d.text((x,60+S+10),f'{pid}　{n}（{nf} 塊，每塊都放得進手指大小的圓）',fill='#3A2A5C',font=Fs)
    im.save(H+'/sheet_col26.png');print(H+'/sheet_col26.png')
def gift_sheet():
    pass
craft_sheet();col_sheet()
