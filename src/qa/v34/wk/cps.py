import sys
from PIL import Image
pre=sys.argv[1];h=int(sys.argv[2]);L=sys.argv[3].split(',')
I=[Image.open(f'/tmp/cz/wk/cp_{pre}_{n}.png').convert('RGB') for n in L];I=[i.resize((int(i.width*h/i.height),h),Image.LANCZOS) for i in I]
s=Image.new('RGB',(sum(i.width+10 for i in I),h),'white');x=0
for i in I:s.paste(i,(x,0));x+=i.width+10
s.save('/tmp/cz/wk/_cps.png');print(s.size)
