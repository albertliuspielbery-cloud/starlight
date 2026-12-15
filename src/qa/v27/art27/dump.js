const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full']});
const r=await page.evaluate(()=>__ev(`(function(){const o={ch:CHAPTERS.map((c,i)=>[i+1,c.name||c.title||'',c.bg]),bg:{}};
const K=[0,1,2,3,4,5,6,7,8,9,10,14,24,20];K.forEach(i=>{const k=CHAPTERS[i].bg;try{o.bg[i+1]=(RD40BG[k]||CHBG[k])(1080,640)}catch(e){o.bg[i+1]='ERR '+e}});return JSON.stringify(o)})()`));
fs.writeFileSync(__dirname+'/dump.json',r);await b.close()})();
