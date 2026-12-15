const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54})});
 for(const ch of [41]){
 await page.evaluate(ch=>__ev(`(()=>{document.querySelectorAll('.overlay,#c48w').forEach(o=>o.remove());S.ch=${ch};const w=document.createElement('div');w.id='c48w';w.className='overlay';w.innerHTML='<div class="card reward" id="c48"></div>';document.body.appendChild(w);REWARD.chapter(document.getElementById('c48'),()=>{});setTimeout(()=>{const n=document.querySelector('#c48 #next');if(n)n.click()},300)})()`),ch);
 for(let t=0;t<40;t++){await page.waitForTimeout(1000);const ok=await page.evaluate(()=>{const n=document.querySelector('#c48 #next');if(n){n.click();return 0}const h=document.querySelector('#c48 h2');return h&&/得到|好棒/.test(h.textContent)?1:0});if(ok)break}if(ch===47)await page.screenshot({path:'prize48.jpg',type:'jpeg',quality:75});
 console.log(ch+1,await page.evaluate(()=>{const h=document.querySelector('#c48 h2');return h&&h.textContent}),await page.evaluate(()=>__ev(`S.roomOwned.includes('toy:g27otter')`)))}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
