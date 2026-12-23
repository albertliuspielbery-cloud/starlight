import json,os;from PIL import Image,ImageDraw,ImageFont
F='/home/claude/w/s7_c32/font/GenSenRounded2TW-M.otf';f=lambda s:ImageFont.truetype(F,s);T=json.load(open('bk_txt.json'))
NM=json.load(open('bk_nm.json')) if os.path.exists('bk_nm.json') else {}
def sheet(out,title,items,cols,w,q=86):
    h=w//2;gap=8;cw=w*2+gap;top=92;rh=h+30;rows=-(-len(items)//cols);W=cols*(cw+22)+22;H=top+rows*(rh+12)+44
    O=Image.new('RGB',(W,H),'#FBF7FF');d=ImageDraw.Draw(O);d.text((22,14),title,font=f(30),fill='#4A3A7A');d.text((22,54),'每一格：左邊＝改之前　右邊＝改之後',font=f(18),fill='#7A6AA0')
    for i,(b,p) in enumerate(items):
        x=22+i%cols*(cw+22);y=top+i//cols*(rh+12);d.text((x,y),f'第 {b} 本《{T[b]["t"] if "t" in T[b] else NM.get(str(b),T[b]["id"])}》第 {p+1} 頁',font=f(16),fill='#3A2A5A')
        for j,D in enumerate(('bkb','bkp')):O.paste(Image.open(f'{D}/b{b}_{p}.jpg').convert('RGB').resize((w,h),Image.LANCZOS),(x+j*(w+gap),y+24))
    d.text((22,H-32),'2026-12-23　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）',font=f(17),fill='#7A6AA0');O.save(out,quality=q);print(out,O.size,len(items))
A=lambda B:[(b,p) for b in B for p in range(len(T[b]['p']))]
sheet('c33bk_all1.jpg','星光小冒險　故事書內頁前後對照（一）第 0～8 本',A(range(0,9)),3,360)
sheet('c33bk_all2.jpg','星光小冒險　故事書內頁前後對照（二）第 9～16 本',A(range(9,17)),3,360)
sheet('c33bk_all3.jpg','星光小冒險　故事書內頁前後對照（三）第 21、22 本，和第 18、20 本修好的頁',A([21,22])+[(18,5),(18,6),(18,7),(20,3),(20,4)],3,360)
sheet('c33bk_12.jpg','星光小冒險　故事書內頁前後對照（抽 12 頁）',[(0,4),(1,0),(2,0),(4,4),(5,2),(6,3),(7,4),(9,4),(11,4),(12,2),(14,3),(16,1)],2,600,88)
