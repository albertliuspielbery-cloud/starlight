const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page,errs}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10)})});
page.on('console',m=>{const t=m.text();if(/gc29|n29d/i.test(t))console.log('LOG',t)});
await page.evaluate(()=>__ev(`S.from='park';go('dance')`));await page.waitForTimeout(1000);
await page.click('.gc9opt[data-v=star]');await page.click('#gc9go');
for(let r=0;r<20;r++){try{await page.waitForFunction(()=>document.querySelector('.dbub')||[...document.querySelectorAll('button')].some(b=>/再玩一次/.test(b.textContent)),null,{timeout:40000})}catch(e){console.log('timeout',r);break}
 if(await page.evaluate(()=>[...document.querySelectorAll('button')].some(b=>/再玩一次/.test(b.textContent))))break;
 if(r===2)await page.screenshot({path:__dirname+'/g_dance_star2.jpg',type:'jpeg',quality:72});
 await page.evaluate(()=>{const t=__ev('window.__dq');const b=[...document.querySelectorAll('.dbub')].find(x=>x.dataset.v===t);if(b)b.click()});await page.waitForTimeout(900)}
await page.waitForTimeout(1500);await page.screenshot({path:__dirname+'/g_dance_end.jpg',type:'jpeg',quality:72});
console.log('keep',await page.evaluate(()=>JSON.stringify(window.KEEP29&&KEEP29.list('dance').map(x=>x.id))));
await page.evaluate(()=>__ev(`S.from='park';go('recyclesort')`));await page.waitForTimeout(800);await page.click('.gc9opt[data-v=park]');await page.click('#gc9go');
await page.evaluate(()=>__ev('GC29')); await page.waitForTimeout(3000);
// 叫小客人馬上出來看位置
await page.evaluate(()=>__ev(`GC29.guest(document.getElementById('rcscene'),()=>true,{who:['bunny'],gift:'leaf',y:96,w:11,end:32,min:10,max:20})`));await page.waitForTimeout(3200);
await page.screenshot({path:__dirname+'/g_recycle_guest.jpg',type:'jpeg',quality:72});
console.log(errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).join('\n'));await b.close()})();
