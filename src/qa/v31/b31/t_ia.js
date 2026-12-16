const L=require('../../s7/lib.js');
const K=process.argv.slice(2).join(' ').split(' ');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full']});
 const r=await page.evaluate(k=>__ev(`(()=>{const K=${JSON.stringify(k)};const has=e=>!!(ICONART[e]||ICONART[e.replace(/\\uFE0F/g,'')]||ICONART[e+'\\uFE0F']);return K.map(e=>e+(has(e)?'Y':'n')).join(' ')})()`),K);
 console.log(r);await b.close()})();
