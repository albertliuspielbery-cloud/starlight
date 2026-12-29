const R=require('./lib.js');(async()=>{const b=await R.chromium.launch();
for(const k of ['a','b','c','e']){const p=await R.open(b,k,{ph:'day'});await R.go(p,'home29');await R.w(p,1500);await R.clean(p);await R.w(p,300);
 console.log(k,await p.evaluate(()=>{const r=e=>{const q=e.getBoundingClientRect();return [q.left,q.right,q.top,q.bottom].map(Math.round)};const w=document.querySelector('#screen .h29w'),vp=document.querySelector('#screen .h29vp');const K=parseFloat(getComputedStyle(document.querySelector('#screen .h29')).getPropertyValue('--k'));
  return JSON.stringify({K,vp:r(vp),w:r(w),cls:document.querySelector('#screen .h29').className,hits:[...w.querySelectorAll('.h29hit')].map(e=>[e.dataset.k,...r(e)]),fr:[...w.querySelectorAll('.c36h')].map(r),kids:[...w.children].map(e=>(e.tagName+'.'+(e.className.baseVal!=null?e.className.baseVal:e.className)).slice(0,40)+' '+r(e)).filter(s=>!/h29hit/.test(s)),btn:[...document.querySelectorAll('#screen .h29 button:not(.h29hit)')].map(e=>e.className+' '+r(e))})}));
 await p.ctx.close()}
await b.close()})();
