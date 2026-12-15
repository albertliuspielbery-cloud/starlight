const L=require('../../s7/lib.js');
// 郵差玩到結束，看收集品
(async()=>{const b=await L.chromium.launch();const ph=process.argv[2]==='ph';const {page,errs}=await L.open(b,{ver:'app',vp:ph?{width:390,height:844}:{width:1180,height:820},owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10)})});
page.on('console',m=>{const t=m.text();if(/gc29|n29d|KEEP/i.test(t))console.log('LOG',t)});
await page.evaluate(()=>__ev(`S.from='park';go('postgame')`));await page.waitForTimeout(1000);
await page.click('.gc9opt[data-v=box]');await page.click('#gc9go');
for(let r=0;r<12;r++){try{await page.waitForFunction(()=>{const h=document.querySelector('.pph');return (h&&!h.disabled)||[...document.querySelectorAll('button')].some(b=>/再玩一次/.test(b.textContent))},null,{timeout:40000})}catch(e){console.log('timeout',r);break}
 const end=await page.evaluate(()=>[...document.querySelectorAll('button')].some(b=>/再玩一次/.test(b.textContent)));if(end)break;
 if(r===1)await page.screenshot({path:__dirname+'/g_postgame_box2.jpg',type:'jpeg',quality:72});
 await page.evaluate(()=>{const k=document.getElementById('ppletter').dataset.k;document.querySelector(`.pph[data-k="${k}"]`).click()});await page.waitForTimeout(800)}
await page.waitForTimeout(1500);await page.screenshot({path:__dirname+'/g_postgame_end'+(ph?'_ph':'')+'.jpg',type:'jpeg',quality:72});
console.log('keep',await page.evaluate(()=>JSON.stringify(window.KEEP29&&KEEP29.list('stamp').map(x=>x.id))));
console.log(errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).join('\n'));try{require('fs').writeFileSync(__dirname+'/../review/keep_'+require('path').basename(__filename,'.js')+(process.env.TAG||'')+'.json',JSON.stringify(await page.evaluate(()=>window.KEEP29&&KEEP29.list?KEEP29.list():null)))}catch(e){console.log('dump',e.message)}
await b.close()})();
