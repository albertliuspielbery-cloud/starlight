// 減少動態（lite）＋reduced-motion：三個遊戲各跑一下，看有沒有錯誤
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:45,progs:Array(45).fill(10).concat([0,0,0,0,0,0,0,0,0,0])}),v2:{z8hi:1}});
await page.evaluate(()=>__ev("(S.lite=true,document.body.classList.add('lite'),1)"));

const go=async k=>{await page.evaluate(k=>__ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('${k}')})()`),k);await page.waitForTimeout(1500)};
await go('vine6');await page.click('.vn29card[data-v="easy"]');
for(let i=0;i<10;i++){await page.waitForFunction(()=>document.querySelector('.vn29vine.c .vn29ban:not(.got)')||document.querySelector('.vn29way')||document.querySelector('.vn29end'),null,{timeout:15000}).catch(()=>{});
 if(await page.$('.vn29way'))await page.click('.vn29way.down');
 await page.waitForTimeout(500);await page.evaluate(()=>{const n=+document.querySelector('#vn29st').dataset.next;const v=[...document.querySelectorAll('.vn29vine.c')].find(x=>+x.dataset.v===n);if(v)v.querySelector('.vn29ban').click()});await page.waitForTimeout(700)}
await page.waitForSelector('.vn29end',{timeout:20000}).then(()=>console.log('vine lite end ok')).catch(()=>console.log('vine lite no end'));
await go('photo8');await page.click('.ph9card[data-v="easy"]');await page.waitForTimeout(3000);console.log('photo z9mv',await page.evaluate(()=>document.querySelectorAll('.z9mv').length));
await go('rocket26');await page.click('.r29card[data-v="star"]');await page.waitForFunction(()=>document.getElementById('r29fix'),null,{timeout:30000}).catch(()=>console.log('nofix'));
const need=await page.evaluate(()=>{const m=document.querySelector('.r29msg').textContent;return /扳手/.test(m)?'wrench':/螺絲/.test(m)?'screw':'tape'});await page.click(`.r29tool[data-t="${need}"]`);
await page.waitForFunction(()=>!document.getElementById('r29fix'),null,{timeout:8000}).then(()=>console.log('rocket lite fix ok')).catch(()=>console.log('rocket lite fix stuck'));
console.log(errs.filter(e=>!/promo.json/.test(e)).slice(0,8));await b.close()})();
