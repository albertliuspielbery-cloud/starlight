import json,math
from PIL import Image,ImageDraw,ImageFont
D=json.load(open('dump10.json'))
F=ImageFont.truetype('/home/claude/w/s7_a30/font/GenSenRounded2TW-M.otf',26)
FN=ImageFont.truetype('/home/claude/w/s7_a30/font/GenSenRounded2TW-M.otf',18)
C=[(255,70,130),(40,150,255),(40,190,90),(250,160,30)]
S=3;cell=300;cols=5;ks=list(D);rows=(len(ks)+cols-1)//cols
im=Image.new('RGB',(cols*cell,rows*(cell+40)+50),'white');d=ImageDraw.Draw(im)
d.text((10,8),'第十季新字筆順總表（A30；數字＝第幾筆、圓點＝起筆、箭頭＝收筆；注音照教育部《國語注音符號手冊》筆順圖）',fill=(70,40,160),font=FN)
for i,k in enumerate(ks):
    x0=(i%cols)*cell;y0=50+(i//cols)*(cell+40)
    v=D[k];d.text((x0+10,y0),k+f'（{len(v["f"][0])} 畫）',fill=(40,30,90),font=F)
    oy=y0+36
    if v['g']=='four':
        for y,c in [(12,(200,200,220)),(38,(200,200,220)),(64,(242,167,167)),(90,(200,200,220))]:d.line([(x0+5*S,oy+y*S),(x0+95*S,oy+y*S)],fill=c,width=2)
    else:
        d.rectangle([x0+4*S,oy+4*S,x0+96*S,oy+96*S],outline=(200,200,220),width=2)
        d.line([(x0+50*S,oy+4*S),(x0+50*S,oy+96*S)],fill=(225,225,240));d.line([(x0+4*S,oy+50*S),(x0+96*S,oy+50*S)],fill=(225,225,240))
    for j,st in enumerate(v['f'][0]):
        P=[(x0+a*S,oy+b*S) for a,b in st];c=C[j%4]
        d.line(P,fill=c,width=7,joint='curve')
        d.ellipse([P[0][0]-9,P[0][1]-9,P[0][0]+9,P[0][1]+9],fill=c);d.text((P[0][0]-5,P[0][1]-11),str(j+1),fill='white',font=FN)
        a,b=P[-2],P[-1];an=math.atan2(b[1]-a[1],b[0]-a[0])
        d.polygon([b,(b[0]-14*math.cos(an-.5),b[1]-14*math.sin(an-.5)),(b[0]-14*math.cos(an+.5),b[1]-14*math.sin(an+.5))],fill=c)
im.save('strokes10.png');print(im.size)
