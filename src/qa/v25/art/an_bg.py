import json,glob,os,numpy as np,cv2
W='data/'
rows=[]
def metr(p):
    im=cv2.imread(p);
    if im is None: return None
    h,w=im.shape[:2]
    # 題目框內部（stage 內）：去掉上方 HUD 40px 和外框邊 24px
    roi=im[48:h-10,26:w-26]
    g=cv2.cvtColor(roi,cv2.COLOR_BGR2GRAY).astype(np.float32)
    lum=g.mean();std=g.std()
    R,G,B=[roi[:,:,i].astype(np.float32) for i in (2,1,0)]
    rg=R-G;yb=.5*(R+G)-B
    col=np.sqrt(rg.std()**2+yb.std()**2)+.3*np.sqrt(rg.mean()**2+yb.mean()**2)
    e=cv2.Canny(cv2.cvtColor(roi,cv2.COLOR_BGR2GRAY),60,140)
    edge=(e>0).mean()*100
    # 局部對比：8x8 區塊亮度標準差的中位數
    gg=cv2.resize(g,(g.shape[1]//8,g.shape[0]//8))
    return dict(lum=round(float(lum),1),std=round(float(std),1),col=round(float(col),1),edge=round(float(edge),2))
st={}
for f in glob.glob(W+'stage_*.json'):
    for o in json.load(open(f)): st[o['c']]=o
for c in range(1,56):
    p=W+f'bare_{c:02d}.png'
    m=metr(p) if os.path.exists(p) else None
    off=metr(W+f'bareoff_{c:02d}.png') if os.path.exists(W+f'bareoff_{c:02d}.png') else None
    o=st.get(c,{})
    rows.append(dict(c=c,bg=o.get('bg'),nodes=o.get('nodes'),off=o.get('offNodes'),veil=o.get('veil'),cls=o.get('cls'),dark=(o.get('dark') or '')[:40],m=m,moff=off))
for r in rows: print(r['c'],r['bg'],r['nodes'],r['off'],r['veil'],r['cls'],r['m'],r['moff'])
json.dump(rows,open('bg_metrics.json','w'),ensure_ascii=False)
