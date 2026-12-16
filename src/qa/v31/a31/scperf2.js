// 場景升級：每張場景第一次畫的時間（做樣板＋放進頁面畫出來），升級前／升級後／lite，5 輪取中位數（A31 2026-12-15）
// KS=逗號分開；SZ=800x400（整張）或 1088x744（闖關畫面大小）；N=5
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch({args:['--disable-frame-rate-limit','--disable-gpu-vsync']});const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const KS=(process.env.KS||'market56,river53').split(',');const N=+(process.env.N||5);const [SW,SH]=(process.env.SZ||'800x400').split('x').map(Number);
const r=JSON.parse(await ev(`(async()=>{const raf=()=>new Promise(r=>requestAnimationFrame(()=>r()));const sl=ms=>new Promise(r=>setTimeout(r,ms));
 const hid=[...document.body.children].filter(e=>e.style.display!=='none'&&e.tagName!=='IFRAME');hid.forEach(e=>{e.dataset.scp=e.style.display||'-';e.style.display='none'});
 const setMode=m=>{SCN31.on=m!=='before';const l=m==='lite';S.lite=l;document.body.classList.toggle('lite',l)};
 const draw=async s=>{const t0=performance.now();const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#000';d.innerHTML='<svg viewBox="0 0 ${SW} ${SH}" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;display:block">'+s+'</svg>';document.body.appendChild(d);d.getBoundingClientRect();await raf();await raf();const t=performance.now()-t0;d.remove();return t};
 const med=a=>{const x=a.slice().sort((p,q)=>p-q);return +x[x.length>>1].toFixed(1)};
 const res={};CHBG.market56(${SW},${SH});for(const k of ${JSON.stringify(KS)}){res[k]={};for(const m of ['before','after','lite']){const g1=[],g2=[],dr=[],fd=[];let len=0;
  for(let n=0;n<${N};n++){setMode(m);SCN31.clear();let t0=performance.now();let s=CHBG[k](${SW},${SH});const a=performance.now()-t0;const d1=await draw(s);g1.push(a);fd.push(a+d1);
   t0=performance.now();s=CHBG[k](${SW},${SH});g2.push(performance.now()-t0);len=s.length;dr.push(await draw(s));await sl(40)}
  res[k][m]={kb:+(len/1024).toFixed(1),build:med(g1),cached:med(g2),draw:med(dr),first:med(fd)}}}
 setMode('after');hid.forEach(e=>{e.style.display=e.dataset.scp==='-'?'':e.dataset.scp});return JSON.stringify(res)})()`));
const rows=[];for(const k in r){const B=r[k].before,A=r[k].after,Li=r[k].lite;rows.push(`${k.padEnd(16)} 前 ${String(B.kb).padStart(5)}KB 畫${String(B.first).padStart(5)}ms | 後 ${String(A.kb).padStart(5)}KB 做${String(A.build).padStart(5)} 第一次${String(A.first).padStart(5)}ms 之後${String(A.draw).padStart(5)}ms | lite ${String(Li.kb).padStart(5)}KB 第一次${String(Li.first).padStart(5)}ms`)}
console.log(rows.join('\n'));fs.writeFileSync(process.env.OUT||`shots/sc_perf_all_${SW}x${SH}.json`,JSON.stringify(r,null,1));console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
