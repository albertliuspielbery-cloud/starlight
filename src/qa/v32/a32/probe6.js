// 字型裡的小寫 l 跟大寫 I（A32 2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`(()=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#fff;z-index:9999;padding:20px;font-size:60px;color:#5A3AB0';
 d.innerHTML='<div style="font-family:var(--latin);font-weight:700">Baloo: l I 1 | lip Ilk</div><div style="font-family:Huninn">粉圓: 聽聽 l 的音 I l 1</div><div style="font-family:inherit">預設: 聽聽 l 的音 I</div>';document.body.appendChild(d)})()`);
await page.waitForTimeout(800);await page.screenshot({path:'shots/probe_font.jpg',type:'jpeg',quality:72,clip:{x:0,y:0,width:1180,height:320}});await b.close()})();
