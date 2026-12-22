// 檢查第 67 章長頸鹿台詞（明信片、故事頁）
const L=require('../../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});await page.waitForTimeout(700);
 const r=await page.evaluate(()=>{const D=window.__v25data;const g=D&&D.ch[67];return JSON.stringify({pc:g?JSON.stringify(g).match(/脖子[^"]*/g):null,st:window.ST32&&ST32.NEW[66],has7:document.documentElement.innerHTML.indexOf('七塊')})});
 console.log(r);console.log(errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4));await b.close()})();
