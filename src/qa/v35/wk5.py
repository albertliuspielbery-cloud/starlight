# Safari 引擎：新衣服、飾品、寵物配件、跳舞畫得一樣嗎。python3 wk5.py <princess|prince>
import sys;sys.path.insert(0,'/home/claude/w/s7/qa/v34/wk')
from wkl import *
hero=sys.argv[1] if len(sys.argv)>1 else 'princess'
w=WK(size=(1180,1000))
SH=r"""(()=>{const boy=HERO==='prince';const ids=ITEMS.filter(i=>i.slot==='dress'&&(boy?BFIT[i.id]:DRESS[i.id])).map(i=>i.id),pick=s=>ITEMS.filter(i=>i.slot===s).map(i=>i.id),H=pick('head'),P=pick('prop'),B=pick('back'),N=pick('neck'),E=pick('ear'),C=pick('clip'),W=pick('wrist'),SH=pick('shoe'),A=pick('petacc'),K=['kitty','fox','owlet','dino','puppy','swan','penguin'];const at=(L,i)=>L.length?L[i%L.length]:'';
const base=boy?{hair:'brown',hs:'b_side',skin:'light',eye:'blue'}:{hair:'brown',hs:'bun',skin:'light',eye:'violet'};let h='';
for(let i=__FROM;i<__FROM+48;i++){const lk=Object.assign({},base,{dress:at(ids,i),head:at(H,i),prop:at(P,i),back:i%3?at(B,i):'',neck:at(N,i),ear:at(E,i),clip:i%4?'':at(C,i),wrist:at(W,i),shoe:at(SH,i),petacc:''});const rig=i%2&&RIG.svgOf;let s='';try{s=rig?RIG.svgOf[boy?'b':'g'](lk,'').replace('<svg ','<svg class="rj rjm-up rj-frz" style="--rjt:.6" '):(boy?boySVG:princess)(lk,'','-6 -14 132 190')}catch(e){s='X'+e}h+=`<div style="width:98px;height:166px;float:left;overflow:hidden">${s}</div>`}
h+=A.slice(0,12).map((a,i)=>`<div style="width:98px;height:98px;float:left">${petSVG(at(K,i),a)}</div>`).join('');
const d=document.createElement('div');d.id='zz';d.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#EFE8FB;overflow:hidden';d.innerHTML=h+'<style>#zz svg{width:98px;height:100%;display:block}</style>';const o=document.getElementById('zz');if(o)o.remove();document.body.appendChild(d)})()"""
try:
    w.open(SAVE(name='小星'),hero=hero,v2=dict(V2),wait=4)
    for f in (0,48):
        w.ev(SH.replace('__FROM',str(f)));time.sleep(2.5);w.shot(O+f'w5_{hero}_{f}.png')
    print('ok')
finally:
    w.close()
