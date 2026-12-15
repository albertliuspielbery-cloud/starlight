const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:60,ch:55,progs:Array(60).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);await ev(`setCh(55);startLevel(1)`);await page.waitForTimeout(900);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);
for(let k=0;k<8;k++){await ev(`hush();S.lock=false;S.qs=['same30:heavy','quiz:亞洲鄰居'];S.q=0;renderQ()`);await page.waitForTimeout(700);if(await ev(`!!document.querySelector('.s10seat svg[viewBox="0 0 100 100"] path[d^="M66 56"]')`))break}
await page.waitForTimeout(800);await page.screenshot({path:'shots/m_heavy.jpg',type:'jpeg',quality:78});await b.close()})();
