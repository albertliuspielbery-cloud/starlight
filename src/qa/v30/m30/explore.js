// M30：看幾個關卡的題目清單＋小預覽。2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');const fs=require('fs');
const LV=(process.env.LV||'2:0,3:3,5:6,30:0,42:3').split(',').map(x=>x.split(':').map(Number));
(async()=>{const b=await L.chromium.launch();
 const p=await L.open(b,{dev:'iphone',scale:1});
 for(const [ch,lv] of LV){
  await L.clean(p);await L.ev(p,`(()=>{S.pmode=null;setCh(${ch-1});S.prog=10;startLevel(${lv})})()`);await p.waitForTimeout(1300);
  await p.evaluate(()=>{const o=document.querySelector('.overlay');if(o){const x=o.querySelector('button');if(x)x.click()}});await p.waitForTimeout(2500);
  const q=await L.ev(p,'JSON.stringify(S.qs)');console.log(ch,lv,q);
  await L.ev(p,'hush()');await p.screenshot({path:`${__dirname}/ex_${ch}_${lv}.jpg`,type:'jpeg',quality:60})}
 console.log('errs',p.errs);await b.close()})();
