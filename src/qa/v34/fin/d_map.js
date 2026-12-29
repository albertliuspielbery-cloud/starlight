const R=require('./lib.js');(async()=>{const b=await R.chromium.launch();
for(const [k,ph] of [['a','night'],['c','night'],['a','dusk']]){const p=await R.open(b,k,{ph});await R.go(p,'world');await R.w(p,2600);await R.clean(p);
 for(let i=0;i<4;i++){await p.evaluate(i=>{const w=document.querySelector('#screen .wbody');w.scrollTop=(w.scrollHeight-w.clientHeight)*i/11},i);await R.w(p,1300);await R.shot(p,`map_${k}_${ph}_${i}`)}
 console.log(k,ph,p.errs.slice(0,3));await p.ctx.close()}
await b.close()})();
