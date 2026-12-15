// 在遊戲裡（App 版）確認 n25c 載入、沒有 console 錯誤、圖都畫得出來 —— 2026-12-03 星光工作室
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const out={};
 for(const [hero,vp] of [['princess',{width:1180,height:820}],['prince',{width:390,height:844}]]){
 const {page,errs}=await L.open(b,{ver:'app',hero,vp,owned:['full'],save:L.save40(hero)});
 const r=await page.evaluate(()=>{const ids=Object.keys(window.G25ART||{});const reg=window.__art25reg;const p=__ev("typeof art==='function'?art('🐼'):''");
  const box=document.createElement('div');box.id='a25t';box.style.cssText='position:fixed;inset:0;z-index:99999;background:#FFF6FB;display:flex;flex-wrap:wrap;gap:8px;padding:12px;align-content:flex-start';
  box.innerHTML=ids.map(id=>`<div style="width:110px;text-align:center;font-size:11px">${G25ART[id](96)}<br>${id}</div>`).join('')+`<div style="width:110px">${p}</div>`;document.body.appendChild(box);
  return {ids,reg,pandaOK:/g25art/.test(p)&&/viewBox="0 0 100 100"/.test(p),g25:typeof window.G25==='object'}});
 await page.waitForTimeout(500);await page.screenshot({path:__dirname+'/shots/check_'+hero+'.png'});
 out[hero]={...r,errs:errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(e))};await page.context().close()}
 console.log(JSON.stringify(out,null,1));await b.close()})();
