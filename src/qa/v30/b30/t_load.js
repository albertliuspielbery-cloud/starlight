// 載入檢查：node t_load.js
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)}),errs});
 const r=await page.evaluate(()=>__ev(`(()=>{const G=window.G25;return {items:G.ITEMS.filter(x=>/30_/.test(x.id)).map(x=>x.id+':'+x.kind+':'+x.ch),vd:Object.keys(window.__v25data.ch).filter(k=>+k>=56),body:typeof G25BODY.owl57,pc:typeof G25PC[57],st:!!(window.ST26&&ST26.NEW&&ST26.NEW[55]),an:typeof AN.owl57,an2:(AN.owl57||'').length,last:window.V25LAST,col:(window.COL25&&COL25.PICS.some(p=>p.id==='col30_59')),cr:!!(window.__H23&&__H23.art&&__H23.art.CR&&__H23.art.CR.passport30),ord:(window.__H23ORD||[]).includes('passport30'),pig:(window.PIGGY_GOALS||[]).map(g=>g.id)}})()`));
 console.log(JSON.stringify(r));
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
