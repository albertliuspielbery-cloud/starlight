const L=require('../../s7/lib.js');
const VP=process.env.VP==='ip'?{width:390,height:844}:process.env.VP==='land'?{width:844,height:390}:{width:1180,height:820};const tag=process.env.VP||'ipad';
(async()=>{const b=await L.chromium.launch();const hero=process.env.HERO||'princess';const errs=[];
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,vp:VP,save:L.save40(hero,{chDone:56,progs:Array(55).fill(10),ch:54,lite:false,liteUser:true})});
 await page.evaluate(()=>{if(!window.KEEP29){const M={};window.KEEP29={add(c,i,o){M[c]=M[c]||{};const n=!M[c][i];M[c][i]=o;return n?'new':'have'},has(c,i){return !!(M[c]&&M[c][i])},list(c){return Object.entries(M[c]||{}).map(([id,o])=>({cat:c,id,...o}))},__M:M}}});
 const G=(process.env.G||'cashier,floatsink,lift').split(',');
 if(G.includes('cashier')){await page.evaluate(()=>__ev(`go('cashier')`));await page.waitForTimeout(1500);
  await page.screenshot({path:`ca_menu_${tag}.jpg`,type:'jpeg',quality:78});
  await page.evaluate(()=>{document.querySelector('.gb9card').click();document.querySelector('.gb9go').click()});
  await page.waitForFunction(()=>document.querySelector('#ctable .citem'),null,{timeout:20000}).catch(()=>console.log('no items'));
  await page.waitForTimeout(700);await page.evaluate(()=>__GB29.ca.drop());await page.waitForTimeout(1500);
  await page.screenshot({path:`ca_play_${tag}.jpg`,type:'jpeg',quality:78});
  // answer all rounds quickly
  for(let r=0;r<6;r++){await page.waitForFunction(()=>window.__c90q&&document.querySelector('#cq .dbub'),null,{timeout:20000}).catch(()=>{});
   const ok=await page.evaluate(()=>{const t=__c90q.t;const b=[...document.querySelectorAll('#cq .dbub')].find(x=>+x.dataset.v===t);if(b){b.click();return 1}return 0});await page.waitForTimeout(3200)}
  await page.waitForFunction(()=>document.querySelector('#cagain'),null,{timeout:30000}).catch(()=>console.log('no end'));await page.waitForTimeout(600);
  await page.screenshot({path:`ca_end_${tag}.jpg`,type:'jpeg',quality:78});
  console.log('keep shop',await page.evaluate(()=>JSON.stringify(KEEP29.list('shop').map(x=>x.name))))}
 if(G.includes('floatsink')){await page.evaluate(()=>__ev(`go('floatsink')`));await page.waitForTimeout(1500);
  await page.screenshot({path:`fs_menu_${tag}.jpg`,type:'jpeg',quality:78});
  await page.evaluate(()=>{document.querySelector('.gb9card[data-k="guess"]').click();document.querySelector('.gb9go').click()});
  for(let r=0;r<8;r++){await page.waitForFunction(()=>document.querySelector('#fq .fbtn:not([disabled])'),null,{timeout:30000}).catch(()=>console.log('no btn',r));
   if(r===0){await page.waitForTimeout(600);await page.screenshot({path:`fs_q_${tag}.jpg`,type:'jpeg',quality:78})}
   await page.evaluate(()=>{const b=document.querySelector('#fq .fbtn');if(b)b.click()});
   if(r===1){await page.waitForTimeout(2200);await page.screenshot({path:`fs_drop_${tag}.jpg`,type:'jpeg',quality:78})}
   await page.waitForTimeout(1200)}
  await page.waitForFunction(()=>document.querySelector('#fagain'),null,{timeout:60000}).catch(()=>console.log('no fs end'));await page.waitForTimeout(600);
  await page.screenshot({path:`fs_end_${tag}.jpg`,type:'jpeg',quality:78});
  console.log('keep float',await page.evaluate(()=>KEEP29.list('float').length), await page.evaluate(()=>__ev('FS_ITEMS.length')))}
 if(G.includes('lift')){await page.evaluate(()=>__ev(`go('floatsink')`));await page.waitForTimeout(1200);
  await page.evaluate(()=>{document.querySelector('.gb9card[data-k="lift"]').click();document.querySelector('.gb9go').click()});
  for(let r=0;r<4;r++){await page.waitForFunction(()=>document.querySelector('.gb9hb:not([disabled])'),null,{timeout:30000}).catch(()=>console.log('no hb',r));await page.waitForTimeout(400);
   if(r===0){await page.evaluate(()=>{const b=[...document.querySelectorAll('.gb9hb')].find(x=>['rock','spoon'].includes(x.dataset.k));b.click()});await page.waitForTimeout(1500);await page.screenshot({path:`lf_wrong_${tag}.jpg`,type:'jpeg',quality:78});await page.waitForTimeout(3500)}
   await page.evaluate(()=>{const b=[...document.querySelectorAll('.gb9hb:not([disabled])')].find(x=>!['rock','spoon'].includes(x.dataset.k));b.click()});
   if(r===0){await page.waitForTimeout(2600);await page.screenshot({path:`lf_ok_${tag}.jpg`,type:'jpeg',quality:78})}
   await page.waitForTimeout(3500)}
  await page.waitForFunction(()=>document.querySelector('#gb9again'),null,{timeout:40000}).catch(()=>console.log('no lift end'));await page.waitForTimeout(500);
  await page.screenshot({path:`lf_end_${tag}.jpg`,type:'jpeg',quality:78})}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));try{require('fs').writeFileSync(__dirname+'/../review/keep_'+require('path').basename(__filename,'.js')+(process.env.TAG||'')+'.json',JSON.stringify(await page.evaluate(()=>window.KEEP29&&KEEP29.list?KEEP29.list():null)))}catch(e){console.log('dump',e.message)}
await b.close()})();
