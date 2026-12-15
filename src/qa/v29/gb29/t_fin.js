const L=require('../../s7/lib.js');
const VP=process.env.VP==='se'?{width:375,height:667}:{width:390,height:844};const tag=process.env.VP||'ip';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:process.env.HERO||'prince',owned:['full'],errs,vp:VP,save:L.save40(process.env.HERO||'prince',{chDone:56,progs:Array(55).fill(10),ch:54,lite:false,liteUser:true})});
 await page.evaluate(()=>{if(!window.KEEP29){const M={};window.KEEP29={add(c,i,o){M[c]=M[c]||{};const n=!M[c][i];M[c][i]=o;return n?'new':'have'},has(c,i){return !!(M[c]&&M[c][i])},list(c){return Object.entries(M[c]||{}).map(([id,o])=>({cat:c,id,...o}))}}}});
 await page.evaluate(()=>{window.__gb29fsAll=1;__ev(`go('floatsink')`)});await page.waitForTimeout(1200);
 await page.evaluate(()=>{document.querySelector('.gb9card[data-k="guess"]').click();document.querySelector('.gb9go').click()});
 for(let r=0;r<8;r++){await page.waitForFunction(()=>document.querySelector('#fq .fbtn:not([disabled])'),null,{timeout:40000}).catch(()=>console.log('nb'));
  if(r===2){await page.waitForTimeout(300);await page.screenshot({path:`fin_fsq_${tag}.jpg`,type:'jpeg',quality:70})}
  await page.evaluate(()=>document.querySelector('#fq .fbtn').click());await page.waitForTimeout(1500)}
 await page.waitForFunction(()=>document.querySelector('#fagain'),null,{timeout:60000}).catch(()=>console.log('no end'));await page.waitForTimeout(1800);
 await page.screenshot({path:`fin_fsend_${tag}.jpg`,type:'jpeg',quality:70});
 console.log('got',await page.evaluate(()=>!!document.querySelector('.overlay .gb9got')),'float',await page.evaluate(()=>KEEP29.list('float').map(x=>x.name).join(',')));
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await page.evaluate(()=>__ev(`go('chef5')`));await page.waitForTimeout(1200);await page.evaluate(()=>document.querySelector('#ch5go').click());
 for(let g=0;g<3;g++){await page.waitForTimeout(2200);await page.evaluate(async()=>{for(let i=0;i<40;i++){const s=__CH5.state();if(!s||s.phase!=='make')break;__CH5.place(s.seq[s.put.length]);await new Promise(r=>setTimeout(r,150))}});
  await page.waitForTimeout(1200);await page.evaluate(()=>{const s=__CH5.state();const b=[...document.querySelectorAll('.ch5num')].find(x=>+x.dataset.v===s.seq.length);if(b)b.click()});await page.waitForTimeout(4500)}
 console.log('dish',await page.evaluate(()=>JSON.stringify(__GB29.chef.dish())),await page.evaluate(()=>JSON.stringify(KEEP29.list('recipe').map(x=>x.name))));
 await page.waitForTimeout(800);await page.screenshot({path:`fin_chefend_${tag}.jpg`,type:'jpeg',quality:70});
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
