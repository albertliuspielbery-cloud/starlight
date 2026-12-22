// 第 66～70 章 16 張場景掃一遍：每張場景的闖關畫面（真的題目畫面，換成指定場景）＋純場景。node tools/scsweep.js <ipad|ph|land> [k,k]  →  /tmp/sw/<k>_<vp>.jpg（闖關）、<k>_<vp>_r.jpg（只有背景）
const L=require('../../../s7/lib.js');const fs=require('fs');fs.mkdirSync('/tmp/sw',{recursive:true});const VP={ipad:[1180,820],ph:[390,844],land:[844,390]};const vps=(process.argv[2]||'ipad,ph,land').split(',');
const CH={check66:66,sense66:66,gate66:66,gym67:67,field67:67,sunny67:67,snack68:68,slide68:68,wash68:68,gate68:68,bath69:69,class69:69,bathN69:69,night70:70,morning70:70,cert70:70};
const T0=Date.now();const ST=require('./stsweep.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:VP[vps[0]][0],height:VP[vps[0]][1]},save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),wallet:300,liteUser:true,lite:false})});const ev=s=>page.evaluate(s=>__ev(s),s);
 for(const vp of vps){await page.setViewportSize({width:VP[vp][0],height:VP[vp][1]});await page.waitForTimeout(300);
 for(const k of (process.argv[3]?process.argv[3].split(','):Object.keys(CH))){
  await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
  await ev(`hush();clearEnd&&clearEnd();setCh(${CH[k]-1});S.level=0;S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`);await page.waitForTimeout(1200);
  await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await page.waitForTimeout(900);
  const r=await page.evaluate(k=>{if(!RD40BG[k])return '沒有登記';RD40BG.stageBackdrop(document.querySelector('.stage'),k);const v=document.querySelector('.rd40sbg svg');return v.getAttribute('viewBox')+' band '+SCN31.lastBand+' '+v.innerHTML.length},k);
  await page.waitForTimeout(500);await page.screenshot({path:`/tmp/sw/${k}_${vp}.jpg`,type:'jpeg',quality:82});
  await page.evaluate(()=>{const s=document.querySelector('.rd40sbg');const st=document.createElement('style');st.id='swx';st.textContent='body *{visibility:hidden!important}.rd40sbg,.rd40sbg *{visibility:visible!important}';document.head.appendChild(st)});await page.waitForTimeout(120);await page.screenshot({path:`/tmp/sw/${k}_${vp}_r.jpg`,type:'jpeg',quality:82});await page.evaluate(()=>document.getElementById('swx').remove());console.log(vp,k,r)}
}
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4)));if(!process.env.ONLY)await ST.run(b,'princess',[66,67,68,69,70],['ipad'],true,T0);await b.close()})();
