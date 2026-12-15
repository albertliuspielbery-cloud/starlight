// M30：指定題型的預覽（CH 章、LVI 關、TYPES 題型清單）。2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');
const CH=+(process.env.CH||5),LVI=+(process.env.LVI||0),TYPES=(process.env.TYPES||'zhuyin,spell,pin,catch').split(',');
(async()=>{const b=await L.chromium.launch();
 const p=await L.open(b,{dev:'iphone',scale:1});
 for(const t of TYPES){
  await L.clean(p);await L.ev(p,`(()=>{S.pmode=null;setCh(${CH-1});S.prog=10;startLevel(${LVI});S.qs[0]=${JSON.stringify(t)}})()`);await p.waitForTimeout(1300);
  await p.evaluate(()=>{const o=document.querySelector('.overlay');if(o){const x=o.querySelector('button');if(x)x.click()}});await p.waitForTimeout(2800);
  const q=await p.evaluate(()=>{const e=document.querySelector('.prompt');return e?e.innerText.replace(/\s+/g,' '):''});console.log(t,'|',q);
  await L.ev(p,'hush()');await p.screenshot({path:`${__dirname}/ty_${t.replace(/[^a-z0-9]/gi,'_')}.jpg`,type:'jpeg',quality:60})}
 console.log('errs',p.errs);await b.close()})();
