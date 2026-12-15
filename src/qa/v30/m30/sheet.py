import sys
from PIL import Image
fs=sys.argv[2:];out=sys.argv[1]
ims=[Image.open(f).convert('RGB') for f in fs];h=min(i.height for i in ims)
ims=[i.resize((i.width*h//i.height,h)) for i in ims]
W=sum(i.width for i in ims)+10*len(ims);S=Image.new('RGB',(W,h),'white');x=0
for i in ims:S.paste(i,(x,0));x+=i.width+10
sc=min(1,2000/W);S=S.resize((int(S.width*sc),int(S.height*sc)));S.save(out,quality=82)
