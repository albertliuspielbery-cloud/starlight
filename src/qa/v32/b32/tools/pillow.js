// 雲朵抱枕／猜猜箱在真的房間（三種床）→ /tmp/pl_<TAG>_<bed>.jpg；iPhone 會先捲到床那邊
const L=require('../../../s7/lib.js');const W=+(process.env.W||1180),H=+(process.env.H||820),TAG=process.env.TAG||'i';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero:process.env.HERO||'princess',owned:['full'],errs,vp:{width:W,height:H}});
 for(const bed of (process.env.BEDS||'basic,canopy,star').split(',')){
  await page.evaluate(bed=>__ev(`S.chDone=Math.max(S.chDone|0,70);S.roomOwned=[...new Set((S.roomOwned||[]).concat(['h32:pillow32','h32:guess32','bed:canopy','bed:star']))];S.room=S.room||{};S.room.h32='h32both';S.room.bed='${bed}';SHOP12.sync();go('room')`),bed);await page.waitForTimeout(1800);
  await page.evaluate(()=>{document.querySelectorAll('.overlay,.toast').forEach(o=>o.remove());const e=document.querySelector('.h32rm[data-id="pillow32"]');const sc=e&&e.closest('.rwrap,.rscene2,.p88scr');document.querySelectorAll('*').forEach(x=>{if(x.scrollWidth>x.clientWidth+40&&x.querySelector&&x.querySelector('.rscene2'))x.scrollLeft=0})});await page.waitForTimeout(500);
  await page.screenshot({path:`/tmp/pl_${TAG}_${bed}.jpg`,type:'jpeg',quality:85});
  console.log(bed,await page.evaluate(()=>[...document.querySelectorAll('.h32rm')].map(e=>{const r=e.getBoundingClientRect();return e.dataset.id+' '+[r.left,r.top,r.width].map(Math.round)}).join(' | ')))}
 console.log(errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4));await b.close()})();
