// 第 56～60 章題目畫面背景（mix）：每章第 2 關一張，iPad
const L=require('../../s7/lib.js');const OUT='/home/claude/w/s7_b30/qa/v30/b30/shots/';const vp=(process.argv[2]||'1180x820').split('x').map(Number);
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],save:L.save40('princess',{chDone:60,ch:59,progs:Array(60).fill(10)}),errs,vp:{width:vp[0],height:vp[1]}});
 const files=[];
 for(const c of [56,57,58,59,60]){await page.evaluate(c=>__ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());hush();setCh(${c-1});S.level=1;S.q=0;S.lvMiss=0;go('stage')})()`),c);await page.waitForTimeout(2600);
  await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.waitForTimeout(300);const f=OUT+`stage${c}_${vp[0]}.jpg`;await page.screenshot({path:f,type:'jpeg',quality:65});files.push(f)}
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
