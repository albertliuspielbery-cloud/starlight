// 2.7 VIS27：房間擺飾架放 rm27 新擺飾的樣子（iPad）—— 2026-12-04 星光工作室
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54}),v2:{gateTour:1,parkSeen:{}}});
const ev=s=>page.evaluate(x=>__ev(x),s);
await ev(`(()=>{G25.ITEMS.filter(x=>/^rm27_/.test(x.id)).forEach(x=>G25.give(x.id,{quiet:true}));document.querySelectorAll('.overlay').forEach(o=>o.remove())})()`);
console.log('show',await ev(`String(H25.showRoomItem('rm27_zoomap'))`));await page.waitForTimeout(2600);
console.log('shelf',await ev(`JSON.stringify(H25.shelf.list())`));
await page.screenshot({path:'room27a.jpg',type:'jpeg',quality:75});
await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/佈置房間/.test(x.textContent));if(b)b.click()});await page.waitForTimeout(1500);
await page.screenshot({path:'room27b.jpg',type:'jpeg',quality:75});
console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
