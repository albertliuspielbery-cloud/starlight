from PIL import Image
import os,sys
names=sys.argv[2].split(',');W=int(sys.argv[3]) if len(sys.argv)>3 else 280;cols=int(sys.argv[4]) if len(sys.argv)>4 else 7
ims=[]
for n in names:
    for d in (sys.argv[5].split(',') if len(sys.argv)>5 else ['iphone','ipad']):
        p=f'raw/{d}-{n}.png'
        if os.path.exists(p):im=Image.open(p).convert('RGB');ims.append(im.resize((W,round(im.height*W/im.width))))
h=max(i.height for i in ims);R=(len(ims)+cols-1)//cols
S=Image.new('RGB',(cols*(W+4),R*(h+4)),'white')
for k,i in enumerate(ims):S.paste(i,(k%cols*(W+4),k//cols*(h+4)))
S.save(sys.argv[1],quality=85);print(S.size)
