// 場景升級：拿掉某一層，第一次畫的時間（A31）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch({args:['--disable-frame-rate-limit','--disable-gpu-vsync']});const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const KS=(process.env.KS||'market56').split(',');
console.log(await ev(`(async()=>{const raf=()=>new Promise(r=>requestAnimationFrame(()=>r()));const sl=ms=>new Promise(r=>setTimeout(r,ms));
 const hid=[...document.body.children].filter(e=>e.style.display!=='none'&&e.tagName!=='IFRAME');hid.forEach(e=>{e.style.display='none'});
 const draw=async s=>{const t0=performance.now();const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#000';d.innerHTML='<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;display:block">'+s+'</svg>';document.body.appendChild(d);d.getBoundingClientRect();await raf();await raf();const t=performance.now()-t0;d.remove();return t};
 const med=a=>{const x=a.slice().sort((p,q)=>p-q);return +x[x.length>>1].toFixed(1)};const out=[];
 for(const k of ${JSON.stringify(KS)}){const row=[k];for(const sk of ['off','none','mask','beams','tex','glow','far','water','details','frame','mask+beams']){const fd=[];
  for(let n=0;n<9;n++){SCN31.on=sk!=='off';SCN31.skip=sk==='none'||sk==='off'?[]:sk.split('+');SCN31.clear();const t0=performance.now();const s=CHBG[k](800,400);const a=performance.now()-t0;fd.push(a+await draw(s));await sl(30)}
  row.push(sk+':'+med(fd))}out.push(row.join(' '))}SCN31.skip=[];SCN31.on=true;return out.join(' || ')})()`));
await b.close()})();
