// 走路：腳下小亮點（首頁主角用 WALK99.walk 走 4 秒），連拍 3 張放大腳的地方
const L=require('../../s7/lib.js');const H=process.env.H||'princess';
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',hero:H,owned:['full'],errs,save:L.save40(H,{tutWard:1,look:{dress:H==='prince'?'b_royal':'ballet',shoe:H==='prince'?'b_boot':'glass',pet:'unicorn'}})});
await page.evaluate(()=>__ev(`go('wardrobe')`));await page.waitForTimeout(1500);await L.closeOverlays(page);
const r=await page.evaluate(()=>__ev(`(()=>{document.body.classList.remove('lite');S.lite=false;const sv=document.querySelector('#pv svg[data-fx8h]');if(!sv)return 'nosv '+S.screen;const n=WALK99.walk(sv,{T:6,steps:10});return n?('ok '+n.getAttribute('class')+' wk='+n.querySelectorAll('.fx8wk').length):'nowalk'})()`));
console.log(r);
for(let i=0;i<3;i++){await page.waitForTimeout(i?170:400);const el=await page.$('svg.rj.rjm-w_walk');const bx=el&&await el.boundingBox();
 if(bx)await page.screenshot({path:`walk_${H}_${i}.jpg`,type:'jpeg',quality:88,clip:{x:bx.x+bx.width*.15,y:bx.y+bx.height*.62,width:bx.width*.7,height:bx.height*.42}});}
console.log(errs.filter(e=>!/promo.json/.test(e)).slice(0,5));await b.close()})();
