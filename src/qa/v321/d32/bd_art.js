// 樂手樣張
const L=require('../../s7/lib.js');const path=require('path');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],vp:{width:1500,height:1000},save:L.save40('princess',{chDone:70,progs:Array(70).fill(10)}),errs});
 page.on('console',m=>{if(/n33d/.test(m.text()))console.log('LOG',m.text())});
 const r=await page.evaluate(()=>{const A=window.__BD33A;if(!A)return 'no art';const ks=Object.keys(A.MU);
  document.body.innerHTML='<div style="position:fixed;inset:0;overflow:auto;background:linear-gradient(#6A5AB8,#8A7AE0);z-index:99999;display:flex;flex-wrap:wrap;align-content:flex-start">'+ks.map(k=>`<div style="width:300px;height:222px">${A.muSVG(k)}</div>`).join('')+ks.map(k=>`<div style="width:148px;height:148px">${A.badgeSVG(k)}</div>`).join('')+'</div>';
  return ks.map(k=>k+':'+A.bodyNoArm(A.MU[k].b).n).join(' ')});
 console.log(r);await page.waitForTimeout(500);await page.screenshot({path:path.join(__dirname,'bd_art.jpg'),type:'jpeg',quality:86});console.log(errs.filter(e=>!/promo|TUNNEL/.test(e)).slice(0,4));await b.close()})();
