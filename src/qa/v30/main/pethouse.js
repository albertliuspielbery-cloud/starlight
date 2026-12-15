const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();
for(const vp of (process.env.VPS?JSON.parse(process.env.VPS):[{width:1180,height:820},{width:820,height:1180},{width:1024,height:1366}])){
 const {page}=await L.open(b,{ver:'app',owned:['full'],vp,save:L.save40('princess',{chDone:55,ch:55})});
 await page.evaluate(()=>__ev(`(()=>{const ps=ITEMS.filter(x=>x.slot==='pet').map(x=>x.id);S.owned=Array.from(new Set((S.owned||[]).concat(ps)));saveP&&saveP();go('pethouse')})()`));
 await page.waitForTimeout(2500);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await page.screenshot({path:`qa/v30/main/ph_${vp.width}x${vp.height}.jpg`,quality:70,type:'jpeg'});
 const info=await page.evaluate(()=>{const sw=document.querySelector('.pswitch');return {n:sw?sw.children.length:0,w:sw?sw.scrollWidth:0,cw:sw?sw.clientWidth:0,cls:sw?sw.className:''}});
 console.log(vp.width,vp.height,JSON.stringify(info));
 await page.context().close()}
await b.close()})();
