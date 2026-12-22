import sys,glob
from PIL import Image,ImageDraw
a,z,cols,w,out=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
fs=[f for f in sorted(glob.glob('st/s*.jpg')) if a<=int(f.split('/s')[1][:2])<=z]
im=Image.open(fs[0]);h=round(w*im.height/im.width);rows=-(-len(fs)//cols);o=Image.new('RGB',(cols*(w+4),rows*(h+13)),'#fff');d=ImageDraw.Draw(o)
for i,f in enumerate(fs):
    x,y=i%cols*(w+4),i//cols*(h+13);o.paste(Image.open(f).resize((w,h),Image.LANCZOS),(x,y+12));d.text((x+2,y),f[4:-4],fill='#000')
o.save(out,quality=82);print(len(fs),o.size)
