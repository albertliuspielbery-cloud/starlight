const H=require('./h.js');
(async()=>{const o=await H.start('ipad');const {ev,W,page}=o;
// 量「誰最高」：每一種排法真正看到的頭頂高度
for(const vp of ['ipad','phone','land']){await o.setVP(vp);let bad=0,n=0,min=999;const ex=[];
 await ev(`hush();clearEnd&&clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(66);S.level=1;S.prog=1;S.q=0;S.qs=Array(16).fill('hand32:tall');go('stage')`);await W(1200);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1500);
 for(let k=0;k<13;k++){if(k){await ev(`S.__auto&&S.__auto()`);await W(3300)}
  const r=JSON.parse(await ev(`JSON.stringify([...document.querySelectorAll('.s12tk')].map(b=>{const s=b.querySelector('svg');const g=s.getBoundingClientRect();const m=s.getScreenCTM();let t=1e9;s.querySelectorAll('path,circle,ellipse,rect').forEach(e=>{const r=e.getBoundingClientRect();if(r.width>1&&getComputedStyle(e).opacity>.2&&r.top<t)t=r.top});return {h:parseFloat(b.style.height),top:Math.round(t),bot:Math.round(g.bottom),svgH:Math.round(g.height)}}))`));
  if(r.length<3)continue;n++;const w=r.reduce((a,c,i)=>c.h>r[a].h?i:a,0);const vis=r.map(x=>x.bot-x.top);const sv=[...vis].sort((a,b)=>b-a);const top=vis.indexOf(sv[0]);const diff=vis[w]-Math.max(...vis.filter((_,i)=>i!==w));min=Math.min(min,diff);
  if(diff<12){bad++;if(ex.length<6)ex.push(JSON.stringify({h:r.map(x=>x.h),vis}));if(bad<3)await o.shot('tall_bad'+bad)}}
 console.log(vp,'次數',n,'最高的只高不到12px：',bad,'最小差',min,ex.join(' '))}
await o.done()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
