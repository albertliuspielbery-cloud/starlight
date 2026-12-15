const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.env.HERO||'princess';
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:56,progs:Array(55).fill(10),ch:54})});
 await page.evaluate(()=>{window.__g27eaAll=1;__ev(`go('eact')`)});await page.waitForTimeout(1500);
 await page.screenshot({path:`ea_menu_${hero}.jpg`,type:'jpeg',quality:75});
 const mv=['g27swim','g27flap','g27brush','g27wash','g27nod','g27shake','g27drive','g27hug'];
 await page.evaluate(mv=>__ev(`(()=>{const mv=${JSON.stringify(mv)};const isb=window.HERO==='prince';const s=RIG.svgOf[isb?'b':'g'](S.look);
  const d=document.createElement('div');d.id='g27pose';d.style.cssText='position:fixed;inset:0;z-index:9999;background:#2A2266;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:20px';
  d.innerHTML=mv.map(m=>'<div style="background:#fff;border-radius:16px;text-align:center;font:700 18px sans-serif;color:#333">'+s.replace('<svg ','<svg class="rj rjm-'+m+' rj-rm" style="width:220px;height:300px" ')+'<div>'+m+'</div></div>').join('');document.body.appendChild(d)})()`),mv);
 await page.waitForTimeout(600);await page.screenshot({path:`ea_poses_${hero}.jpg`,type:'jpeg',quality:80});
 await page.evaluate(()=>document.getElementById('g27pose').remove());
 // 第 4 級小考一題
 await page.evaluate(()=>__ev(`(()=>{const b=document.querySelector('.eacard[data-lv="4"]');if(b)b.click()})()`));await page.waitForTimeout(800);
 await page.evaluate(()=>__ev(`(()=>{const b=document.querySelector('#easkip');if(b)b.click()})()`));await page.waitForTimeout(4000);
 await page.screenshot({path:`ea_quiz_${hero}.jpg`,type:'jpeg',quality:75});
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
