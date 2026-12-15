const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,vp:{width:390,height:844},save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54,lite:false,liteUser:true})});
 await page.evaluate(()=>{window.__gb29fsAll=1;__ev(`go('floatsink')`)});await page.waitForTimeout(1200);
 await page.evaluate(()=>{document.querySelector('.gb9card[data-k="guess"]').click();document.querySelector('.gb9go').click()});
 for(let r=0;r<8;r++){await page.waitForFunction(()=>document.querySelector('#fq .fbtn:not([disabled])'),null,{timeout:40000}).catch(()=>console.log('nb'));
  if(r===2){await page.waitForTimeout(300);await page.screenshot({path:'fin_fsq_ip.jpg',type:'jpeg',quality:70})}
  await page.evaluate(()=>document.querySelector('#fq .fbtn').click());await page.waitForTimeout(1500)}
 await page.waitForFunction(()=>document.querySelector('#fagain'),null,{timeout:60000}).catch(()=>console.log('no end'));await page.waitForTimeout(2000);
 await page.screenshot({path:'fin_fsend_ip.jpg',type:'jpeg',quality:70});
 console.log('got',await page.evaluate(()=>!!document.querySelector('.gb9got')),await page.evaluate(()=>KEEP29.list('float').length),await page.evaluate(()=>JSON.stringify((__ev('V2.keep29')||{})).length));
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
