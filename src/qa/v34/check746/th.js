// 換裝間：小圖（PNG）和直接畫的（SVG）逐件比
const R=require('/home/claude/w/s7/qa/v34/fin/r2.js');const {execSync}=require('child_process');(async()=>{const hero=process.argv[2]||'princess';const b=await R.launch();const p=await R.open(b,'c',{hero,tod:'day',scale:2});await R.w(p,800);await p.evaluate(()=>__ev("S.tutWard=1;S.newPrize=null;hush();going=false;S.from='title';go('wardrobe')"));await R.w(p,1500);
const tabs=await p.evaluate(()=>[...document.querySelectorAll('.ward .tab')].map(t=>t.dataset.s||t.dataset.slot||t.dataset.k||t.getAttribute('aria-label')));console.log(JSON.stringify(tabs));const sheets=[];
for(let i=0;i<tabs.length;i++){await p.evaluate(i=>document.querySelectorAll('.ward .tab')[i].click(),i);await R.w(p,900);let k=0;for(;k<60;k++){const n=await p.evaluate(()=>document.querySelectorAll('#opts .w90ph').length);if(!n)break;await R.w(p,500)}
 // 切走再回來：全部都是小圖
 for(let j=0;j<40;j++){const w=await p.evaluate(()=>window.__w90());if(!w.queue)break;await R.w(p,500)}
 await p.evaluate(i=>document.querySelectorAll('.ward .tab')[(i+1)%8].click(),i);await R.w(p,500);await p.evaluate(i=>document.querySelectorAll('.ward .tab')[i].click(),i);await R.w(p,900);
 const n=await p.evaluate(()=>{const L=[...document.querySelectorAll('#opts .opt[data-id]')].filter(o=>o.querySelector(':scope>img.w90img'));window.__L=L.map(o=>[o.dataset.id,o.querySelector('img.w90img').src]);return [document.querySelectorAll('#opts .opt[data-id]').length,L.length]});if(!n[1]){console.log(tabs[i],n.join('/'),'（不是用這種小圖）');continue}
 const S=90,C=Math.min(12,n[1]),H=Math.ceil(n[1]/C)*S;await p.setViewportSize({width:C*S,height:Math.max(200,H)});const fs=[];
 for(const m of ['svg','png']){await p.evaluate(([m,S,C])=>{let d=document.getElementById('zz9');if(d)d.remove();d=document.createElement('div');d.id='zz9';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#EDE2FA;display:grid;grid-template-columns:repeat('+C+','+S+'px);grid-auto-rows:'+S+'px';d.innerHTML=__L.map(([id,src])=>m==='png'?`<img src="${src}" style="width:${S}px;height:${S}px;object-fit:contain">`:__b33raw(__ev('ITEM["'+id+'"]')).replace(/^\s*<svg\b/,`<svg style="width:${S}px;height:${S}px;display:block"`)).join('');document.body.appendChild(d)},[m,S,C]);await p.evaluate(()=>document.getAnimations().forEach(a=>{try{if(a.effect.target.closest('#zz9'))a.cancel()}catch(e){}}));await R.w(p,500);const f=`/tmp/cz/mdl/th_${hero}_${i}_${m}.png`;await p.screenshot({path:f,clip:{x:0,y:0,width:C*S,height:H}});fs.push(f)}
 await p.evaluate(()=>document.getElementById('zz9').remove());await p.setViewportSize({width:402,height:874});await R.w(p,200);
 const r=execSync(`python3 - <<'P'
from PIL import Image,ImageChops
a=Image.open('${fs[0]}').convert('RGB');b=Image.open('${fs[1]}').convert('RGB');d=ImageChops.difference(a,b).convert('L');S=${S*2};C=${C};n=${n[1]};o=[]
for i in range(n):
    x,y=(i%C)*S,(i//C)*S;c=d.crop((x,y,x+S,y+S));h=c.histogram();o.append((sum(h[60:])/(S*S)*100,i))
o.sort(reverse=True);print(' '.join('%d:%.1f%%'%(i,v) for v,i in o[:6]))
P`).toString().trim();const ids=await p.evaluate(()=>__L.map(x=>x[0]));console.log(tabs[i],n.join('/'),'差最多：',r.split(' ').map(x=>ids[+x.split(':')[0]]+' '+x.split(':')[1]).join('、'))}
await b.close()})()
