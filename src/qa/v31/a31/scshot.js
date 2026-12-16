// 場景升級樣張：用 sbg(k) 畫滿 iPad 畫面拍、闖關畫面拍、量 SVG 大小和畫一次的時間（A31 2026-12-15）
// TAG=before|after；KS=market56,river53；STAGE=56,53（章號）
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone';const VP=VPH?{width:390,height:844}:{width:1180,height:820};
const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const TAG=process.env.TAG||'after';
if(process.env.LITE==='1')await ev(`document.body.classList.add('lite');S.lite=true`);
if(TAG==='before')await ev(`if(window.SCN31){SCN31.on=false;SCN31.clear()}`);
const KS=(process.env.KS||'market56,river53').split(','),CH=(process.env.STAGE||'56,53').split(','),LV=(process.env.LV||'0,1').split(',');
const res={};
for(let i=0;i<KS.length;i++){const k=KS[i];
 // 1. 大小、畫一次的時間（字串產生＋放進頁面＋等兩個畫格；5 次取中位數；每次清快取）
 const m=JSON.parse(await ev(`(async()=>{const raf=()=>new Promise(r=>requestAnimationFrame(()=>r()));const out=[];let len=0,gen=[];
   for(let n=0;n<5;n++){try{window.SCN31&&SCN31.clear&&SCN31.clear()}catch(e){}const t0=performance.now();const s=sbg('${k}');const t1=performance.now();len=s.length;
    const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#000';d.innerHTML='<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;display:block">'+s+'</svg>';document.body.appendChild(d);
    await raf();await raf();const t2=performance.now();d.remove();gen.push(t1-t0);out.push(t2-t0);await new Promise(r=>setTimeout(r,120))}
   const out2=[];for(let n=0;n<5;n++){const t0=performance.now();const s=sbg('${k}');const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#000';d.innerHTML='<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;display:block">'+s+'</svg>';document.body.appendChild(d);await raf();await raf();out2.push(performance.now()-t0);d.remove();await new Promise(r=>setTimeout(r,120))}
   const med=a=>a.slice().sort((x,y)=>x-y)[2];return JSON.stringify({len,gen:+med(gen).toFixed(1),draw:+med(out).toFixed(1),cached:+med(out2).toFixed(1),nodes:(()=>{const d=document.createElement('div');d.innerHTML='<svg>'+sbg('${k}')+'</svg>';return d.querySelectorAll('*').length})()})})()`));
 res[k]=m;console.log(TAG,k,JSON.stringify(m));
 // 2. 畫滿畫面拍
 await ev(`(()=>{const d=document.createElement('div');d.id='scfull';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#000';d.innerHTML='<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;display:block">'+sbg('${k}')+'</svg>';document.body.appendChild(d)})()`);
 await W(500);await page.screenshot({path:`shots/sc_${k}_${TAG}${VPH?'_ph':''}.jpg`,type:'jpeg',quality:82});await ev(`document.getElementById('scfull').remove()`);
 // 3. 闖關畫面
 if(CH[i]){await ev(`hush();setCh(${+CH[i]-1});S.level=${+LV[i]||0};S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`);await W(1500);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1600);
  await page.screenshot({path:`shots/sc_${k}_${TAG}_stage${VPH?'_ph':''}.jpg`,type:'jpeg',quality:82});await ev(`hush();go('title')`);await W(900)}}
console.log('STAT',await ev(`JSON.stringify(window.SCN31?SCN31.stat:{})`),await ev(`JSON.stringify([...document.querySelectorAll('svg.rd40sbg,.rd40sbg svg')].map(x=>x.getAttribute('viewBox')))`));
fs.writeFileSync(`shots/sc_metrics_${TAG}${VPH?'_ph':''}${process.env.LITE==='1'?'_lite':''}.json`,JSON.stringify(res,null,1));
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
