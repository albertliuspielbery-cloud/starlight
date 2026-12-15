const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,voice:true,save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54,lite:false,liteUser:true})});
 require('fs').writeFileSync('t29.json',JSON.stringify(await page.evaluate(()=>window.__T29),null,1));
 await page.evaluate(()=>__ev(`go('cashier')`));await page.waitForTimeout(1500);
 await page.evaluate(()=>{document.querySelector('.gb9card').click();document.querySelector('.gb9go').click()});
 await page.waitForFunction(()=>document.querySelector('#ctable .citem'),null,{timeout:30000}).catch(()=>{});await page.evaluate(()=>__GB29.ca.drop());await page.waitForTimeout(800);
 await page.evaluate(()=>document.querySelector('.gb9drop').click());await page.waitForTimeout(1500);
 await page.evaluate(()=>__ev(`go('floatsink')`));await page.waitForTimeout(1500);
 await page.evaluate(()=>{document.querySelector('.gb9card[data-k="lift"]').click();document.querySelector('.gb9go').click()});
 for(let r=0;r<4;r++){await page.waitForFunction(()=>document.querySelector('.gb9hb:not([disabled])'),null,{timeout:30000}).catch(()=>{});await page.waitForTimeout(300);
  if(r<2){await page.evaluate(()=>{const b=[...document.querySelectorAll('.gb9hb')].find(x=>['rock','spoon'].includes(x.dataset.k));b.click()});await page.waitForTimeout(5000)}
  await page.evaluate(()=>{const b=[...document.querySelectorAll('.gb9hb:not([disabled])')].find(x=>!['rock','spoon'].includes(x.dataset.k));b.click()});await page.waitForTimeout(5500)}
 await page.waitForTimeout(2000);
 await page.evaluate(()=>{__ev('FS_N=8');window.__gb29fsGo=1;__ev(`go('floatsink')`)});
 for(let r=0;r<8;r++){await page.waitForFunction(()=>document.querySelector('#fq .fbtn:not([disabled])'),null,{timeout:40000}).catch(()=>console.log('nb'));await page.evaluate(()=>document.querySelector('#fq .fbtn').click());await page.waitForTimeout(1500)}
 await page.waitForFunction(()=>document.querySelector('#fagain'),null,{timeout:60000}).catch(()=>console.log('no end'));await page.waitForTimeout(1500);
 await page.screenshot({path:'fs_end_v.jpg',type:'jpeg',quality:70});
 const d=await L.voiceDump(page);console.log('TTS',JSON.stringify(d.tts));
 console.log('NOVOICE',JSON.stringify([...new Set(d.said.filter(x=>!x.ok).map(x=>x.t))]));
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
