const L=require('../../s7/lib.js');
const E=(page,fn,arg)=>page.evaluate(s=>__ev(s),`(${fn.toString()})(${JSON.stringify(arg)})`);
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',save:L.save40('princess',{chDone:45,progs:Array(45).fill(10).concat(Array(10).fill(0))})});
 await E(page,c=>{V2.st19off=1;S.ch=c;show('chend')},34);await page.waitForTimeout(1200);
 console.log('st19off chend ->',await E(page,()=>S.screen));
 await E(page,c=>{V2.st19off=0;S.ch=c;go('chend')},34);await page.waitForTimeout(1200);
 console.log('go chend ->',await E(page,()=>S.screen));await b.close()})();
