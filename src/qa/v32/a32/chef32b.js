// 第 67 章還沒上架時看不到彩虹蔬菜捲（A32 2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:67,ch:66,progs:Array(67).fill(10).concat([0,0,0])})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
await ev(`V2.parkSeen=Object.assign(V2.parkSeen||{},{chef5:5});go('chef5')`);await W(1500);
console.log('ch67 roll button:',await ev(`!!document.querySelector('.c31c[data-c31="roll"]')`),'shop:',await ev(`!!BIG31.SHOP.ck32_roll`));
await b.close()})();
