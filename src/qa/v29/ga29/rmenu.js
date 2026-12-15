const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
for(const vp of [[390,844],[375,667]]){const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:vp[0],height:vp[1]},save:L.save40('princess',{chDone:45})});
await page.evaluate(()=>__ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('rocket26')})()`));await page.waitForTimeout(1800);
console.log(vp,await page.evaluate(()=>[...document.querySelectorAll('.r29card,.r26mc')].map(e=>{const r=e.getBoundingClientRect();return Math.round(r.left)+'-'+Math.round(r.right)}).join(' ')));
await page.screenshot({path:`rm_${vp[0]}.jpg`,type:'jpeg',quality:75});await ctx.close()}
console.log(errs.filter(e=>!/promo.json/.test(e)).slice(0,5));await b.close()})();
