const L=require('../../s7/lib.js');const {chromium}=require('playwright');
const sz=process.argv[2]||'pad';const VP={pad:{width:1180,height:820},ph:{width:390,height:844}}[sz];
(async()=>{const b=await chromium.launch();
const {page,errs}=await L.open(b,{ver:'app',owned:['full'],vp:VP,save:L.save40('princess',{chDone:55,progs:Array(55).fill(10),ch:54,owned:['puppy','kitty','fox','unicorn']}),v2:{starName:'小星'}});
await page.evaluate(()=>{__ev("S.lite=false");document.body.classList.remove('lite')});
for(const s of (process.argv[3]||'pethouse,title').split(',')){await page.evaluate(s=>__ev(`S.from='park';go('${s}')`),s);await page.waitForTimeout(1500);
 await page.evaluate(()=>document.querySelectorAll('.overlay button').forEach(b=>/好棒|之後再說/.test(b.textContent)&&b.click()));
 const seen=new Set(),walk=new Set();let n=0;
 for(let i=0;i<24;i++){await page.waitForTimeout(500);if(i<6)await page.evaluate(()=>document.querySelectorAll('.overlay button').forEach(b=>/好棒|之後再說/.test(b.textContent)&&b.click()));const r=await page.evaluate(()=>[...document.querySelectorAll('.h29roam')].map(e=>e.style.translate+'|'+((e.querySelector('svg.p8w')||(window.PET28&&PET28.state(e).walk))?'W':'')+'|'+(e.querySelector('svg')&&e.querySelector('svg').getAttribute('class')||'').match(/p8n[LR]/)));
  r.forEach((x,j)=>{seen.add(j+':'+x.split('|')[0]);if(x.split('|')[1])walk.add(j)});if(i===10)await page.screenshot({path:`roam_${sz}_${s}.jpg`,type:'jpeg',quality:60});}
 const cls=await page.evaluate(()=>[...document.querySelectorAll('.h29roam')].map(e=>e.className+' '+(e.querySelector('svg')||{}).getAttribute('class')).join(' / '));
 // 點寵物
 const before=await page.evaluate(()=>{const e=document.querySelector('.h29roam');return e&&e.style.translate});
 await page.evaluate(()=>{const e=document.querySelector('.h29roam');e&&e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))});await page.waitForTimeout(1500);
 const after=await page.evaluate(()=>{const e=document.querySelector('.h29roam');return e&&e.style.translate});
 console.log(s,'positions',seen.size,'walkSeen',[...walk],'tap',before,'->',after,'\n ',cls.slice(0,300))}
console.log(errs.filter(e=>!/promo/.test(e)).slice(0,3));await b.close()})();
