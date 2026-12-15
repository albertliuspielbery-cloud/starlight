const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,progs:Array(55).fill(10),ch:54})});
 const ev=s=>page.evaluate(x=>__ev(x),s);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 for(const scr of ['pethouse']){await ev(`go('${scr}')`);await page.waitForTimeout(2500);await page.evaluate(()=>document.body.classList.remove('lite'));await page.waitForTimeout(500);
  console.log(scr,await page.evaluate(()=>{const s=[...document.querySelectorAll('svg.g7pm')];const an=document.getAnimations().map(a=>a.animationName).filter(Boolean);const g7=an.filter(n=>/^g7/.test(n));return JSON.stringify({g7pm:s.length,g7anims:g7.length,names:[...new Set(g7)],lite:document.body.classList.contains('lite'),rm:matchMedia('(prefers-reduced-motion:reduce)').matches})}))}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
