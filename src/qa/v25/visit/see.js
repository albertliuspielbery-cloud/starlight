// 送禮後「去看看」：房間（第 5 章）、手作（第 3 章）、浴室（第 16 章）、塗色本（第 1 章）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
for(const ch of [5,3,16,1]){
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:20,ch:19}),v2:{gateTour:1,g25:{visit:{ch:ch-1,round:1}}}});
 const ev=s=>page.evaluate(x=>__ev(x),s);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await ev(`go('visit25')`);await page.waitForTimeout(2600);await page.click('#v25play');await page.waitForTimeout(2500);await ev('levelDone()');await page.waitForTimeout(2500);
 await page.click('.v25tools button[data-t="heart"]');const bx=await page.locator('svg.v25draw').boundingBox();await page.mouse.click(bx.x+100,bx.y+100);
 await page.click('#v25send');await page.waitForTimeout(2600);await page.click('#v25gift');await page.waitForTimeout(1500);
 const nm=await page.evaluate(()=>document.querySelector('.g25name').textContent);
 await page.click('.g25see');await page.waitForTimeout(3000);
 console.log('ch',ch,nm,'→',await ev('S.screen'),await ev(`JSON.stringify(V2.g25.got)`));
 if(ch===5)await page.screenshot({path:'z_see_room.jpg',type:'jpeg',quality:75});
 await ctx.close()}
console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
