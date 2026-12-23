import json;from PIL import Image,ImageDraw,ImageFont
F='/home/claude/w/s7_c32/font/GenSenRounded2TW-M.otf';f=lambda s:ImageFont.truetype(F,s);N=json.load(open('xx/ba/names.json'))
w,h=330,220;cols=3;cw=2*w+8;top=96;rh=h+34;rows=-(-len(N)//cols);W=24+cols*(cw+24);H=top+rows*(rh+14)+46
O=Image.new('RGB',(W,H),'#FBF7FF');d=ImageDraw.Draw(O);d.text((24,14),'星光小冒險　十字標誌全部換成愛心和星星　前後對照',font=f(30),fill='#4A3A7A');d.text((24,56),'每一格：左邊＝換之前　右邊＝換之後（放大來看）',font=f(18),fill='#7A6AA0')
for i,n in enumerate(N):
    x=24+i%cols*(cw+24);y=top+i//cols*(rh+14);d.text((x,y),n,font=f(18),fill='#3A2A5A')
    for j in (0,1):O.paste(Image.open(f'xx/ba/{i}_{j}.png').convert('RGB').resize((w,h),Image.LANCZOS),(x+j*(w+8),y+27))
d.text((24,H-34),'2026-12-23　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）',font=f(17),fill='#7A6AA0');O.save('c33x_ba.jpg',quality=90);print(O.size)
