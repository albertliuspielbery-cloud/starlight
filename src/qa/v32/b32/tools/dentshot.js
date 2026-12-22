// 牙醫站兩張背景在 App 裡的樣子 → shots/<DIR>/dent_<kind>_L.jpg（800×450）
const L=require('../../../s7/lib.js');const O=__dirname+'/../shots/'+(process.env.DIR||'')+'/';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:800,height:600}});
 for(const k of ['room','sea']){await page.evaluate(k=>{document.body.classList.remove('lite');let box=document.getElementById('upbox');if(!box){box=document.createElement('div');box.id='upbox';box.style.cssText='position:fixed;left:0;top:0;z-index:99999;background:#fff';document.body.appendChild(box)}
  box.innerHTML=ART32.dentBG(k,800,450).replace('<svg ','<svg width="800" height="450" ')},k);await page.waitForTimeout(200);const el=await page.$('#upbox svg');await el.screenshot({path:O+`dent_${k}_L.jpg`,type:'jpeg',quality:80})}
 console.log('errs',errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4));await b.close()})();
