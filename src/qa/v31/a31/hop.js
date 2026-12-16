// 跳格子：卡片、三種玩法自動玩到結束、收藏沙包（A31 2026-12-15）
const L=require('../../s7/lib.js');const VP=process.env.VP==='phone'?{width:390,height:844}:{width:1180,height:820};const tg=process.env.VP==='phone'?'_ph':'';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),diff:process.env.DIFF||'mid',sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const SH=new Set((process.env.SHOT||'').split(','));
await ev(`go('park')`);await W(1500);console.log('card:',await ev(`!!document.querySelector('.pcard[data-k="hop31"]')+' err='+(window.__hop31err||'')`));
for(const m of (process.env.MODES||'num,bag,pin').split(',')){
 await ev(`hush();S.from='park';go('hop31')`);await W(1500);if(SH.has('menu'))await page.screenshot({path:`shots/hop_menu${tg}.jpg`,type:'jpeg',quality:72});
 await ev(`(()=>{const b=document.querySelector('.gc9opt[data-v="${m}"]')||document.querySelector('.hs31mc[data-v="${m}"]');b&&b.click();const g=document.querySelector('#gc9go');g&&g.click()})()`);await W(2500);
 if(SH.has(m))await page.screenshot({path:`shots/hop_${m}${tg}.jpg`,type:'jpeg',quality:72});
 for(let k=0;k<12;k++){const e=await ev(`!!document.querySelector('.hs31end')`);if(e)break;await ev(`window.__hop31auto&&__hop31auto()`);await W(3500)}
 console.log(m,'end:',await ev(`!!document.querySelector('.hs31end')+' bags:'+(window.KEEP29?KEEP29.list('bag31').length:'?')`));if(SH.has('end'))await page.screenshot({path:`shots/hop_end${tg}.jpg`,type:'jpeg',quality:72});}
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
