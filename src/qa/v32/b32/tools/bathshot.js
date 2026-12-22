// 浴室開始卡的「換換看」格子 → /tmp/bath_<TAG>.jpg
const L=require('../../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:+(process.env.W||1180),height:+(process.env.H||820)}});await page.waitForTimeout(900);
 await page.evaluate(()=>__ev("S.chDone=Math.max(S.chDone|0,70);V2.shop12={};SHOP12.sync();go('bath24')"));await page.waitForTimeout(2500);
 const n=await page.evaluate(()=>{const w=document.querySelector('.h32bshop');if(!w)return 'none';const r=w.getBoundingClientRect();return w.children.length+' '+Math.round(r.top)+'-'+Math.round(r.bottom)+' vh'+innerHeight});console.log(n);
 await page.screenshot({path:'/tmp/bath_'+(process.env.TAG||'i')+'.jpg',type:'jpeg',quality:75});console.log(errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4));await b.close()})();
