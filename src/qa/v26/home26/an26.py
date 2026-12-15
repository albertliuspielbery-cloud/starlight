# 區塊分析（照 C43.analyze：由上往下，太小的拿掉看底下；這裡只量每塊的內切圓直徑和面積）
import json,subprocess,sys,numpy as np
from PIL import Image
from scipy import ndimage
T='/home/claude/w/s7_home26/qa/v26/home26/tmp/'
info=json.load(open(T+'info.json'));bad=0;PTS={}
for pid,n,nr,nf in info:
    subprocess.run(['rsvg-convert',T+pid+'_lab.svg','-o',T+pid+'_lab.png'],check=True)
    a=np.array(Image.open(T+pid+'_lab.png').convert('RGB')).astype(int)
    L=np.where(a[:,:,2]==10,a[:,:,0],-1)
    out=[]
    for k in range(1,nr+1):
        m=(L==k)
        if not m.any(): out.append((k-1,0,0));continue
        d=ndimage.distance_transform_edt(m)
        din=2*d.max()/2;area=m.sum()/4
        out.append((k-1,round(din,1),int(area)));yy,xx=np.unravel_index(np.argmax(d),d.shape);PTS.setdefault(pid,[]).append([k-1,round(xx/2,1),round(yy/2,1)])
    fails=[o for o in out if not (o[1]>=20 or (o[1]>=12 and o[2]>=700))]
    bad+=len(fails)
    print(pid,n,'區塊',nf,'不合格',fails, 'min',min(o[1] for o in out))
json.dump(PTS,open(T+'pts.json','w'));sys.exit(1 if bad else 0)
