// A32 除錯：題目區大小、縮放、元素尺寸（2026-12-22）
const L=require('../../s7/lib.js');
const CODES=(process.env.CODES||'').split(',').filter(Boolean);
const VPS={phone:{width:390,height:844},phoneL:{width:844,height:390}};const VP=VPS[process.env.VP]||{width:1180,height:820};
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:69,ch:65,progs:Array(69).fill(10).concat([0])})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
for(const cc of CODES){const [code,chs]=cc.split('@');const ch=+(chs||66);
 await ev(`hush();clearEnd&&clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${ch-1});S.level=1;S.prog=1;S.q=0;S.qs=[${JSON.stringify(code)},'quiz:五種感覺'];go('stage')`);await W(1200);
 await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1500);
 console.log(cc,await ev(`(()=>{const p=document.querySelector('.play'),r=p.firstElementChild;const sz=e=>{const q=e.getBoundingClientRect();return Math.round(q.width)+'x'+Math.round(q.height)};
  return JSON.stringify({play:p.clientWidth+'x'+p.clientHeight,root:r.scrollWidth+'x'+r.scrollHeight,tf:r.style.transform,kids:[...r.children].map(e=>e.className+':'+sz(e)),x:(${JSON.stringify(process.env.Q||'')}?[...document.querySelectorAll(${JSON.stringify(process.env.Q||'x')})].slice(0,4).map(e=>e.className+':'+sz(e)+':'+e.innerHTML.length):[])})})()`));}
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
