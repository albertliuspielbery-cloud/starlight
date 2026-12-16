// 場景升級：每一層拿掉時的點陣化時間（找出最花時間的層）（A31）
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const VP={width:1180,height:820};
const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`window.__scHide=[...document.body.children].filter(e=>e.style.display!=='none');__scHide.forEach(e=>e.style.display='none')`);
const KS=(process.env.KS||'market56,river53').split(',');const SKS=['none','all','glow','far','ground','tex','objs','mask','beams','near','details','frame'];
for(const k of KS)for(const sk of SKS){
 await ev(`SCN31.on=${sk!=='all'};SCN31.skip=${JSON.stringify(sk==='none'||sk==='all'?[]:[sk])};SCN31.clear();window.__scS=sbg('${k}')`);
 const tp=`/tmp/a31_trs.json`;await b.startTracing(page,{path:tp,categories:['devtools.timeline','disabled-by-default-devtools.timeline']});
 await ev(`(async()=>{const raf=()=>new Promise(r=>requestAnimationFrame(()=>r()));for(let n=0;n<8;n++){const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#000';d.innerHTML='<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;display:block">'+__scS+'</svg>';document.body.appendChild(d);await raf();await raf();await raf();d.remove();await raf();await new Promise(r=>setTimeout(r,80))}})()`);
 await b.stopTracing();const E=JSON.parse(fs.readFileSync(tp,'utf8'));const T=E.traceEvents||E;let ra=0,ut=0;for(const e of T){if(e.ph!=='X'||!e.dur)continue;if(e.name==='RasterTask')ra+=e.dur/1000;if(e.name==='UpdateLayoutTree'||e.name==='Paint')ut+=e.dur/1000}
 console.log(k.padEnd(9),('-'+sk).padEnd(9),'raster',(ra/8).toFixed(1),'main',(ut/8).toFixed(1))}
await b.close()})();
