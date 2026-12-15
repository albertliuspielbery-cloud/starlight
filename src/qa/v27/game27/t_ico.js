const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full']});
 const E=process.argv.slice(2);
 console.log(JSON.stringify(await page.evaluate(E=>__ev(`(()=>{const E=${JSON.stringify(E)};return E.map(e=>[e,!!ICONART[e]||!!ICONART[e+'\\uFE0F']||!!ICONART[e.replace('\\uFE0F','')]])})()`),E)));await b.close()})();
