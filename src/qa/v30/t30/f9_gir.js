const T=require('./t30lib.js');
(async()=>{const b=await T.L.chromium.launch();const {page,ev,W,shot,errs}=await T.open(b,{vp:process.env.VP||'ipad',save:T.L.save40('princess',{chDone:60,ch:59,progs:Array(60).fill(10)})});
await ev(`hush();setCh(58);S.lock=false;startLevel(2)`);await W(1400);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
await ev(`(()=>{hush();S.lock=false;S.q=S.qs.findIndex(q=>q.startsWith('tall9'));renderQ()})()`);await W(1800);
console.log(await ev(`(()=>{const b=document.querySelector('.s9bmt');const g=b.querySelector('svg');return b.className+' vb='+g.getAttribute('viewBox')})()`));await shot('pv_giraffe2');
await ev(`S.__auto&&S.__auto()`);await W(2500);await shot('pv_giraffe2_done');console.log(JSON.stringify(T.clean(errs)));await b.close()})();
