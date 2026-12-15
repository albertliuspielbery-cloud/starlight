const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app'});
const k=await page.evaluate(()=>__ev('Object.keys(AN).join(" ")'));console.log(k);
const t=await page.evaluate(()=>__ev('JSON.stringify(Object.keys((window.TH93&&TH93.T93)||{}))'));console.log('T93',t);
const h=await page.evaluate(()=>__ev('[25,29,30,44].map(c=>{const r=CHAPTERS[c];return c+":"+(r.levels||[]).length+" "+JSON.stringify((r.levels||[]).map(l=>l.who||l.helper||l[1]||"").slice(0,10))}).join("\\n")'));console.log(h);
await b.close()})();
