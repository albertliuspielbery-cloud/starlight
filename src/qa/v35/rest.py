from PIL import Image,ImageChops
import json
for h in ['princess','prince']:
    im=Image.open(f'/tmp/cz/aud/rest_{h}.png').convert('RGB');J=json.load(open(f'/tmp/cz/aud/rest_{h}.json'));bad=[]
    for i,n in enumerate(J['n']):
        x=(i%J['c'])*J['W'];y=(i//J['c'])*2*J['H'];a=im.crop((x,y,x+J['W'],y+J['H']));b=im.crop((x,y+J['H'],x+J['W'],y+2*J['H']))
        d=ImageChops.difference(a,b).convert('L').point(lambda v:255 if v>40 else 0);c=sum(1 for v in d.getdata() if v)
        if c>14: bad.append((c,n,d.getbbox(),i))
    bad.sort(reverse=True);print(h,len(J['n']),'套，不一樣：',len(bad));print(' '.join(f'{n}:{c}{bb}' for c,n,bb,i in bad[:40]))
