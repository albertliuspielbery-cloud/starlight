// M30：測 captureScreenshot 速度。2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');
(async()=>{const b=await L.chromium.launch();const p=await L.open(b,{dev:'vid'});const cdp=await p.context().newCDPSession(p);
 for(const opt of [{format:'jpeg',quality:92},{format:'jpeg',quality:92,optimizeForSpeed:true}]){
  const t0=Date.now();let sz=0,n=25;for(let i=0;i<n;i++){const r=await cdp.send('Page.captureScreenshot',opt);sz=r.data.length}
  console.log(JSON.stringify(opt),'ms/frame',((Date.now()-t0)/n).toFixed(0),'b64len',sz)}
 const r=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:92});require('fs').writeFileSync('/tmp/m30_cap.jpg',Buffer.from(r.data,'base64'));
 await b.close()})();
