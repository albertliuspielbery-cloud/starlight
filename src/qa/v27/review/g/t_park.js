// 2.7 GAME27：挖化石火山場、盪藤蔓新朋友、水盆新東西、獎品限量（2026-12-04 星光工作室）
const L=require('../../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const hero=process.env.HERO||'princess';const errs=[];
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:56,progs:Array(55).fill(10),ch:54})});
 const r=await page.evaluate(()=>__ev(`(()=>{const p=window.__P23;return {x:!!(p&&p.x),sord:p&&p.x&&p.x.SORD,dord:p&&p.DORD,ani:p&&p.ANI,fs:FS_ITEMS.map(x=>x[0]).filter(k=>k.startsWith('g27'))}})()`));
 console.log(JSON.stringify(r));
 await page.evaluate(()=>__ev(`go('fossil26')`));await page.waitForTimeout(1500);
 await page.screenshot({path:'f_menu.jpg',type:'jpeg',quality:80});
 for(const k of ['spino','pachy','eggs']){
  await page.evaluate(k=>__ev(`(()=>{const F=__P23.f;F.start('${k}','volcano');const n=F.parts();for(let i=0;i<n+1;i++)try{F.found(i)}catch(e){}})()`),k);
  await page.waitForTimeout(3800);
  await page.evaluate(()=>__ev(`(()=>{const F=__P23.f;const n=F.parts();for(let i=0;i<n;i++)F.place(i)})()`));
  await page.waitForTimeout(1800);
  await page.screenshot({path:`f_${k}.jpg`,type:'jpeg',quality:80});
  await page.evaluate(()=>__ev(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),go('fossil26'))`));await page.waitForTimeout(800)}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
