// 一次性：補拿幾張場景（2026-12-04 星光工作室）
const L=require('../../s7/lib.js'),fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess')});
 const ks=['desert54','grass54','volcano55spring','volcano55tree','volcano55out','home50out','home50a','pool48shallow','pool48out','museum45lobby','map52sea','sky51out','park49out'];
 const r=await page.evaluate(ks=>__ev(`(()=>{const o={};${JSON.stringify(ks)}.forEach(k=>{try{o[k]=CHBG[k]?CHBG[k](800,400):null}catch(e){o[k]=null}});return JSON.stringify(o)})()`),ks);
 const j=JSON.parse(fs.readFileSync(__dirname+'/src/dump.json','utf8'));Object.assign(j.bg,JSON.parse(r));fs.writeFileSync(__dirname+'/src/dump.json',JSON.stringify(j));console.log(Object.keys(JSON.parse(r)).map(k=>k+':'+(JSON.parse(r)[k]||'').length).join(' '));await b.close()})();
