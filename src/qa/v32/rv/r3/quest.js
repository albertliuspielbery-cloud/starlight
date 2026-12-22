const H=require('./h.js');// 大冒險每一步截圖；node quest.js land 66,67
(async()=>{const o=await H.start(process.argv[2].split(',')[0]);const {ev,W,page}=o;
for(const vp of process.argv[2].split(',')){await o.setVP(vp);for(const c of process.argv[3].split(',')){
 await ev(`hush();clearEnd&&clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${c-1});S.level=9;S.prog=9;S.q=0;S.qs=['quest32:${c}','quiz:五種感覺'];go('stage')`);await W(1100);
 await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1700);
 for(let i=0;i<7;i++){if(await ev(`!document.querySelector('.s11q')`))break;await o.shot(`q${c}_${i+1}`);const t=await o.audit(`q${c}_${i+1}`);
  const before=await ev(`document.querySelectorAll('.q9dots i.on').length`);await ev(`(()=>{const t=[...document.querySelectorAll('.s11qti')];if(t.length)t.forEach(b=>b.click());else S.__step&&S.__step()})()`);
  for(let k=0;k<30;k++){await W(350);if(await ev(`!document.querySelector('.s11q')||(document.querySelectorAll('.q9dots i.on').length>${before}&&!!document.querySelector('.q9main .q9sc,.q9main button'))`))break}await W(900)}
}}
await o.done()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
