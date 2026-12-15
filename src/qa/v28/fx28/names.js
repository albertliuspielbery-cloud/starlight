const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const out={};
for(const h of ['princess','prince']){const {page}=await L.open(b,{ver:'app',hero:h,owned:['full']});
out[h]=await page.evaluate(()=>__ev(`(()=>{const IT=typeof ITEMS!=='undefined'?ITEMS:[];const o={};IT.forEach(it=>{if(['prop','petacc','head','back','shoe'].includes(it.slot))o[it.id]=it.slot+' '+(it.name||it.n||'')});return o})()`));await page.close()}
console.log(JSON.stringify(out));await b.close()})();
