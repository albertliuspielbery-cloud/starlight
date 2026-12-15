const L=require('../../s7/lib.js');const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const {page,errs}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
const r=await page.evaluate(()=>__ev(`JSON.stringify({ia:Object.keys(ICONART),an:Object.keys(AN),ch:CHAPTERS.length,arcs:ARCS.length,world:WORLD.length,stages:STAGES.map(s=>s[0]),g25:Object.keys(window.G25BODY||{}).slice(0,200)})`));
fs.writeFileSync('probe.json',r);console.log(r.length,errs.slice(0,5));await b.close()})();
