const H=require('./h.js');
(async()=>{const o=await H.start('ipad');const {ev,W}=o;
for(const vp of ['ipad','phone','land']){await o.setVP(vp);for(const [code,c] of [['quest32:66',66],['quest31:61',61],['quest31:63',63],['quest31:64',64]]){
 await ev(`hush();clearEnd&&clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${c-1});S.level=9;S.prog=9;S.q=0;S.qs=['${code}','quiz:五種感覺'];go('stage')`);await W(1100);
 await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1300);
 for(let i=0;i<6;i++){const r=await ev(`JSON.stringify((()=>{const s=document.querySelector('.q9sc');if(!s)return 0;const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round)};const lab=document.querySelector('.s11qti small');return {sc:R(s),zc:R(document.querySelector('.s11qzc')),pc:R(document.querySelector('.s11qpc')),lab:lab?getComputedStyle(lab).color+' '+lab.textContent:'',tap:[...document.querySelectorAll('.s11qti')].map(b=>R(b)[3]).join(','),cap:(document.querySelector('.prompt')||{}).textContent.trim().slice(0,16)}})())`);
  const x=JSON.parse(r);if(x&&(x.zc||x.lab))console.log(vp,code,i+1,r);if(x&&x.zc)await o.shot('qz_'+c);if(x&&x.lab)await o.shot('qt_'+c);
  await ev(`(()=>{const t=[...document.querySelectorAll('.s11qti')];if(t.length)t.forEach(b=>b.click());else S.__step&&S.__step()})()`);await W(3600);if(await ev(`!document.querySelector('.s11q')`))break}}}
await o.done()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
