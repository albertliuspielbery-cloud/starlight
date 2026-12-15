// 手機橫放 844×390：小客人明信片正面
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:844,height:390},save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
 await page.waitForFunction(()=>__ev('!going'),null,{timeout:20000});await page.evaluate(()=>__ev(`go('visit25')`));
 await page.waitForSelector('.v25pc.front',{timeout:15000}).catch(()=>console.log('no front'));await page.waitForTimeout(1500);
 const m=await page.evaluate(()=>{const f=document.querySelector('.v25pc.front');if(!f)return null;const r=f.getBoundingClientRect(),i=f.querySelector('.v25pci').getBoundingClientRect(),t=f.querySelector('.v25pct');return {card:[r.left,r.top,r.width,r.height].map(Math.round),pic:[i.width,i.height].map(Math.round),txtOver:t.scrollHeight>t.clientHeight+1,vw:innerWidth,right:Math.round(r.right),btm:Math.round(r.bottom),fit:getComputedStyle(f.querySelector('img')).objectFit}});
 console.log(JSON.stringify(m));await page.screenshot({path:process.argv[2]||'s_pc_land.jpg',type:'jpeg',quality:82});
 console.log('errs',errs.filter(e=>!/promo|TUNNEL/.test(e)));await b.close()})();
