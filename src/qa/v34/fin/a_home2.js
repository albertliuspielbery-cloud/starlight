const R=require('./lib.js');(async()=>{const b=await R.chromium.launch();const T=(process.env.K||'a,b,c,e').split(',');const PH=(process.env.PH||'day').split(',');
for(const k of T)for(const ph of PH){const p=await R.open(b,k,{ph});
 for(const last of ['','craft23','living31','bath24']){await R.ev(p,`(()=>{try{hush()}catch(e){}going=false;try{H29.last=${last?`'${last}'`:'null'};H29.x=null}catch(e){}S.from='park';go('home29')})()`);await R.w(p,1500);await R.clean(p);await R.w(p,250);
  if(process.env.HITS)await p.evaluate(()=>document.querySelectorAll('#screen .h29hit').forEach(e=>e.style.outline='2px dashed red'));
  await R.shot(p,`h_${k}_${ph}_${last||'0'}`);
  console.log(k,ph,last||'0',await p.evaluate(()=>{const r=e=>{if(!e)return null;const q=e.getBoundingClientRect();return [q.left,q.right,q.top,q.bottom].map(Math.round)};const h=document.querySelector('#screen .h29hero');return JSON.stringify({f:[...document.querySelectorAll('#screen .c36h')].map(r),hero:r(h),pet:r(document.querySelector('#screen .h29pet')),yard:r(document.querySelector('#screen .h29gor')),liv:r(document.querySelector('.h29hit[data-k="living31"]')),craft:r(document.querySelector('.h29hit[data-k="craft23"]'))})}))}
 if(p.errs.length)console.log(p.errs.slice(0,3));await p.ctx.close()}
await b.close()})();
