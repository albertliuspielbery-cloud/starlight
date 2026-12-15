// 小客人邏輯：隔天換章、沒完成的章不來、p19park 1 關入口、星星小考不重考、朋友求救關掉、第二輪、舊存檔
const L=require('../../s7/lib.js');
const ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
(async()=>{const b=await L.chromium.launch();const errs=[];
// --- A：舊存檔（沒有 V2.g25），第 1 章完成：第 1 天來第 1 章
let {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:2,ch:2,progs:[10,10,3]}),v2:{gateTour:1}});
const ev=s=>page.evaluate(x=>__ev(x),s);
ok(await ev(`!!(V2.g25&&V2.g25.visit&&Array.isArray(V2.g25.box))`)&&!errs.length,'舊存檔（沒有 V2.g25）開得起來，自動補成空的');
ok(await ev(`__v25.guestToday().ch===1`),'第 1 天：第 1 章客人');
ok(await ev(`questToday()===null&&sosToday()===null`),'有客人：小任務、朋友求救不出現');
console.log('  S.ch before',await ev('S.ch'));
// 走完第 1 章（直接把流程推完）
await ev(`(()=>{__v25.cur();__v25.setStep(1);__v25.setStep(2);__v25.setStep(3)})()`);
ok(await ev(`__v25.guestToday().done===true`),'做完：今天顯示玩過了，不換人');
// 隔天
await ev(`(()=>{const v=V2.g25.visit;v.day='2000-1-1';v.cur.day='2000-1-1';v.wd='2000-1-1'})()`);
ok(await ev(`__v25.guestToday().ch===2`),'隔天：換第 2 章');
await ev(`(()=>{__v25.cur();__v25.setStep(3);const v=V2.g25.visit;v.day='2000-1-1';v.cur.day='2000-1-1'})()`);
ok(await ev(`__v25.guestToday()===null`),'第 3 章還沒完成：不來');
ok(await ev(`(()=>{const q=questToday();return q===null||typeof q==='object'})()`)&&await ev(`!__v25.active()`),'沒有客人時小任務照原本');
// 第二輪
await ev(`(()=>{S.chDone=20;const v=V2.g25.visit;v.ch=20;v.round=1;v.r2=0})()`);
let g=await ev(`JSON.stringify(__v25.guestToday())`);ok(/"ch":1,"round":2/.test(g),'1～20 章都來過：第二輪第 1 章 '+g);
await ev(`(()=>{__v25.cur();__v25.setStep(3);const v=V2.g25.visit;v.day='2000-1-1';v.cur.day='2000-1-1'})()`);
g=await ev(`JSON.stringify(__v25.guestToday())`);ok(/"ch":2,"round":2/.test(g),'第二輪隔天第 2 章 '+g);
await ctx.close();
// --- B：p19park 開、選 1 關：從首頁進遊樂園被擋 → 提示卡有小客人 → 做完 → 進得去；星星小考當天不重考
({page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:5,ch:5,progs:[10,10,10,10,10,0]}),v2:{gateTour:1,p19park:true,p19n:1}}));
await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
await ev(`go('park')`);await page.waitForTimeout(1500);
ok(await page.evaluate(()=>!!document.querySelector('.pr19gate')),'p19park：提示卡出現');
console.log('  gate msg:',await page.evaluate(()=>document.querySelector('.pr19gate .pr19msg').textContent));
ok(await page.evaluate(()=>!!document.querySelector('.pr19gate .pr19v25')),'提示卡上有小客人按鈕');
await page.click('.pr19gate .pr19v25');await page.waitForTimeout(2600);
ok(await ev(`S.screen==='visit25'`),'按了進小客人畫面');
await page.click('#v25play');await page.waitForTimeout(2500);
ok(await ev(`S.screen==='stage'&&S.pmode&&S.pmode.k==='v25'`),'陪玩在 stage（pmode v25）');
await ev(`levelDone()`);await page.waitForTimeout(2500);
ok(await ev(`__p19.left()===0`),'小客人算 1 關：今天複習完成');
ok(await ev(`window.__rv181.D().d.done===1`),'星星小考算做完');
await ev(`S.ch`).then(x=>console.log('  S.ch after',x));
await page.evaluate(()=>document.querySelector('#v25back').click());await page.waitForTimeout(2500);
ok(await ev(`S.screen==='park'`),'返回：進得去遊樂園 '+await ev('S.screen'));
ok(await page.evaluate(()=>!document.querySelector('#rv181')&&!document.querySelector('.rvchip')),'星星小考當天不再跳出、沒有按鈕');
ok(await ev(`sosToday()===null&&questToday()===null`),'朋友求救、小任務關著');
// 家長設定畫面有 1／3／5
await ev(`go('title')`);await page.waitForTimeout(1500);
const pp=await ev(`(()=>{try{parentPanel();const c=[...document.querySelectorAll('.overlay')].pop();const b=c&&c.querySelectorAll('[data-p19n]');return b?b.length+' '+[...b].map(x=>x.getAttribute('aria-pressed')).join(','):'none'}catch(e){return 'err '+e.message}})()`);
ok(/^3 true,false,false/.test(pp),'家長專區 1／3／5 關，現在選 1：'+pp);
await ctx.close();
console.log('errs',errs.filter(e=>!/promo.json/.test(e)));
await b.close()})();
