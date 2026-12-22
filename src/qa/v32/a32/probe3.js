// 看病人可以用哪一種動物圖（A32 2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`(()=>{const ks=['dog','kitten','bear','bunny','pig','beaver58','otter48','dolphin','seal','dogshiba','dogcorgi','leopardcat','polarbear','blackbear','cat49','bunny30','hippo68','beaver69'];
 const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#fff;z-index:9999;display:grid;grid-template-columns:repeat(9,1fr);gap:4px;padding:6px';
 d.innerHTML=ks.map(k=>{let a='',r='';try{a=animal(k)}catch(e){a='x'}try{r=window.roundBody&&roundBody.has(k)?roundBody(k,'stand'):''}catch(e){r=''}return '<div style="border:1px solid #ccc;font:12px sans-serif"><div>'+k+'</div><div style="display:flex"><span style="width:50%;height:120px;display:block">'+a.replace('<svg ','<svg style="width:100%;height:100%" ')+'</span><span style="width:50%;height:120px;display:block">'+r.replace('<svg ','<svg style="width:100%;height:100%" ')+'</span></div></div>'}).join('');document.body.appendChild(d)})()`);
await page.waitForTimeout(800);await page.screenshot({path:'shots/probe_animals.jpg',type:'jpeg',quality:70});await b.close()})();
