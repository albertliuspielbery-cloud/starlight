// 雨林盪藤蔓 2.9 實拍（2026-12-05 星光工作室）
const L=require('../../s7/lib.js');
const VP=(process.env.VP||'1180x820').split('x').map(Number);const W=process.env.W||'';const D=process.env.D||'mid';const P=process.env.P||'v';
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:VP[0],height:VP[1]},save:L.save40('princess',{chDone:45,progs:Array(45).fill(10).concat([0,0,0,0,0,0,0,0,0,0])})});
await page.addInitScript(()=>{});
if(!process.env.REAL)await page.evaluate(()=>{window.KEEP29=window.KEEP29||{_l:[],add(c,i,o){this._l.push([c,i,o&&o.name]);return 'new'},has(){return false}}});
await page.evaluate(()=>__ev(`(()=>{document.body.classList.remove('lite');try{S.lite=false}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('vine6')})()`));
await page.waitForTimeout(1500);
const shot=async n=>{await page.screenshot({path:`${P}_${n}.jpg`,type:'jpeg',quality:80})};
await shot(0);
if(W)await page.evaluate(w=>__ev(`(()=>{})()`),W);
await page.click(`.vn29card[data-v="${D}"]`);await page.waitForTimeout(3000);
const nb=()=>0;const tapOk=async()=>{return page.evaluate(()=>__ev(`(()=>{const vs=[...document.querySelectorAll('.vn29vine.c')];const want=+document.querySelector("#vn29st").dataset.next;const v=vs.find(x=>+x.dataset.v===want);if(!v)return 'none';v.querySelector('.vn29ban').click();return want})()`))};
for(let i=0;i<12;i++){if(await page.evaluate(()=>document.querySelectorAll("#vn29got i.on").length>=10))break;
 for(let k=0;k<20;k++){const ok=await page.evaluate(()=>!!document.querySelector('.vn29vine.c:not(.in) .vn29ban:not(.got)')||!!document.querySelector('.vn29way'));if(ok)break;await page.waitForTimeout(300)}
 if(await page.$('.vn29way')){await page.waitForTimeout(600);await shot('fork');await page.click('.vn29way.'+(process.env.R||'down'));await page.waitForTimeout(1500);}
 for(let k=0;k<20;k++){const ok=await page.evaluate(()=>!!document.querySelector('.vn29vine.c:not(.in) .vn29ban:not(.got)'));if(ok)break;await page.waitForTimeout(300)}
 if(i===1)await shot(1);
 const r=await tapOk();
 if(i===2){await page.waitForTimeout(nb());for(const k of [0,1,2,3]){await page.waitForTimeout(300);await shot('sw'+k)}}
 await page.waitForTimeout(2200);
 if(i===7)await shot(3);
}
await page.waitForTimeout(2500);await shot('4boat');
await page.waitForTimeout(3500);await shot('5end');
console.log(await page.evaluate(()=>JSON.stringify(window.KEEP29._l||window.KEEP29.list().map(x=>[x.cat,x.id,x.name,(x.svg||'').length]))));
console.log(errs.filter(e=>!/promo.json/.test(e)).slice(0,8));try{require('fs').writeFileSync(__dirname+'/../review/keep_'+require('path').basename(__filename,'.js')+(process.env.TAG||'')+'.json',JSON.stringify(await page.evaluate(()=>window.KEEP29&&KEEP29.list?KEEP29.list():null)))}catch(e){console.log('dump',e.message)}
await b.close()})();
