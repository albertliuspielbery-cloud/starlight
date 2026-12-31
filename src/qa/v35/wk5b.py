# Safari 引擎：考試獎品、披風和帽子小圖、木馬火車氣球時鐘、換裝間、房間衣櫃。python3 wk5b.py <princess|prince>
import sys;sys.path.insert(0,'/home/claude/w/s7/qa/v34/wk')
from wkl import *
hero=sys.argv[1] if len(sys.argv)>1 else 'princess'
w=WK(size=(1180,900))
A=r"""(()=>{const boy=HERO==='prince';S.owned.push('gradcap','goldcape','examcup');try{exItemsSync()}catch(e){}window.__clk30off=1;const lk={dress:boy?'b_suit':'star',head:'gradcap',prop:'examcup',back:'goldcape',hair:'brown',neck:'',ear:'',clip:'',hs:boy?'b_side':'long',skin:'light',eye:boy?'blue':'violet',shoe:'',wrist:'',petacc:''};let h='';const add=(s,W=130,H=150)=>{h+=`<div style="width:${W}px;height:${H}px;float:left;overflow:hidden">${s}</div>`};
add((boy?boySVG:princess)(lk,'','-6 -14 132 190'),190,270);add(RIG.svgOf[boy?'b':'g'](lk,'').replace('<svg ','<svg class="rj rjm-up rj-frz" style="--rjt:.6" '),190,270);add(examBadgeSVG(),150,150);
const o=S.room.toy,c=S.room.clock;for(const k of ['horse','train','balloon']){S.room.toy=k;add(roomSVG().toy,170,170)}S.room.toy=o;for(const k of ['cat','round','star']){S.room.clock=k;add(rtClockSVG(new Date(2020,0,1,10,10)),130,130)}S.room.clock=c;
h+='<div style="clear:both"></div>';ITEMS.filter(i=>i.slot==='back').forEach(i=>add(W5.icon('back',i.id,boy)||'',86,96));ITEMS.filter(i=>i.slot==='head').forEach(i=>add(window.__b33raw(i),86,96));
const d=document.createElement('div');d.id='zz';d.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#EFE8FB;overflow:hidden';d.innerHTML=h+'<style>#zz svg{width:100%;height:100%;display:block}</style>';document.body.appendChild(d)})()"""
try:
    w.open(SAVE(name='小星'),hero=hero,v2=dict(V2),wait=4)
    w.ev(A);time.sleep(2.5);w.shot(O+f'w5b_{hero}_0.png')
    w.ev("(()=>{document.getElementById('zz').remove();S.tutWard=1;S.newPrize=null;go('wardrobe')})()");time.sleep(3);w.shot(O+f'w5b_{hero}_1.png')
    w.ev("(()=>{go('room')})()");time.sleep(3.5);w.ev("(()=>{const g=document.querySelector('.r19door.l');if(!g)return;const q=g.getBoundingClientRect();const e=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);if(e)['pointerdown','pointerup','click'].forEach(t=>e.dispatchEvent(new MouseEvent(t,{bubbles:true,clientX:q.left+q.width/2,clientY:q.top+q.height/2})))})()");time.sleep(2);w.shot(O+f'w5b_{hero}_2.png')
    print('ok',O)
finally:
    w.close()
