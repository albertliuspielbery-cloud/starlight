import json,sys
from PIL import Image,ImageDraw
k=sys.argv[1];step=float(sys.argv[2]);a=float(sys.argv[3]) if len(sys.argv)>3 else 0;W=150;n=int(sys.argv[4]) if len(sys.argv)>4 else 13
m=json.load(open(f'vid/{k}/times.json'));K=m['slow'];T=[(t-m['t'][0])/K for t in m['t']]
S=Image.new('RGB',(n*(W+3),W*1920//886+16),'white');d=ImageDraw.Draw(S)
for i in range(n):
    t=a+i*step
    if t>T[-1]:break
    j=max(q for q in range(len(T)) if T[q]<=t);im=Image.open(f'vid/{k}/f_{j:05d}.jpg');S.paste(im.resize((W,W*im.height//im.width)),(i*(W+3),14));d.text((i*(W+3),1),f'{k} {t:.1f}',fill='black')
S.save(f'/tmp/f_{k}.png')
