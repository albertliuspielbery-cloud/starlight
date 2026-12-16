// 場景升級：畫面放著時（燈籠、動物在動）每秒多花多少繪製時間，拿掉某一層比較（A31）
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const VP={width:1180,height:820};
const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`window.__scHide=[...document.body.children].filter(e=>e.style.display!=='none');__scHide.forEach(e=>e.style.display='none')`);
const k=process.env.K||'market56';
for(let rep=0;rep<2;rep++)for(const sk of ['all','none','mask','beams','tex','near','glow','far','details','frame']){
 await ev(`SCN31.on=${sk!=='all'};SCN31.skip=${JSON.stringify(['all','none'].includes(sk)?[]:[sk])};SCN31.clear();const d=document.createElement('div');d.id='scidle';d.style.cssText='position:fixed;inset:0;background:#000';d.innerHTML='<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;display:block">'+sbg('${k}')+'</svg>';document.body.appendChild(d)`);
 await page.waitForTimeout(1600);const tp=`/tmp/a31_tri2.json`;await b.startTracing(page,{path:tp,categories:['devtools.timeline','disabled-by-default-devtools.timeline']});
 await page.waitForTimeout(2000);await b.stopTracing();const E=JSON.parse(fs.readFileSync(tp,'utf8'));const T=E.traceEvents||E;let ra=0,pa=0;for(const e of T){if(e.ph!=='X'||!e.dur)continue;if(e.name==='RasterTask')ra+=e.dur/1000;if(e.name==='Paint')pa+=e.dur/1000}
 console.log(k,('-'+sk).padEnd(9),'raster ms/s',(ra/2).toFixed(1),'paint ms/s',(pa/2).toFixed(1));await ev(`document.getElementById('scidle').remove()`)}
await ev(`SCN31.skip=[];SCN31.on=true`);await b.close()})();
