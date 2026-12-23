// 小小攝影師 2.9 實拍
const L=require('../../s7/lib.js');const P=process.env.P||'p';
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:45,progs:Array(45).fill(10).concat([0,0,0,0,0,0,0,0,0,0])}),v2:{z8hi:1}});
if(!process.env.REAL)await page.evaluate(()=>{window.KEEP29={_l:[],add(c,i,o){this._l.push([c,i,o&&o.name,o&&o.svg&&o.svg.length]);return 'new'},has(){return false}}});
await page.evaluate(()=>__ev(`(()=>{document.body.classList.remove('lite');S.lite=false;document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('photo8')})()`));
await page.waitForTimeout(2500);const shot=async n=>page.screenshot({path:`${P}_${n}.jpg`,type:'jpeg',quality:80});
await shot(0);
await page.click('.ph9card[data-v="easy"]');await page.waitForTimeout(7000);await shot(1);
// 用遊戲自己的解題找到位置：把取景框移到答案上
const onN=()=>page.evaluate(()=>document.querySelectorAll('.ph8slot.on').length);
for(let i=0;i<9&&!(await page.$(".ph8end"));i++){
 await page.waitForTimeout(1200);const n0=await onN();let solved=false;
 for(let t=0;t<4;t++){if(await page.$('.z8a.glow'))break;await page.click('#ph8shut').catch(()=>{});await page.waitForTimeout(1800);if((await onN())>n0){solved=true;break}}
 if(solved){await page.waitForTimeout(3500);continue}
 await page.waitForTimeout(1500);
 const r=await page.evaluate(()=>{const g=document.querySelector('.z8a.glow');if(!g)return null;const b=g.getBoundingClientRect();return {x:b.left+b.width/2,y:b.top+b.height/2}});
 if(!r){console.log('noglow');continue}
 // 等精彩動作（最多 4 秒），讓連拍有一張是精彩照片
 const vf=await page.evaluate(()=>{const b=document.querySelector('#ph8vf').getBoundingClientRect();return {x:b.left+b.width/2,y:b.top+b.height/2}});
 await page.mouse.move(vf.x,vf.y);await page.mouse.down();await page.mouse.move((vf.x+r.x)/2,(vf.y+r.y)/2,{steps:5});await page.mouse.move(r.x,r.y,{steps:5});await page.mouse.up();
 await page.waitForTimeout(400);if(i===1)await shot(2);
 await page.click('#ph8shut');await page.waitForTimeout(5000);
}
await page.waitForTimeout(3000);await shot(3);
console.log(await page.evaluate(()=>JSON.stringify(window.KEEP29._l||window.KEEP29.list().map(x=>[x.cat,x.id,x.name,(x.svg||'').length]))));
console.log(errs.filter(e=>!/promo.json/.test(e)).slice(0,8));try{require('fs').writeFileSync(__dirname+'/../review/keep_'+require('path').basename(__filename,'.js')+(process.env.TAG||'')+'.json',JSON.stringify(await page.evaluate(()=>window.KEEP29&&KEEP29.list?KEEP29.list():null)))}catch(e){console.log('dump',e.message)}
await b.close()})();
