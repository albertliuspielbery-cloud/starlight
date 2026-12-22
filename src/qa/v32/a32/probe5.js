// B32 張嘴特寫放大看：底圖、疊 teeth(6)/(10)/(16)（A32 2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`(()=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#fff;z-index:9999;display:grid;grid-template-columns:repeat(4,1fr);gap:4px';
 const one=(t)=>'<div style="position:relative;height:400px">'+ART32.dental('cat','open').replace('<svg ','<svg viewBox="30 36 40 30" style="position:absolute;inset:0;width:100%;height:100%" ')+(t?ART32.teeth(t,0).replace('<svg ','<svg viewBox="30 36 40 30" style="position:absolute;inset:0;width:100%;height:100%" '):'')+'</div>';
 d.innerHTML=one(0)+one(6)+one(10)+one(16);document.body.appendChild(d)})()`);
await page.waitForTimeout(600);await page.screenshot({path:'shots/probe_mouth.jpg',type:'jpeg',quality:72,clip:{x:0,y:0,width:1180,height:410}});
console.log(await ev(`(()=>{const h=document.createElement('div');h.innerHTML=ART32.dental('cat','open');document.body.appendChild(h);return [...h.querySelectorAll('[class]')].map(e=>(e.getAttribute('class')||'')).filter((v,i,a)=>a.indexOf(v)===i).join(' ').slice(0,600)})()`));
await b.close()})();
