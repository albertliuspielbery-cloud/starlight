from PIL import Image,ImageDraw,ImageFont
f=ImageFont.truetype('/home/claude/w/s7/font/GenSenRounded2TW-M.otf',40);D='/tmp/cz/wk/';g=26
def sheet(out,L,h,crop):
    I=[Image.open(D+a+'.png').convert('RGB').crop(crop) for a,_ in L];I=[i.resize((round(i.width*h/i.height),h),Image.LANCZOS) for i in I]
    im=Image.new('RGB',(sum(i.width for i in I)+g*(len(I)+1),h+96+g),'#FBF7F0');d=ImageDraw.Draw(im);x=g
    for i,(a,c) in zip(I,L):d.text((x+(i.width-d.textlength(c,font=f))/2,26),c,font=f,fill='#4A2A7A');im.paste(i,(x,96));x+=i.width+g
    im.save(out,quality=90);print(im.size)
O='/home/claude/w/out34/'
sheet(O+'樣張_我的家_手機.jpg',[('h29o_c','現在'),('h29_c_day','改好的屋裡'),('h29y_c_day','改好的後院'),('h29_c_night','晚上')],1300,(30,320,774,1660))
I=[('h29o_a','現在'),('h29_a_day','改好的樣子')]
sheet(O+'樣張_我的家_平板.jpg',I,1000,(90,290,2270,1580))
