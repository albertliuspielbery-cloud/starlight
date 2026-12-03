const L=require('../s7/lib');
(async()=>{const b=await L.chromium.launch();
for(const hero of ['princess','prince']){const errs=[];
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:20,ch:20,progs:Array(20).fill(10),wallet:200,tutWard:1})});
 const r=await page.evaluate(()=>__ev(`JSON.stringify({G25:!!window.G25,n:G25.ITEMS&&G25.ITEMS.length,vd:!!window.__v25data,see:Object.keys(window.G25SEE||{}),art:Object.keys(window.G25ART||{}).length,h25:!!window.H25})`));
 await page.evaluate(()=>__ev("go('park')"));await page.waitForTimeout(2500);
 await page.evaluate(()=>__ev("go('room')"));await page.waitForTimeout(1500);
 await page.evaluate(()=>__ev("go('coloring')"));await page.waitForTimeout(1500);
 console.log(hero,r,'errs',errs.slice(0,5));}
await b.close()})();
