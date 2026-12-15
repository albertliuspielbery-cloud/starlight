const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
for(const ch of [41,48]){
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:ch-1,ch:ch-1,progs:Array(55).fill(0).map((x,i)=>i<ch-1?10:0),owned:[],roomOwned:[]}),v2:{rwq27:{[ch]:{g:2,r:1,p:1}}}});
 const o0=await page.evaluate(()=>__ev('JSON.stringify(S.owned)'));
 await page.evaluate(ch=>__ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${ch-1});const w=document.createElement('div');w.className='overlay';w.innerHTML='<div class="card"><div class="rbody" id="c48"></div></div>';document.body.appendChild(w);window.__h=[];REWARD.chapter(document.getElementById('c48'),()=>{window.__fin=1})})()`),ch);
 for(let t=0;t<30;t++){await page.waitForTimeout(700);const f=await page.evaluate(()=>{const h=document.querySelector('#c48 h2');if(h&&window.__h[window.__h.length-1]!==h.textContent)window.__h.push(h.textContent);const n=[...document.querySelectorAll('#c48 button')].find(x=>!x.disabled);if(n)n.click();return __ev('!!window.__fin')});if(f)break}
 console.log(ch,await page.evaluate(()=>JSON.stringify(window.__h)),await page.evaluate(o0=>__ev(`JSON.stringify({new:S.owned.filter(x=>!${o0}.includes(x)).map(id=>id+':'+(ITEM[id]||{}).name),room:S.roomOwned})`),o0));
 await ctx.close()}
console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
