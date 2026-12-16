const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:60,ch:59,progs:Array(60).fill(10).concat([0,0,0,0,0])})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
await ev(`setCh(59);S.prog=10;go('chend')`);await W(2500);
console.log(await ev(`JSON.stringify({scr:S.screen,ch:S.ch,cls:(document.querySelector('#screen')||document.body).innerHTML.slice(0,300),fin10:!!document.querySelector('.fin10')})`));
console.log(errs.slice(0,5));await b.close()})();
