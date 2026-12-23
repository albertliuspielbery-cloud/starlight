// 圓潤全身一覽（挑樂手、乘客）
const L=require('../../s7/lib.js');const path=require('path');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],vp:{width:1400,height:1000},save:L.save40('princess',{chDone:70,progs:Array(70).fill(10)})});
 const r=await page.evaluate(()=>{const R=window.ROUND31||{},G=window.G25BODY||{};const ks=[...new Set([...(R.keys?(typeof R.keys==='function'?R.keys():R.keys):Object.keys(R.B||R.K||{})),...Object.keys(G)])].filter(k=>roundBody.has(k));
  document.body.innerHTML='<div style="position:fixed;inset:0;overflow:auto;background:#cfe8ff;z-index:99999;display:flex;flex-wrap:wrap;align-content:flex-start;font:12px sans-serif;color:#000">'+ks.map(k=>`<div style="width:92px;text-align:center"><div style="width:88px;height:88px">${roundBody(k,'stand')}</div>${k}</div>`).join('')+'</div>';
  return {R:Object.keys(R),n:ks.length,vb:[...new Set(ks.map(k=>(roundBody(k,'stand').match(/viewBox="([^"]+)"/)||[])[1]))],ks:ks.join(' ')}});
 console.log(JSON.stringify(r));await page.waitForTimeout(400);await page.screenshot({path:path.join(__dirname,'bodies.jpg'),type:'jpeg',quality:80});await b.close()})();
