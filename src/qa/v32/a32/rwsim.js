// 寶石雨間隔模擬（A32 2026-12-22）：老玩家只剩 5 種獎品時，舊規則（避開最近 3 次）和新規則（少於 7 種只避開上一次）各抽 10 萬次，看寶石雨隔幾關出現
const RW_W={pick:3,box:3,petgift:2,chest:1,rain:2,wheel:2,balloon:2,room:2,treat:1};
const AV=['chest','rain','wheel','balloon','treat'];   // 老玩家：衣服房間都拿完，只剩 5 種
function sim(rule,N=100000){let hist=[];const gaps={};let last=-1;
 for(let i=0;i<N;i++){const av0=Object.keys(RW_W).filter(t=>AV.includes(t));const back=rule==='old'?3:(av0.length<7?1:3);
  let c=av0.filter(t=>!hist.slice(-back).includes(t));if(!c.length)c=av0;let tot=c.reduce((a,t)=>a+RW_W[t],0),r=Math.random()*tot,t=c[0];for(const k of c){r-=RW_W[k];if(r<0){t=k;break}}
  hist=hist.concat(t).slice(-6);if(t==='rain'){if(last>=0){const g=i-last;gaps[g]=(gaps[g]||0)+1}last=i}}
 const tot=Object.values(gaps).reduce((a,b)=>a+b,0);return Object.keys(gaps).map(Number).sort((a,b)=>a-b).slice(0,12).map(g=>g+':'+(gaps[g]/tot*100).toFixed(1)+'%').join(' ')}
console.log('舊規則（避開最近 3 次）：',sim('old'));
console.log('新規則（少於 7 種只避開上一次）：',sim('new'));
