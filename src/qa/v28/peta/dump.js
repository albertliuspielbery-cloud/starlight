const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full']});
const r=await page.evaluate(()=>__ev(`(()=>{const ks=['puppy','kitty','unicorn','fox','moonrabbit','owlet','penguin','swan','dolphin'];const o={};ks.forEach(k=>o[k]=petSVG(k,''));
o.__list=Object.values(G22&&G22.ITEMS||{}).length;let pets=[];try{pets=(typeof ITEMS!=='undefined'?ITEMS:[]).filter(i=>i.slot==='pet').map(i=>i.id)}catch(e){};o.__pets=pets;return JSON.stringify(o)})()`));
fs.writeFileSync('dump.json',r);await b.close()})();
