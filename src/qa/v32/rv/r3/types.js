const H=require('./h.js');
(async()=>{const o=await H.start(process.argv[2].split(',')[0]);const {ev,W,page}=o;const CODES=process.argv[3].split(',');
for(const vp of process.argv[2].split(',')){await o.setVP(vp);
for(const cc of CODES){const [code,chs]=cc.split('@');const ch=+(chs||66);const n='t_'+code.replace(/[:|+]/g,'_')+'_'+ch;
 await ev(`hush();clearEnd&&clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${ch-1});S.level=${process.env.LV||1};S.prog=1;S.q=0;S.qs=[${JSON.stringify(code)},'quiz:五種感覺'];go('stage')`);await W(1000);
 await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(2000);
 await o.shot(n);await o.audit(n);
 if(process.env.MID){for(let k=0;k<+process.env.MID;k++){await ev(`S.__auto&&S.__auto()`);await W(+(process.env.GAP||1500));await o.shot(n+'_m'+k)}}
}}
await o.done()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
