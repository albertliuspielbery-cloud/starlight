// A32 除錯：破關流程哪裡停住（2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:65,progs:Array(65).fill(10).concat([0,0,0,0,0])})});
page.on('pageerror',e=>console.log('STACK',(e.stack||'').slice(0,900)));
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const c=+(process.env.C||66);
await ev(`hush();setCh(${c-1});S.level=9;S.prog=9;S.q=0;S.qs=['quest32:${c}'];go('stage')`);await W(1200);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
await ev(`levelDone()`);
for(let k=0;k<6;k++){await W(1800);console.log(k,await ev(`JSON.stringify({sc:S.screen,ch:S.ch,prog:S.prog,lv:S.level,ov:[...document.querySelectorAll('.overlay')].map(o=>o.textContent.slice(0,80)),btn:[...document.querySelectorAll('.overlay button,.stage button.btn')].map(b=>b.id||b.textContent).slice(0,5)})`));
 await ev(`(()=>{const b=document.querySelector('#s12nbok,#next,#cont,.overlay .btn');if(b)b.click()})()`)}
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
