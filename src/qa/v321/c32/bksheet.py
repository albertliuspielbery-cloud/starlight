import sys,json;from PIL import Image,ImageDraw
# python3 bksheet.py out cols w dir 書號…
o,cols,w,D=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];B=[int(x) for x in sys.argv[5:]];T=json.load(open('bk_txt.json'));I=[(i,j) for i in B for j in range(len(T[i]['p']))]
h=w//2;O=Image.new('RGB',(cols*(w+4),-(-len(I)//cols)*(h+14)),'#fff');d=ImageDraw.Draw(O)
for n,(i,j) in enumerate(I):
    x,y=n%cols*(w+4),n//cols*(h+14);d.text((x+2,y),f'{i}.{j} {T[i]["id"]}',fill='#000');O.paste(Image.open(f'{D}/b{i}_{j}.jpg').resize((w,h),Image.LANCZOS),(x,y+13))
O.save(o,quality=86);print(O.size)
