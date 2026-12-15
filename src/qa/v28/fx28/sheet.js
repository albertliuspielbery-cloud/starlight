// 樣張：各類配件 × 公主／王子，凍結在 3 個時間點（連拍）
const L=require('../../s7/lib.js');
const H=process.env.H||'princess',OFF=process.env.OFF==='1';
const SETS=JSON.parse(process.env.SETS);
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',hero:H,owned:['full'],errs});
await page.evaluate(([sets,off])=>__ev(`(()=>{document.body.classList.remove('lite');try{S.lite=false}catch(e){}FX8.max=40;FX8.off=${off?1:0};document.querySelectorAll('.overlay').forEach(o=>o.remove());
 const box=document.createElement('div');box.id='fxs';box.style.cssText='position:fixed;inset:0;z-index:9999;background:linear-gradient(#EAF4FF,#FFF4FA);display:grid;grid-template-columns:repeat(${sets.length},minmax(0,1fr));gap:0;padding:8px;font:16px sans-serif;color:#4A3A8A';
 const S=${JSON.stringify(sets)};
 box.innerHTML=S.map(([lab,look])=>'<div style="text-align:center;overflow:visible"><div style="height:290px;overflow:visible">'+princess(Object.assign({},S0(),look),'style="height:290px;width:auto;overflow:visible"')+'</div><div>'+lab+'</div></div>').join('');
 function S0(){return {dress:window.HERO==='prince'?'b_royal':'royal',hair:window.HERO==='prince'?'black':'brown',hs:undefined}}
 document.body.appendChild(box);FX8.check()})()`),[SETS,OFF]);
await page.waitForTimeout(600);
const fr=(process.env.FR||'0.70,0.80,0.87').split(',').map(Number);
for(let i=0;i<fr.length;i++){await page.evaluate(p=>{document.getAnimations().forEach(a=>{try{const t=a.effect.getTiming();const d=+t.duration||0;a.pause();a.currentTime=(+t.delay||0)+(p*d)}catch(e){}})},fr[i]);
 await page.waitForTimeout(150);await page.screenshot({path:`${process.env.OUT||'s'}_${i}.jpg`,type:'jpeg',quality:85,clip:{x:0,y:0,width:1180,height:340}})}
console.log(errs.filter(e=>!/promo.json/.test(e)).slice(0,8));await b.close()})();
