const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app'});
const k=await page.evaluate(()=>__ev('Object.keys(ICONART)'));require('fs').writeFileSync('iconkeys.json',JSON.stringify(k));console.log(k.length);await b.close()})();
