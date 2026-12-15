// 火箭飛行 2.9 實拍
const L=require('../../s7/lib.js');const P=process.env.P||'r';const VP=(process.env.VP||'1180x820').split('x').map(Number);
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:VP[0],height:VP[1]},save:L.save40('princess',{chDone:45,progs:Array(45).fill(10).concat([0,0,0,0,0,0,0,0,0,0])})});
if(!process.env.REAL)await page.evaluate(()=>{window.KEEP29={_l:[],add(c,i,o){this._l.push([c,i,o&&o.name,o&&o.svg&&o.svg.length]);return 'new'},has(){return false}}});
await page.evaluate(()=>__ev(`(()=>{document.body.classList.remove('lite');S.lite=false;document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('rocket26')})()`));
await page.waitForTimeout(2000);const shot=async n=>page.screenshot({path:`${P}_${n}.jpg`,type:'jpeg',quality:80});
await shot(0);
await page.click('.r29card[data-v="star"]');
await page.waitForFunction(()=>document.getElementById('r29fix'),null,{timeout:30000}).catch(()=>console.log('no fix1'));
await page.waitForTimeout(1300);await shot(1);
// 先點錯兩次看提示，再點對
const need=await page.evaluate(()=>{const m=document.querySelector('.r29msg').textContent;return /扳手/.test(m)?'wrench':/螺絲/.test(m)?'screw':'tape'});
const wrong=await page.$$(`.r29tool:not([data-t="${need}"])`);await wrong[0].click();await page.waitForTimeout(600);await wrong[0].click();await page.waitForTimeout(800);await shot(2);
await page.click(`.r29tool[data-t="${need}"]`);await page.waitForTimeout(1100);await shot(3);await page.waitForTimeout(900);await shot('3b');
await page.waitForFunction(()=>!document.getElementById('r29fix'),null,{timeout:10000});
await page.waitForFunction(()=>document.getElementById('r29fix'),null,{timeout:40000}).catch(()=>console.log('no fix2'));
await page.waitForTimeout(1300);await shot(4);
const need2=await page.evaluate(()=>{const m=document.querySelector('.r29msg');if(!m)return '';return /扳手/.test(m.textContent)?'wrench':/螺絲/.test(m.textContent)?'screw':'tape'});
if(need2)await page.click(`.r29tool[data-t="${need2}"]`);
await page.waitForSelector('.r26end',{timeout:60000}).catch(()=>console.log('no end'));await page.waitForTimeout(1200);await shot(5);
console.log(await page.evaluate(()=>JSON.stringify(window.KEEP29._l||window.KEEP29.list().map(x=>[x.cat,x.id,x.name,(x.svg||'').length]))));
console.log(errs.filter(e=>!/promo.json/.test(e)).slice(0,8));try{require('fs').writeFileSync(__dirname+'/../review/keep_'+require('path').basename(__filename,'.js')+(process.env.TAG||'')+'.json',JSON.stringify(await page.evaluate(()=>window.KEEP29&&KEEP29.list?KEEP29.list():null)))}catch(e){console.log('dump',e.message)}
await b.close()})();
