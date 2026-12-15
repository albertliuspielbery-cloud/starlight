# 浴室主角臉 前後對照樣張（2026-12-04 星光工作室 Starlight Studio）
import sys
from PIL import Image,ImageDraw,ImageFont
FT='/home/claude/w/s7_art27/font/GenSenRounded2TW-M.otf'
F=ImageFont.truetype(FT,24);F2=ImageFont.truetype(FT,34)
vp=sys.argv[1] if len(sys.argv)>1 else '1180'
rows=[('1brush','刷牙（鏡子）'),('2tubfoam','洗澡・洗頭泡泡'),('2tubwet','洗澡・沖乾淨'),('3towel','擦乾（大毛巾）'),('3dryer','吹頭髮（浴袍）'),('4wash','洗手（鏡子）'),('5pj','睡前（睡衣）'),('6hair','梳頭髮')]
cw,ch=(360,250) if vp=='1180' else (180,390)
LW=200
COLS=[('b','princess','前：公主'),('a','princess','後：公主'),('b','prince','前：王子'),('a','prince','後：王子')] if vp=='1180' else [('a','princess','後：公主'),('a','prince','後：王子')]
W=Image.new('RGB',(max(LW+len(COLS)*(cw+10),1100),90+len(rows)*(ch+12)),'white');d=ImageDraw.Draw(W)
d.text((16,14),f'ART27 浴室主角的臉 前後對照（{"iPad 1180×820" if vp=="1180" else "iPhone 390×844"}，星光工作室 2026-12-04）',font=F2,fill='#4A2F90')
for j,(p,h,t) in enumerate(COLS):d.text((LW+j*(cw+10)+8,58),t,font=F,fill='#B0305A' if p=='b' else '#20885A')
for i,(k,n) in enumerate(rows):
    y=90+i*(ch+12);d.text((8,y+ch//2-14),n,font=F,fill='#3A2A55')
    for j,(p,h,_) in enumerate(COLS):
        try:W.paste(Image.open(f'{p}_{h}_{vp}_{k}.jpg').resize((cw,ch)),(LW+j*(cw+10),y))
        except Exception as e:d.text((LW+j*(cw+10)+10,y+10),'（沒有）',font=F,fill='#999')
W.save(f'sheet_浴室臉_前後對照_{vp}.jpg',quality=82)
