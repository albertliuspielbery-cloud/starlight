const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
console.log(await page.evaluate(()=>__ev(`(function(){const o=[];[1,8,11,25].forEach(n=>{let t=performance.now();A27BG[n](1080+n,640);const a=performance.now()-t;t=performance.now();A27BG[n](1080+n,640);o.push(n+':'+a.toFixed(0)+'ms/'+(performance.now()-t).toFixed(1)+'ms')});
 let t=performance.now();CHBG.safety39(1080,640);o.push('s39:'+(performance.now()-t).toFixed(0)+'ms');return o.join(' ')})()`)));
console.log('errs',errs);await b.close()})();
