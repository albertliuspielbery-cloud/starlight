# 直放大圖只看下半（場景的地面都在下面）
from PIL import Image,ImageDraw
W=300
for part,(a,b) in {'a':(1,18),'b':(19,36),'c':(37,50)}.items():
    n=b-a+1;cols=6;rows=-(-n//cols);h=int(W*771/358*.5)
    o=Image.new('RGB',(cols*(W+6),rows*(h+18)),'#fff');d=ImageDraw.Draw(o)
    for i,c in enumerate(range(a,b+1)):
        im=Image.open(f'/tmp/bP/c{c}.jpg').crop((0,385,358,771)).resize((W,h));x,y=(i%cols)*(W+6),(i//cols)*(h+18);o.paste(im,(x,y+16));d.text((x+2,y+2),f'c{c}',fill='#000')
    o.save(f'/tmp/PP{part}.jpg',quality=85);print(o.size)
