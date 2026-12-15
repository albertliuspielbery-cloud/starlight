// M30：家長專區某一類（CAT=學習／時間）文字＋截圖。2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');const fs=require('fs');const CAT=process.env.CAT||'學習';
(async()=>{const b=await L.chromium.launch();
 const p=await L.open(b,{dev:'iphone',scale:1});
 await L.clean(p);await L.ev(p,`parentPanel()`);await p.waitForTimeout(1200);
 await p.evaluate(c=>{const o=[...document.querySelectorAll('.overlay')].pop();const e=[...o.querySelectorAll('button,[role=button],div')].filter(x=>x.innerText&&x.innerText.trim().startsWith(c)).pop();e&&e.click()},CAT);await p.waitForTimeout(1500);
 const t=await p.evaluate(()=>{const o=[...document.querySelectorAll('.overlay')].pop();return o?o.innerText:'(none)'});
 fs.writeFileSync(__dirname+'/parent_'+CAT+'.txt',t);console.log(t.slice(0,4000));
 await p.screenshot({path:__dirname+'/parent_'+CAT+'.jpg',type:'jpeg',quality:70,fullPage:false});
 console.log('errs',p.errs);await b.close()})();
