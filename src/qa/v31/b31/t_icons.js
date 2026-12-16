// B31 補畫的答案卡圖示總表（從 App 裡的 ICONART 讀）＋再盤點一次
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 const h=await page.evaluate(()=>__ev(`(()=>{const I=window.__b31icons;if(!I)return 'none';return I.keys.concat(I.alias).map(k=>'<div style="display:inline-block;width:92px;text-align:center;font:14px sans-serif;margin:3px;color:#3A2A5A"><div style="width:76px;height:76px;margin:auto;background:#F6F2FF;border-radius:14px">'+(ICONART[k]||'')+'</div>'+k+'</div>').join('')})()`));
 await page.evaluate(h=>{const d=document.createElement('div');d.id='icx';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;padding:6px';d.innerHTML=h;d.querySelectorAll('svg').forEach(s=>{s.style.width='100%';s.style.height='100%'});document.body.appendChild(d)},h);
 await page.waitForTimeout(500);await page.screenshot({path:__dirname+'/tmp/icons31.png'});
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,5)));await b.close()})();
