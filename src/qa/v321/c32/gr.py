import sys;from PIL import Image,ImageDraw
o,cols,w,D=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];K=sys.argv[5:]
h=w//2;O=Image.new('RGB',(cols*(w+4),-(-len(K)//cols)*(h+14)),'#fff');d=ImageDraw.Draw(O)
for i,k in enumerate(K):
    im=Image.open(f'{D}/{k}.jpg').convert('RGB').resize((w,h),Image.LANCZOS);q=ImageDraw.Draw(im)
    for g in range(100,800,100): q.line([(g*w/800,0),(g*w/800,h)],fill='#ff00aa');q.text((g*w/800+1,0),str(g),fill='#ff0000')
    for g in range(50,400,50): q.line([(0,g*h/400),(w,g*h/400)],fill='#ff66cc');q.text((0,g*h/400),str(g),fill='#ff0000')
    x,y=i%cols*(w+4),i//cols*(h+14);d.text((x+2,y),k,fill='#000');O.paste(im,(x,y+13))
O.save(o,quality=84);print(O.size)
