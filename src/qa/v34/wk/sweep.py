# 全部畫面在 WebKit 走一遍：圖示變 0、字超出框。用法 python3 sweep.py 402x874 princess day
from wkl import *
sz=tuple(map(int,sys.argv[1].split('x')));hero=sys.argv[2];ph=sys.argv[3];port=int(sys.argv[4]) if len(sys.argv)>4 else 4463
ICP="window.webkit=window.webkit||{};"
w=WK(size=sz,port=port,hport=port+4535)
R={}
try:
    v2=dict(V2);v2['tod36']='night' if ph=='night' else 'day'
    sv=SAVE(name='小星');
    if hero=='prince':sv['look']={'dress':'b_basic','pet':'unicorn'}
    w.open(sv,hero=hero,v2=v2,wait=3);K=json.loads(w.ev("JSON.stringify(Object.keys(SCREENS))"));print(len(K),K,flush=True)
    skip={'title'}
    for k in K:
        if k in skip:continue
        try:
            go(w,k,1.6);cur=w.ev('S.screen');r=w.js(AUD,'');w.js("document.querySelectorAll('.overlay').forEach(x=>x.remove())");r2=w.js(AUD,'')
            r=list(dict.fromkeys(r+r2));R[k]=r
            if r:w.shot(O+f'sw_{hero[:3]}_{sz[0]}_{k}.png');print(f'[{k}→{cur}]','\n   '.join(r[:10]),flush=True)
        except Exception as e:print('!!',k,str(e)[:200],flush=True)
    print('錯誤',w.js('return __errs.slice(0,10)'))
finally:w.close()
json.dump(R,open(O+f'sweep_{hero}_{sz[0]}.json','w'),ensure_ascii=False,indent=1);print('完成',len(R),'有問題',sum(1 for v in R.values() if v))
