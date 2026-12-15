const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 const ev=s=>page.evaluate(x=>__ev(x),s);
 const miss=[];page.on('console',m=>{const t=m.text();if(/miss|找不到|no voice/i.test(t))miss.push(t)});
 await ev(`(()=>{S.chDone=Math.max(S.chDone,59);setCh(55);save();go('map')})()`);await page.waitForTimeout(1500);
 console.log('map',await ev('S.screen+" ch="+S.ch+" NL="+NL+" vo="+S.vo'));
 const r=await ev(`(()=>{try{const idx=window.VOIDX||window.__vidx;return typeof idx}catch(e){return 'x'}})()`);
 for(const ch of [55,56,57,58,59]){await ev(`(()=>{setCh(${ch});S.prog=0;go('map')})()`);await page.waitForTimeout(600);
  await ev(`(()=>{try{startLevel(0)}catch(e){console.log('start',e)}})()`);await page.waitForTimeout(1500);
  console.log(ch+1,await ev('S.screen+" lvl="+S.level'))}
 await page.screenshot({path:'qa/v30/main/smoke.jpg',quality:60});
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)).slice(0,6),'miss',miss.slice(0,5));await b.close()})();
