# 在 WebKit 走過每個畫面，找「格子在、圖示縮成 0」的地方和程式錯誤
import sys
from wk import *
www=sys.argv[1];out=sys.argv[2]
FIND='''return (()=>{const O=[];document.querySelectorAll('svg').forEach(v=>{const r=v.getBoundingClientRect();if(r.width>1&&r.height>1)return;if(v.closest('defs,svg svg,[hidden]')||v.parentElement.closest('svg'))return;if(!v.querySelector('path,circle,rect,ellipse,g,use,image'))return;const cs=getComputedStyle(v);if(cs.display==='none'||cs.visibility==='hidden')return;for(let e=v.parentElement;e&&e!==document.body;e=e.parentElement){const c=getComputedStyle(e);if(c.display==='none'||c.visibility==='hidden'||+c.opacity===0)return}const p=v.parentElement.getBoundingClientRect();const w=v.getAttribute('width');if(w==='0')return;O.push([v.parentElement.tagName+'.'+(v.parentElement.className.baseVal??v.parentElement.className)+' < '+(v.parentElement.parentElement?v.parentElement.parentElement.tagName+'.'+(v.parentElement.parentElement.className.baseVal??v.parentElement.parentElement.className):''),Math.round(p.width)+'x'+Math.round(p.height),v.outerHTML.slice(0,90)])});return O})()'''
w=WK(www,port=4456,hport=8991);R={}
try:
    w.open(SAVE(),v2={'pig':1});K=w.ev('Object.keys(SCREENS)');a,z=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (0,999);print(len(K),a,z,flush=True);K=K[a:z]
    def rec(n):
        z=w.js(FIND);u={}
        for a,b,c in z:u.setdefault(a+' | '+b,[]).append(c)
        if u:R[n]={k:[len(v),v[0]] for k,v in u.items()}
    for k in K:
        t0=time.time()
        try:w.go(k,1.3);rec(k);print(k,round(time.time()-t0,1),R.get(k,''),flush=True)
        except Exception as e:R['ERR '+k]=str(e)[:160]
    er=w.js('return window.__errs');json.dump({'R':R,'errs':er},open(out,'w'),ensure_ascii=False,indent=1)
    for n,u in R.items():print(n,u if isinstance(u,str) else '\n   '+'\n   '.join(f'{k} ×{v[0]} {v[1][:70]}' for k,v in u.items()))
    print('errs',er[:8])
finally:w.close()
