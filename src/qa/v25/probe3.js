const L=require('../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv});
 const r=await page.evaluate(()=>__ev(`(()=>{const o={};o.screens=Object.keys(SCREENS);try{o.items=ITEMS.length;o.slots=[...new Set(ITEMS.map(i=>i.slot))].map(s=>s+':'+ITEMS.filter(i=>i.slot===s).length)}catch(e){o.items=e.message}
 try{o.park=typeof PARK!=='undefined'?(Array.isArray(PARK)?PARK.map(p=>p.id||p.k||p.name||JSON.stringify(p).slice(0,60)):Object.keys(PARK)):'none'}catch(e){o.park=e.message}
 return o})()`));
 console.log(JSON.stringify(r,null,0));
 const html=await page.evaluate(()=>{__ev("go('park')");return new Promise(r=>setTimeout(()=>r([...document.querySelectorAll('button,.pcard,.parkcard,[data-g]')].map(e=>(e.dataset.g||e.id||'')+':'+e.textContent.trim().slice(0,14)).filter(x=>x.length>2).slice(0,120)),2500))});
 console.log(html.join(' | '));
 await page.screenshot({path:'park.png'});
 await b.close()})();
