// 手機橫放 844×390、iPhone SE 375×667：小客人畫面不超出；裝置語音 0 次（開聲音）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
for(const [w,h,hero] of [[844,390,'princess'],[375,667,'prince']]){
 const {page,ctx}=await L.open(b,{ver:'app',hero,owned:['full'],errs,vp:{width:w,height:h},save:L.save40(hero,{chDone:20,ch:19,sound:true,vo:true}),v2:{gateTour:1}});
 await page.evaluate(()=>{window.__tts=0;try{speechSynthesis.speak=function(){window.__tts++}}catch(e){}});
 const ev=s=>page.evaluate(x=>__ev(x),s);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await ev(`go('visit25')`);await page.waitForTimeout(2600);
 const over=()=>page.evaluate(()=>{const W=innerWidth,H=innerHeight;return [...document.querySelectorAll('.v25pnl button,.v25pc,.v25tools')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.left<-1||r.right>W+1||r.bottom>H+1||r.top<-1)}).map(e=>e.className||e.id)});
 console.log(w+'x'+h,'card overflow',await over(),'btn h',await page.evaluate(()=>document.querySelector('#v25play').getBoundingClientRect().height));
 await page.screenshot({path:`z_card_${w}x${h}.jpg`,type:'jpeg',quality:75});
 await page.click('#v25play');await page.waitForTimeout(2500);await ev('levelDone()');await page.waitForTimeout(2500);
 console.log(w+'x'+h,'reply overflow',await over(),'tool',await page.evaluate(()=>document.querySelector('.v25tools button').getBoundingClientRect().width));
 await page.screenshot({path:`z_reply_${w}x${h}.jpg`,type:'jpeg',quality:75});
 console.log('tts',await page.evaluate(()=>window.__tts));
 await ctx.close()}
console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
