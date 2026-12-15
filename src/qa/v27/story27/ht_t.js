const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',hero:'prince'});
 const NEW=await page.evaluate(()=>__ev('JSON.stringify(window.ST27.NEW)'));const N=JSON.parse(NEW);
 const all=Object.values(N).flat();
 const r=await page.evaluate(a=>a.map(t=>[t,__ev('heroT('+JSON.stringify(t)+')')]).filter(([x,y])=>x!==y),all);console.log(JSON.stringify(r,null,0));
 console.log(await page.evaluate(()=>__ev('heroT("王子在基地當通訊員。")')));
 await b.close()})();
