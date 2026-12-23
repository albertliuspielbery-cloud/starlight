import sys,glob,re;from PIL import Image,ImageDraw
o,cols,w,D=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
F=sorted(glob.glob(D+'/b*.jpg'),key=lambda p:[int(x) for x in re.findall(r'\d+',p.split('/')[-1])]);I=[Image.open(p).convert('RGB') for p in F];h=round(w*I[0].height/I[0].width)
O=Image.new('RGB',(cols*(w+4),-(-len(I)//cols)*(h+13)),'#fff');d=ImageDraw.Draw(O)
for i,(p,im) in enumerate(zip(F,I)):
    x,y=i%cols*(w+4),i//cols*(h+13);d.text((x+2,y),p.split('/')[-1][1:-4],fill='#000');O.paste(im.resize((w,h),Image.LANCZOS),(x,y+12))
O.save(o,quality=85);print(O.size)
