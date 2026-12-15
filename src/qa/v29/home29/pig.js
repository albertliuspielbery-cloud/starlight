const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],vp:{width:844,height:390},save:L.save40('princess',{chDone:55,progs:Array(55).fill(10),ch:54})});
await page.evaluate(()=>__ev("S.from='park';go('piggy5')"));await page.waitForTimeout(2000);
const cnt=()=>page.evaluate(()=>{const W=innerWidth,H=innerHeight;const o=[];document.querySelectorAll('#screen button').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>W+1||r.bottom>H+1||r.left<-1))o.push((e.className||e.id)+':'+Math.round(r.bottom))});return o.join(',')});
console.log('with',await cnt());await page.screenshot({path:'f_land_piggy5.jpg',type:'jpeg',quality:60});
await page.evaluate(()=>document.querySelector('#screen .pg5').classList.remove('h29up'));await page.waitForTimeout(300);console.log('without',await cnt());
await page.evaluate(()=>__ev("go('home29')"));await page.waitForTimeout(1500);await page.evaluate(()=>__ev("H29.active=true;S.from='park';go('pethouse')"));await page.waitForTimeout(2500);
console.log('pethouse back',await page.evaluate(()=>[...document.querySelectorAll('#screen .p88back,#pback')].map(b=>b.textContent).join('/')));
await b.close()})();
