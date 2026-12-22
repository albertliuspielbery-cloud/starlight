// 第 66～70 章場景：App 裡經過 SCN31 升級後的樣子（BG66[k]），每張存 shots/up_<k>_<TAG>.jpg；ON=0 關掉升級比對
const L=require('../../../s7/lib.js');const O=__dirname+'/../shots/';const TAG=process.env.TAG||'L';const W=+(process.env.W||800),H=+(process.env.H||450);
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:Math.max(W,800),height:Math.max(H,600)}});
 const keys=await page.evaluate(()=>Object.keys(window.BG66||{}));const info=[];
 for(const k of keys){
  const r=await page.evaluate(([k,W,H,on])=>{document.body.classList.remove('lite');if(window.SCN31)SCN31.on=on!=='0';let d='';const t0=performance.now();try{d=BG66[k](W,H)}catch(e){return 'ERR '+e}const ms=Math.round(performance.now()-t0);
   let box=document.getElementById('upbox');if(!box){box=document.createElement('div');box.id='upbox';box.style.cssText='position:fixed;left:0;top:0;z-index:99999;background:#fff';document.body.appendChild(box)}
   box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice">${d}</svg>`;return (window.BG66[k].__s31?'up':'raw')+' '+ms+'ms '+d.length+(d.indexOf('scn31')>=0?' cut':'')},[k,W,H,process.env.ON||'1']);
  await page.waitForTimeout(150);const el=await page.$('#upbox svg');await el.screenshot({path:O+`up_${k}_${TAG}.jpg`,type:'jpeg',quality:80});info.push(k+':'+r)}
 console.log(info.join('\n'));console.log('errs',errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,5));await b.close()})();
