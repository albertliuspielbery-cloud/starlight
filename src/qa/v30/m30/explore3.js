// M30：寫字畫面各階段預覽。2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');
const CH=+(process.env.CH||30),TYPES=(process.env.TYPES||'write:ㄊ:1').split(','),TS=(process.env.TS||'1500,3500,6000').split(',').map(Number);
(async()=>{const b=await L.chromium.launch();
 const p=await L.open(b,{dev:'iphone',scale:1});
 for(const t of TYPES){
  await L.clean(p);await L.ev(p,`(()=>{S.pmode=null;setCh(${CH-1});S.prog=10;startLevel(0);S.qs[0]=${JSON.stringify(t)}})()`);await p.waitForTimeout(1300);
  await p.evaluate(()=>{const o=document.querySelector('.overlay');if(o){const x=o.querySelector('button');if(x)x.click()}});
  let last=0;for(const ms of TS){await p.waitForTimeout(ms-last);last=ms;
   const q=await p.evaluate(()=>{const e=document.querySelector('.prompt');return e?e.innerText.replace(/\s+/g,' '):''});console.log(t,ms,'|',q);
   await p.screenshot({path:`${__dirname}/wr_${t.split(':')[2]}_${ms}.jpg`,type:'jpeg',quality:60})}
  await L.ev(p,'hush()')}
 console.log('errs',p.errs);await b.close()})();
