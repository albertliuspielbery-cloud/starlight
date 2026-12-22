// 除錯：滑鼠來回刷細菌（A32 2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
await ev(`go('dent32')`);await W(1200);await ev(`document.querySelector('.gc9opt[data-v="brush"]').click();document.querySelector('#gc9go').click()`);await W(1500);
for(let k=0;k<30;k++){await W(400);const s=await ev(`JSON.stringify({gm:document.querySelectorAll('.dt32gm:not(.pop)').length,pz:!!document.querySelector('.dt32pz'),cur:__dt32state().cur,bench:!!document.querySelector('.dt32bench.on')})`);const o=JSON.parse(s);
 if(o.gm&&!o.pz){break}if(o.cur)await ev(`__dt32auto()`)}
const bx=await page.evaluate(()=>{const g=document.querySelector('.dt32gm:not(.pop)');const r=g.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return [r.left+r.width/2,r.top+r.height/2,r.width,e&&e.className&&String(e.className.baseVal!=null?e.className.baseVal:e.className),e&&e.tagName]});
console.log('germ',bx);
for(let a=0;a<4;a++){const bx=await page.evaluate(()=>{const g=document.querySelector('.dt32gm:not(.pop)');if(!g)return null;const r=g.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});if(!bx)break;
 await page.mouse.move(bx[0]-30,bx[1]);await page.mouse.down();for(let j=0;j<4;j++){await page.mouse.move(bx[0]+30,bx[1],{steps:4});await page.mouse.move(bx[0]-30,bx[1],{steps:4})}await page.mouse.up();await W(200);
 console.log(a,bx.map(Math.round),await ev(`JSON.stringify({left:document.querySelectorAll('.dt32gm:not(.pop)').length,pop:document.querySelectorAll('.dt32gm.pop').length})`))}
console.log(await ev(`JSON.stringify({hits:window.__dt32hits||0,mv:window.__dt32mv||0,pop:document.querySelectorAll('.dt32gm.pop').length})`));
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,5));await b.close()})();
