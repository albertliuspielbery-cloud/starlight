const L=require('../../s7/lib.js');
const E=(page,fn,arg)=>page.evaluate(s=>__ev(s),`(${fn.toString()})(${JSON.stringify(arg)})`);
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',errs,save:L.save40('princess',{chDone:45,progs:Array(45).fill(10).concat(Array(10).fill(0))})});
 for(const c of [24,29,44]){
 console.log(c,await E(page,c=>{S.ch=c;const tr=[];const o=window.show;window.__tr=tr;
   return JSON.stringify({big:!!(window.TH93&&TH93.TH&&TH93.TH.big),pmode:S.pmode||0,st19off:V2.st19off||0})},c));
 await E(page,c=>{S.ch=c;show('chend')},c);await page.waitForTimeout(800);
 console.log(' ->',await E(page,()=>S.screen+' '+((document.querySelector('.st19text')||{}).textContent||'')));}
 await b.close()})();
