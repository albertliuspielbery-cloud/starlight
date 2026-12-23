const L=require('../../s7/lib.js');const path=require('path');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],vp:{width:1300,height:1000},save:L.save40('princess',{chDone:70,progs:Array(70).fill(10)})});
 console.log(await page.evaluate(()=>{if(!window.ART33)return 'none';const f=(W,H,k,w)=>`<svg viewBox="0 0 ${W} ${H}" width="${w}" height="${w*H/W}">${ART33.stage(W,H,'q'+Math.random().toString(36).slice(2,6),k)}</svg>`;
  document.body.innerHTML='<div style="position:fixed;inset:0;overflow:auto;background:#222;z-index:99999;display:flex;flex-wrap:wrap;gap:4px;align-content:flex-start">'+f(1000,560,'night',640)+f(1000,560,'day',640)+f(1000,560,'rainbow',640)+f(600,860,'night',300)+f(600,860,'day',300)+'</div>';return 'ok'}));
 await page.waitForTimeout(500);await page.screenshot({path:path.join(__dirname,'stg.jpg'),type:'jpeg',quality:82});await b.close()})();
