const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:45,progs:Array(45).fill(10).concat([0,0,0,0,0,0,0,0,0,0])})});
page.on('console',m=>{if(/n29|vine/.test(m.text()))console.log('C',m.text())});
await page.evaluate(()=>__ev(`(()=>{document.body.classList.remove('lite');S.lite=false;document.querySelectorAll('.overlay').forEach(o=>o.remove());go('vine6')})()`));
await page.waitForTimeout(1000);await page.click('.vn29card[data-v="mid"]');
for(let i=0;i<8;i++){await page.waitForTimeout(800);console.log(await page.evaluate(()=>[...document.querySelectorAll('.vn29vine')].map(v=>v.className+'@'+v.style.left+'/'+(v.dataset.v||'')).join(' | ')+' T='+document.querySelector('#vn29w').style.transform))}
console.log(errs.slice(0,5));await b.close()})();
