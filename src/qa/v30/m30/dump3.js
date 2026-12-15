// M30：完整學習報告、指定加強練習的畫面（看要準備哪些資料）。2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();
 const p=await L.open(b,{dev:'iphone',scale:1});
 for(const [k,c] of [['rep','__lrReport()'],['focus','__FOCUS.setup()']]){
  await L.clean(p);await L.ev(p,c);await p.waitForTimeout(1500);
  const t=await p.evaluate(()=>{const o=[...document.querySelectorAll('.overlay')].pop();return (o?o.innerText:'(none)')+'\n----\n'+document.querySelector('#screen').innerText.slice(0,1500)});
  fs.writeFileSync(__dirname+'/d3_'+k+'.txt',t);console.log('=====',k,t.slice(0,1800));
  await p.screenshot({path:__dirname+'/d3_'+k+'.jpg',type:'jpeg',quality:70});
  await p.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()))}
 console.log('errs',p.errs);await b.close()})();
