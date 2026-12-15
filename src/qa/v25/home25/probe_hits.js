const {L,fullSave,goScr}=require('./common');
(async()=>{const b=await L.chromium.launch();const errs=[];const {sv,v2}=fullSave();
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2});
 await goScr(page,'room',3500);
 const r=await page.evaluate(()=>{const sc=document.querySelector('.rscene2'),R=sc.getBoundingClientRect();const k=800/R.width;
  return [...sc.children].map(e=>{const b=e.getBoundingClientRect();const c=typeof e.className==='string'?e.className:e.className.baseVal;return c+(e.dataset.k?'['+e.dataset.k+']':'')+' '+[b.left-R.left,b.top-R.top,b.right-R.left,b.bottom-R.top].map(v=>Math.round(v*k)).join(',')+' z='+getComputedStyle(e).zIndex+' pe='+getComputedStyle(e).pointerEvents})});
 console.log(r.join('\n'));await b.close()})();
