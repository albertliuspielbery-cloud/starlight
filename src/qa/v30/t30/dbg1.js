const T=require('./t30lib.js');
(async()=>{const b=await T.L.chromium.launch();const progs=Array(55).fill(10).concat([0,0,0,0,0]);
const {page,ev,W,shot,errs}=await T.open(b,{save:T.L.save40('princess',{chDone:55,ch:55,progs})});
await ev(`hush();setCh(55);S.prog=0;S.lock=false;startLevel(0)`);await W(1500);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(600);
await ev(`(()=>{S.lock=true;S.q=S.qs.length-1;levelDone()})()`);await W(2000);await ev(`document.querySelector('.overlay').click()`);await W(2500);
await ev(`(()=>{const c=document.querySelector('.chest');if(c)c.click()})()`);await W(1500);await ev(`(()=>{const c=document.querySelector('#cont');if(c)c.click()})()`);
for(let i=0;i<5;i++){await W(2000);console.log(i,await ev(`S.screen+' | '+((document.querySelector('#screen')||{}).innerText||'').replace(/\\s+/g,' ').slice(0,200)+' | next:'+(()=>{const n=document.querySelector('#next');return n?getComputedStyle(n).visibility+'/'+getComputedStyle(n).opacity+'/'+n.className:'none'})()`));await shot('dbg1_'+i)}
console.log(JSON.stringify(T.clean(errs)));await b.close()})();
