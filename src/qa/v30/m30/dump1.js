// M30：打開家長專區，列出文字（確認功能）＋存 jpeg。2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();
 const p=await L.open(b,{dev:'iphone',scale:1});
 await L.clean(p);await L.ev(p,`parentPanel()`);await p.waitForTimeout(1500);
 const t=await p.evaluate(()=>{const o=[...document.querySelectorAll('.overlay')].pop();return o?o.innerText:'(none)'});
 fs.writeFileSync(__dirname+'/parent_text.txt',t);console.log(t.slice(0,3000));
 await p.screenshot({path:__dirname+'/parent1.jpg',type:'jpeg',quality:70});
 console.log('errs',p.errs);await b.close()})();
