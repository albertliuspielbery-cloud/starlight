const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54,lite:false,liteUser:true})});
 await page.evaluate(()=>{const M={};window.KEEP29={add(c,i,o){M[c]=M[c]||{};const n=!M[c][i];M[c][i]=o;return n?'new':'have'},list(c){return Object.entries(M[c]||{}).map(([id,o])=>({id,...o}))}}});
 await page.evaluate(()=>__ev(`go('chef5')`));await page.waitForTimeout(1200);await page.evaluate(()=>{document.querySelector('#ch5modes .ch5opt[data-v="fruit"]').click();document.querySelector('#ch5go').click()});
 for(let g=0;g<3;g++){await page.waitForFunction(()=>{const s=__CH5.state();return s&&s.phase==='make'&&s.put.length===0},null,{timeout:20000}).catch(()=>console.log('nomake'));await page.waitForTimeout(600);
  console.log('seq',await page.evaluate(()=>__CH5.state().seq.join(',')));
  await page.evaluate(async()=>{for(let i=0;i<40;i++){const s=__CH5.state();if(!s||s.phase!=='make')break;__CH5.place(s.seq[s.put.length]);await new Promise(r=>setTimeout(r,150))}});
  await page.waitForFunction(()=>document.querySelector('.ch5num'),null,{timeout:15000}).catch(()=>console.log('nonum'));
  await page.evaluate(()=>{const s=__CH5.state();const b=[...document.querySelectorAll('.ch5num')].find(x=>+x.dataset.v===s.seq.length);if(b)b.click()});
  await page.waitForFunction(n=>__GB29.chef.dish().length>n,g,{timeout:20000}).catch(()=>console.log('norec'));console.log('dish',g)}
 await page.waitForFunction(()=>document.querySelector('.ch5ov'),null,{timeout:20000}).catch(()=>console.log('no end'));await page.waitForTimeout(800);
 console.log(await page.evaluate(()=>JSON.stringify(KEEP29.list('recipe').map(x=>x.id))));
 await page.screenshot({path:'dish_end.jpg',type:'jpeg',quality:70});
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
