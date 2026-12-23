import json,sys;from PIL import Image,ImageDraw,ImageFont
# python3 xsheet.py 資料夾 out 每列 大小 [起 迄]
D,o,cols,s=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);R=[r for r in json.load(open(D+'/list.json')) if len(r)>5]
if len(sys.argv)>5:R=R[int(sys.argv[5]):int(sys.argv[6])]
F=ImageFont.truetype('/home/claude/w/s7_c32/font/GenSenRounded2TW-M.otf',11);O=Image.new('RGB',(cols*(s+6),-(-len(R)//cols)*(s+30)),'#fff');d=ImageDraw.Draw(O)
for i,r in enumerate(R):
    x,y=i%cols*(s+6),i//cols*(s+30);d.text((x,y),f'{r[0]} {r[1]}'[:18],font=F,fill='#000');d.text((x,y+12),f'{r[5][:4]} {r[2]}{r[4]} x{r[6]}',font=F,fill='#c03')
    try:O.paste(Image.open(D+'/'+r[5]).convert('RGB').resize((s,s),Image.LANCZOS),(x,y+26))
    except Exception as e:pass
O.save(o,quality=86);print(o,O.size,len(R))
