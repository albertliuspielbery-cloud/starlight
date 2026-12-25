# 介面第二輪修前修後總表（A33 2026-12-24）
from PIL import Image,ImageDraw,ImageFont
import os
H='/home/claude/w/s7_a31/';F=H+'font/GenSenRounded2TW-M.otf';D=H+'qa/v33/a34/shots/';f=lambda s:ImageFont.truetype(F,s)
def sheet(out,title,blocks,cw,ar,cols):
    M=30;G=18;W=2*M+cols*cw+(cols-1)*G;ih=round(cw*ar);blk=ih*2+130
    B=Image.new('RGB',(W,130+blk*len(blocks)+50),'#FFF8F0');d=ImageDraw.Draw(B);d.rectangle([0,0,W,100],fill='#5A4A9A');d.text((W/2,50),title,font=f(44),fill='#FFE9A8',anchor='mm')
    for bi,row in enumerate(blocks):
        y=120+bi*blk
        for j,(lab,a,b) in enumerate(row):
            x=M+j*(cw+G);d.text((x+cw/2,y+20),lab,font=f(26),fill='#5A3AB0',anchor='mm')
            for k,(p,t,c) in enumerate([(a,'修前','#9A8AA8'),(b,'修後','#E0567F')]):
                yy=y+42+k*(ih+34)
                if p and os.path.exists(p):
                    im=Image.open(p).convert('RGB');r=min(cw/im.width,ih/im.height);im=im.resize((round(im.width*r),round(im.height*r)),Image.LANCZOS);B.paste(im,(x+(cw-im.width)//2,yy))
                else: d.rectangle([x,yy,x+cw,yy+ih],outline='#D8C8F8',width=2)
                d.rectangle([x,yy,x+62,yy+32],fill=c);d.text((x+31,yy+16),t,font=f(22),fill='#fff',anchor='mm')
    d.text((W/2,B.height-24),'2026-12-24　星光工作室 Starlight Studio　著作權與 IP 屬於星光工作室',font=f(20),fill='#8A7AA8',anchor='mm')
    B.save(out,quality=86);print(out,B.size,os.path.getsize(out)//1024,'KB')
b=lambda n,v='ph402':D+f'before/{v}_{n}.jpg';a=lambda n,v='ph402':D+f'after/{v}_{n}.jpg';AU='/home/claude/w/s7/qa/v33/m33/aud2/'
P=lambda lab,n,o=None:(lab,o or b(n),a(n))
import sys
if 'ph' in sys.argv[1:] or len(sys.argv)<2:
    sheet(H+'qa/v33/a34/a34_ph1.jpg','手機直放（402×874）　故事頁、開場卡、過關卡',[[P('故事開場','st_hook74_a'),P('過關小故事','st_seg_a'),P('字最多的一頁','st_mid_b'),P('季完結','st_fin_b'),P('關卡開場','op_74_1'),P('過關','dn_0head'),P('選禮物','dn_pick')],
     [P('神祕禮物盒','dn_box'),P('選寶箱','dn_chest'),P('寶石雨','dn_rain'),P('章末的信','dn_chapter',b('dn_chapter')),P('拿到新衣服','dn_wear'),P('遊樂園大禮物','dn_g22b'),P('遊樂園有新東西','dn_bf')]],230,874/402,7)
    sheet(H+'qa/v33/a34/a34_ph2.jpg','手機直放（402×874）　自由練習、第一次打開、晚安房間',[[P('注音','pr_zy'),P('英文','pr_en'),P('數學','pr_ma'),P('生活','pr_li'),P('自然','pr_na')],[P('選主角','new0'),('取名字',b('new1'),a('new2')),P('休息時間','rest'),P('今天玩夠了','limit'),('休息好了','',a('rest_up'))]],300,874/402,5)
if 'pad' in sys.argv[1:] or len(sys.argv)<2:
    sheet(H+'qa/v33/a34/a34_pad.jpg','iPad 橫放（1180×820）',[[('注音',b('pr_zy','pad'),a('pr_zy','pad')),('生活',b('pr_li','pad'),a('pr_li','pad')),('選主角',b('new0','pad'),a('new0','pad'))],[('取名字',b('new1','pad'),a('new2','pad')),('休息時間',b('rest','pad'),a('rest','pad')),('今天玩夠了',b('limit','pad'),a('limit','pad'))]],560,820/1180,3)
