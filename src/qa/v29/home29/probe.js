const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const {page,errs}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10),ch:54,owned:['puppy','kitty','fox','unicorn']})});
for(const s of ['pethouse','title']){await page.evaluate(s=>__ev(`S.from='park';go('${s}')`),s);await page.waitForTimeout(2500);
await page.evaluate(()=>document.querySelectorAll('.overlay button').forEach(b=>/好棒/.test(b.textContent)&&b.click()));await page.waitForTimeout(500);
const r=await page.evaluate(()=>{const out=[];document.querySelectorAll('#screen svg.p8r, #screen svg.g7pm').forEach(sv=>{const ch=[];let e=sv;for(let i=0;i<5&&e;i++){const b=e.getBoundingClientRect();ch.push((e.tagName+'.'+String(e.className&&e.className.baseVal!=null?e.className.baseVal:e.className).replace(/ /g,'.')).slice(0,60)+(e.id?'#'+e.id:'')+'['+Math.round(b.left)+','+Math.round(b.top)+','+Math.round(b.width)+'x'+Math.round(b.height)+' pos='+getComputedStyle(e).position+']');e=e.parentElement}out.push(ch.join(' < '))});return out.join('\n')});
console.log('==',s,'\n'+r);await page.screenshot({path:`probe_${s}.jpg`,type:'jpeg',quality:55})}
console.log(errs.filter(e=>!/promo/.test(e)).slice(0,3));await b.close()})();
