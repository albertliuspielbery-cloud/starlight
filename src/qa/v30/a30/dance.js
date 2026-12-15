const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:60,ch:55,progs:Array(60).fill(10),sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`go('dance')`);await page.waitForTimeout(2500);await ev(`(()=>{const o=document.querySelector('.ch5mc button[data-v], .ch5mc .ch5opt, .ch5mc button');if(o)o.click();setTimeout(()=>{const g=[...document.querySelectorAll('button')].find(x=>/出發/.test(x.textContent));if(g)g.click()},400)})()`);await page.waitForTimeout(3500);
const modes=[];for(let k=0;k<7;k++){await page.waitForTimeout(2500);await ev(`(()=>{const t=window.__dq;const b=[...document.querySelectorAll('.dbub')].find(x=>x.dataset.v===String(t));if(b)b.click()})()`);
 await page.waitForTimeout(2600);modes.push(await ev(`(()=>{const b=document.querySelector('.dn30b');return (b?b.className+':'+b.textContent:'-')})()`));if(k===3)await page.screenshot({path:'shots/p3_dance.jpg',type:'jpeg',quality:75})}
console.log(modes.join(' | '));console.log('ERRS',errs.filter(e=>!/promo.json/.test(e)).slice(0,5));await b.close()})();
