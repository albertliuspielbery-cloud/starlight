const L=require('../../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const hero=process.env.HERO||'princess';const errs=[];const shops=(process.env.SHOPS||'book').split(',');
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:56,progs:Array(55).fill(10),ch:54})});
 for(const sh of shops){await page.evaluate(s=>{window.__ca24shop=s;__ev(`go('cashier')`)},sh);await page.waitForTimeout(4000);
  await page.screenshot({path:`ca_${sh}.jpg`,type:'jpeg',quality:80})}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
