const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page,errs}=await L.open(b,{ver:'app',owned:['full']});
const r=await page.evaluate(()=>__ev(`(()=>{const P=ITEMS.filter(x=>x.slot==='pet');return P.map(x=>({id:x.id,name:x.name,svg:petSVG(x.id,'')}))})()`));
fs.writeFileSync('pets.json',JSON.stringify(r,null,1));console.log(r.map(x=>x.id+' '+x.name+' '+x.svg.length).join('\n'));console.log(errs.slice(0,5));await b.close()})();
