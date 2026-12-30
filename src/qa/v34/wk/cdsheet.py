from PIL import Image,ImageDraw,ImageFont
F='/home/claude/w/s7/font/GenSenRounded2TW-M.otf'
def sheet(out,rows,cap,crop=(0,240*2//1,804,1700)):
    f=ImageFont.truetype(F,40);W=804;g=28;h=crop[3]-crop[1]
    im=Image.new('RGB',(len(cap)*W+(len(cap)+1)*g,len(rows)*(h+g)+110),'#FBF7F0');d=ImageDraw.Draw(im)
    for i,c in enumerate(cap):
        x=g+i*(W+g);w=d.textlength(c,font=f);d.text((x+(W-w)/2,30),c,font=f,fill='#4A2A7A')
        for j,r in enumerate(rows):im.paste(Image.open(r[i]).convert('RGB').crop(crop),(x,100+j*(h+g)))
    im=im.resize((im.width*3//4,im.height*3//4),Image.LANCZOS);im.save(out,quality=90);print(im.size)
D='/tmp/cz/wk/cd_'
sheet('/home/claude/w/out34/樣張_卡片和背景分開.jpg',[[f'{D}{m}_{z}.png' for m in ('0','a','b','ab')] for z in ('home','games')],['現在','做法一：地面深一點','做法二：卡片改單色底','兩個一起（建議）'],crop=(0,480,804,1690))
