import sys;from PIL import Image,ImageDraw
# python3 cs.py out cols w dir keys...
o,cols,w,D=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];K=sys.argv[5:];I=[Image.open(f'{D}/{k}.jpg') for k in K];h=round(w*I[0].height/I[0].width)
O=Image.new('RGB',(cols*(w+4),-(-len(K)//cols)*(h+14)),'#fff');d=ImageDraw.Draw(O)
for i,k in enumerate(K):x,y=i%cols*(w+4),i//cols*(h+14);d.text((x+2,y),k,fill='#000');O.paste(I[i].resize((w,h),Image.LANCZOS),(x,y+13))
O.save(o,quality=86);print(O.size)
