const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const progs=Array(55).fill(10).concat([5,0,0,0,0]);
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:55,progs,prog:5})});
 const ev=s=>page.evaluate(x=>__ev(x),s);
 console.log('start',await ev('S.ch+"/"+S.prog'));
 await ev(`hush();go('visit25')`);await page.waitForTimeout(2600);
 const has=await page.$('#v25play');console.log('play btn',!!has);
 if(has){await page.click('#v25play');await page.waitForTimeout(1500);
  console.log('in play',await ev('S.screen+" ch="+S.ch+" qret="+V2.qret+" pmode="+(S.pmode&&S.pmode.k)'));
  // 中途離開：回大地圖
  await ev(`go('world')`);await page.waitForTimeout(800);
  console.log('after leave',await ev('S.screen+" ch="+S.ch+" qret="+V2.qret+" pmode="+(S.pmode&&S.pmode.k)+" NL="+NL'));
  // 再進去玩一次，這次直接重新整理（模擬關掉 App）
  await ev(`hush();go('visit25')`);await page.waitForTimeout(2600);
  const p2=await page.$('#v25play');if(p2){await page.click('#v25play');await page.waitForTimeout(1500);
   console.log('in play2',await ev('" ch="+S.ch+" qret="+V2.qret'));
   await page.reload();await page.waitForTimeout(5000);
   console.log('after reload',await ev('S.screen+" ch="+S.ch+" qret="+V2.qret+" prog="+S.prog'));}
 }
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)).slice(0,5));await b.close()})();
