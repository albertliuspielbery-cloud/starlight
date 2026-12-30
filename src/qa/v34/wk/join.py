import sys
from PIL import Image
o=sys.argv[1];L=[Image.open(f'/tmp/cz/wk/{n}.png').convert('RGB') for n in sys.argv[2:]]
W=sum(i.width for i in L)+10*(len(L)-1);s=Image.new('RGB',(W,max(i.height for i in L)),'white');x=0
for i in L:s.paste(i,(x,0));x+=i.width+10
s.save(o);print(s.size)
