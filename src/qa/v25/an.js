const L=require('../s7/lib');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:40})});
console.log(await page.evaluate(()=>__ev('Object.keys(AN).join(" ")')));await b.close()})();
