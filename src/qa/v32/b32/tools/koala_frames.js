// 小無尾熊呼呼：在 App 裡用真的 CSS 動畫，停在不同時間點截圖（平常、眨眼、耳朵抖、打哈欠、睡覺吸氣／吐氣）→ shots/ko_*.png
const L=require('../../../s7/lib.js');const O=__dirname+'/../shots/';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1180,height:820}});
 await page.evaluate(()=>{const d=document.createElement('div');d.id='kotest';d.style.cssText='position:fixed;left:0;top:0;width:1180px;height:820px;background:#F4F0FA;z-index:99999;display:flex;align-items:center;justify-content:center';document.body.appendChild(d)});
 const F=[['ko_1_normal',{},0],['ko_2_blink',{hbBlink:400},0],['ko_3_ear',{a32xEar:5950},0],['ko_4_yawn',{a32xYo:11700,a32xYc:11700,a32xYm:11700,a32xYs:11700},0],['ko_5_sleep_in',{a32xBre:1900,a32xHb:1900,a32xZz:1000},1],['ko_6_sleep_out',{a32xBre:0,a32xHb:0,a32xZz:2600},1]];
 const info=[];
 for(const [nm,T,sl] of F){
  const r=await page.evaluate(([T,sl])=>{const svg=sl?window.PET66.pose('koala32','sleep','style="width:520px;height:520px"'):window.PET66.koala32('style="width:520px;height:520px"');
   document.body.classList.remove('lite');const box=document.getElementById('kotest');box.innerHTML=svg;box.querySelectorAll('*').forEach(e=>getComputedStyle(e).animationName);const an=document.getAnimations().filter(a=>a.effect&&a.effect.target&&box.contains(a.effect.target));
   an.forEach(a=>{a.pause();const t=T[a.animationName];a.currentTime=t==null?0:t});return an.length+'/'+document.getAnimations().length+'/'+document.body.className+'/'+getComputedStyle(box.querySelector('.a32xym')||box).animationName},[T,sl]);
  await page.waitForTimeout(200);const el=await page.$('#kotest svg');await el.screenshot({path:O+nm+'.png'});info.push(nm+':'+r)}
 console.log(info.join(' '),errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4));await b.close()})();
