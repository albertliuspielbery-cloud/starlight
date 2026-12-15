const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full']});
const r=await page.evaluate(()=>__ev(`JSON.stringify({a:A27BG[11](1080,640),o:(RD40BG[CHAPTERS[10].bg]||CHBG[CHAPTERS[10].bg])(1080,640),k:CHAPTERS[10].bg,rk:!!RD40BG[CHAPTERS[10].bg]})`));
fs.writeFileSync(__dirname+'/dump3.json',r);await b.close()})();
