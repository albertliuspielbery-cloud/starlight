const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full']});
 const r=await page.evaluate(()=>{const o={};Object.entries(window.__T27||{}).forEach(([k,v])=>o['t_'+k]=v);
  Object.entries(__g27fossil.TPn).forEach(([k,v])=>o['f_'+k]=v);Object.entries(__g27vine.TPv).forEach(([k,v])=>o['v_'+k]=v);
  return o});
 fs.writeFileSync('lines_raw.json',JSON.stringify(r,null,0));await b.close()})();
