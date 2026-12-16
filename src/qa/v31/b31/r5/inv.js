// 動物圖示一覽（現在 App 裡的 art()）：TAG=before|after
const L=require('../../../s7/lib.js');const fs=require('fs');const K=JSON.parse(fs.readFileSync(process.env.KF||'/tmp/animals.json','utf8'));
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],vp:{width:1400,height:900}});
 const h=await page.evaluate(k=>__ev(`(()=>{const K=${JSON.stringify(k)};return K.map(e=>'<div style="display:inline-block;width:96px;text-align:center;font:12px sans-serif;margin:2px"><div style="width:82px;height:82px;margin:auto;background:#F6F2FF;border-radius:12px">'+art(e)+'</div>'+e+'</div>').join('')})()`),K);
 await page.evaluate(h=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;padding:6px;overflow:hidden';d.innerHTML=h;d.querySelectorAll('svg').forEach(s=>{s.style.width='100%';s.style.height='100%'});d.querySelectorAll('.emoji').forEach(s=>s.style.fontSize='56px');document.body.appendChild(d)},h);
 await page.waitForTimeout(500);await page.screenshot({path:__dirname+'/shots/animals_'+(process.env.TAG||'before')+'.png'});await b.close()})();
