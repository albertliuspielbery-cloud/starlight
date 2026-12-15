const L=require('../../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54})});
 const r=await page.evaluate(()=>__ev(`ITEMS.filter(i=>i.slot==='pet').map(i=>[i.id,i.name,petSVG(i.id,'')])`));
 fs.writeFileSync('pets.json',JSON.stringify(r));
 await page.evaluate(()=>__ev(`(()=>{const P=ITEMS.filter(i=>i.slot==='pet');const d=document.createElement('div');d.id='pg';d.style.cssText='position:absolute;left:0;top:0;width:1400px;background:#fff;z-index:99999;display:flex;flex-wrap:wrap';
  d.innerHTML=P.map(i=>'<div style="width:200px;text-align:center;font:14px sans-serif">'+petSVG(i.id,'','style="width:200px;height:200px;outline:1px solid #ddd"')+'<br>'+i.id+'</div>').join('');document.body.appendChild(d)})()`));
 await page.waitForTimeout(500);await (await page.$('#pg')).screenshot({path:'all.png'});await b.close()})();
