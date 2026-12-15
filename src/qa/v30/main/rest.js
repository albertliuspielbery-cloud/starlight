const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();
for(const vp of [{width:1180,height:820},{width:390,height:844}]){
 const {page}=await L.open(b,{ver:'app',owned:['full'],vp});
 const ev=s=>page.evaluate(x=>__ev(x),s);
 await ev(`hush();go('world')`);await page.waitForTimeout(1200);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await ev(`parentPanel()`);await page.waitForTimeout(1200);
 await ev(`(()=>{const r=document.querySelector('.s8row[data-c="time"]');if(r)r.click()})()`);await page.waitForTimeout(1000);
 console.log(vp.width, await ev(`JSON.stringify([[...document.querySelectorAll('[data-rest]')].map(b=>b.textContent),[...document.querySelectorAll('[data-rl]')].map(b=>b.textContent)])`));
 await page.click('[data-rl="30"]').catch(e=>console.log('click',e.message));
 console.log(await ev('V2.restLen'));
 await page.screenshot({path:`qa/v30/main/rest_${vp.width}.jpg`,type:'jpeg',quality:70,fullPage:false});
 await page.context().close()}
await b.close()})();
