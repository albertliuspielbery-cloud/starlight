const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
 const r=await page.evaluate(()=>__ev(`(()=>{const o={};o.AN=Object.keys(AN);o.icon=Object.keys(ICONART);o.medals=window.__art24&&__art24.medals;o.icons24=window.__art24&&__art24.icons;
  o.spanEmo=(()=>{let n=0;return n})();return o})()`));
 fs.writeFileSync(__dirname+'/work/keys.json',JSON.stringify(r));console.log(r.AN.length,r.icon.length,JSON.stringify(r.AN));
 await b.close()})();
