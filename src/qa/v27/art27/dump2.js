const L=require('../../s7/lib');const fs=require('fs');
const K=(process.argv[2]||'safety39,river53,police47,volcano55,camp40,creek38,sky51,spacebase,biome54,map52').split(',');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full']});
const r=await page.evaluate(K=>__ev(`(function(){const o={};${JSON.stringify(K)}.forEach(k=>{try{o[k]=[(RD40BG[k]||CHBG[k])(1080,640),CHBG[k](360,600)]}catch(e){o[k]=['ERR '+e,'']}});return JSON.stringify(o)})()`),K);
fs.writeFileSync(__dirname+'/dump2.json',r);await b.close()})();
