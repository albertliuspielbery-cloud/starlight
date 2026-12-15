const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const {page,errs}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10),ch:54})});
await page.evaluate(()=>{__ev("S.lite=true");document.body.classList.add('lite')});
await page.evaluate(()=>__ev("go('home29')"));await page.waitForTimeout(1500);
await page.evaluate(()=>document.querySelector('.h29hit[data-k="craft23"]').click());await page.waitForTimeout(2000);const s1=await page.evaluate(()=>__ev('S.screen'));
await page.evaluate(()=>document.querySelector('#screen .p88back').click());await page.waitForTimeout(1500);const s2=await page.evaluate(()=>__ev('S.screen'));
const anim=await page.evaluate(()=>[...document.querySelectorAll('#screen .h29 *')].filter(e=>getComputedStyle(e).animationName!=='none').length);
await page.evaluate(()=>__ev("go('pethouse')"));await page.waitForTimeout(6000);const tr=await page.evaluate(()=>[...document.querySelectorAll('#screen .pbig,#screen .p19pal')].map(e=>e.style.translate||'-').join(','));
console.log({s1,s2,anim,tr},errs.filter(e=>!/promo/.test(e)).slice(0,3));await b.close()})();
