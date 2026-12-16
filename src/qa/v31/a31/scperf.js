// 場景升級：量大小和畫一次的時間（升級前／升級後／lite 交錯量，15 輪取中位數；畫面上其他東西先藏起來）（A31 2026-12-15）
// KS=market56,river53；VP=phone 用 iPhone 大小
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch({args:['--disable-frame-rate-limit','--disable-gpu-vsync']});const errs=[];const VPH=process.env.VP==='phone';const VP=VPH?{width:390,height:844}:{width:1180,height:820};
const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
const KS=(process.env.KS||'market56,river53').split(',');const N=+(process.env.N||15);
const r=JSON.parse(await ev(`(async()=>{const raf=()=>new Promise(r=>requestAnimationFrame(()=>r()));const sl=ms=>new Promise(r=>setTimeout(r,ms));
 const hid=[...document.body.children].filter(e=>e.style.display!=='none');hid.forEach(e=>e.dataset.scp=e.style.display||'-');hid.forEach(e=>e.style.display='none');
 const setMode=m=>{SCN31.on=m!=='before';const l=m==='lite';S.lite=l;document.body.classList.toggle('lite',l)};
 const draw=async s=>{const t0=performance.now();const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#000';d.innerHTML='<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;display:block">'+s+'</svg>';document.body.appendChild(d);d.getBoundingClientRect();await raf();await raf();const t=performance.now()-t0;d.remove();return t};
 const med=a=>{const x=a.slice().sort((p,q)=>p-q);return +x[x.length>>1].toFixed(1)};
 const res={};for(const k of ${JSON.stringify(KS)}){res[k]={};const acc={};for(const m of ['before','after','lite'])acc[m]={gen1:[],gen:[],draw:[],len:0,nodes:0};
  for(let n=0;n<${N};n++)for(const m of ['before','after','lite']){setMode(m);SCN31.clear();
   let t0=performance.now();let s=sbg(k);acc[m].gen1.push(performance.now()-t0);
   t0=performance.now();s=sbg(k);acc[m].gen.push(performance.now()-t0);acc[m].len=s.length;
   acc[m].nodes=(s.match(/<[a-zA-Z]/g)||[]).length;acc[m].draw.push(await draw(s));await sl(60)}
  for(const m in acc)res[k][m]={len:acc[m].len,kb:+(acc[m].len/1024).toFixed(1),nodes:acc[m].nodes,firstBuildMs:med(acc[m].gen1),genMs:med(acc[m].gen),drawMs:med(acc[m].draw)}}
 setMode('after');hid.forEach(e=>{e.style.display=e.dataset.scp==='-'?'':e.dataset.scp});return JSON.stringify(res)})()`));
for(const k in r)for(const m in r[k])console.log(k.padEnd(9),m.padEnd(6),JSON.stringify(r[k][m]));
// 2. 用瀏覽器追蹤記錄量真正的排版＋繪製＋點陣化時間（每種 8 次平均）
await ev(`window.__scHide=[...document.body.children].filter(e=>e.style.display!=='none');__scHide.forEach(e=>e.style.display='none')`);
for(const k of KS)for(const m of ['before','after','lite']){
 await ev(`SCN31.on=${m!=='before'};S.lite=${m==='lite'};document.body.classList.toggle('lite',${m==='lite'});SCN31.clear();window.__scS=sbg('${k}')`);
 const tp=`/tmp/a31_tr_${k}_${m}.json`;await b.startTracing(page,{path:tp,categories:['devtools.timeline','disabled-by-default-devtools.timeline']});
 await ev(`(async()=>{const raf=()=>new Promise(r=>requestAnimationFrame(()=>r()));for(let n=0;n<8;n++){const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#000';d.innerHTML='<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;display:block">'+__scS+'</svg>';document.body.appendChild(d);await raf();await raf();await raf();d.remove();await raf();await new Promise(r=>setTimeout(r,80))}})()`);
 await b.stopTracing();const ev2=JSON.parse(fs.readFileSync(tp,'utf8'));const E=ev2.traceEvents||ev2;const sum={};
 for(const e of E){if(e.ph!=='X'||!e.dur)continue;const nm=e.name;if(['Layout','UpdateLayoutTree','PrePaint','Paint','RasterTask','ParseHTML','Layerize','Commit'].includes(nm))sum[nm]=(sum[nm]||0)+e.dur/1000}
 const per={};for(const x in sum)per[x]=+(sum[x]/8).toFixed(1);const main=+(((sum.Layout||0)+(sum.UpdateLayoutTree||0)+(sum.PrePaint||0)+(sum.Paint||0)+(sum.ParseHTML||0))/8).toFixed(1),rast=+((sum.RasterTask||0)/8).toFixed(1);
 r[k][m].traceMainMs=main;r[k][m].traceRasterMs=rast;console.log('trace',k.padEnd(9),m.padEnd(6),'main',main,'raster',rast,JSON.stringify(per));fs.unlinkSync(tp)}
// 3. 畫面放著不動時（雲、動物在動）每秒的繪製＋點陣化時間
for(const k of KS)for(const m of ['before','after','lite']){
 await ev(`SCN31.on=${m!=='before'};S.lite=${m==='lite'};document.body.classList.toggle('lite',${m==='lite'});SCN31.clear();const d=document.createElement('div');d.id='scidle';d.style.cssText='position:fixed;inset:0;background:#000';d.innerHTML='<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;display:block">'+sbg('${k}')+'</svg>';document.body.appendChild(d)`);
 await page.waitForTimeout(1600);const tp=`/tmp/a31_tri.json`;await b.startTracing(page,{path:tp,categories:['devtools.timeline','disabled-by-default-devtools.timeline']});
 await page.waitForTimeout(2000);await b.stopTracing();const E=JSON.parse(fs.readFileSync(tp,'utf8'));const T=E.traceEvents||E;let ra=0,pa=0;for(const e of T){if(e.ph!=='X'||!e.dur)continue;if(e.name==='RasterTask')ra+=e.dur/1000;if(e.name==='Paint'||e.name==='PrePaint'||e.name==='UpdateLayoutTree')pa+=e.dur/1000}
 r[k][m].idleMsPerSec=+((ra+pa)/2).toFixed(1);console.log('idle ',k.padEnd(9),m.padEnd(6),'ms/s',((ra+pa)/2).toFixed(1),'(raster',(ra/2).toFixed(1)+')');await ev(`document.getElementById('scidle').remove()`);fs.unlinkSync(tp)}
await ev(`SCN31.on=true;S.lite=false;document.body.classList.remove('lite');__scHide.forEach(e=>e.style.display='')`);
fs.writeFileSync(`shots/sc_perf${VPH?'_ph':''}.json`,JSON.stringify(r,null,1));console.log('ERRS',JSON.stringify(errs.slice(0,5)));await b.close()})();
