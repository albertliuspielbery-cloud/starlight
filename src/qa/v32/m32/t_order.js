// 存檔用編號的東西（塗色頁、題庫、故事書、圖鑑、自由練習）：3.1（7.1.0）的順序不能變，只能接在後面。order31.json＝7.1.0 的清單
const L=require('../../s7/lib.js');const A=require('./order31.json');
const Q="(()=>({pics:PICS.map((p,i)=>i+'|'+p.n+'|'+(p.col25||p.alb31p||p.alb32p||p.dino31||p.g22||p.petKind||p.ch||'')),quiz:QUIZ.map(q=>q[0]+'|'+String(q[1]).slice(0,30)),dex:DEX.map(x=>x[0]),ptopics:PTOPICS.map(x=>x[0]),items:ITEMS.map(x=>x.id),last:PICS.slice(-7).map(p=>p.n)}))()";
(async()=>{const b=await L.chromium.launch();let bad=0;
 for(let k=0;k<2;k++){const errs=[];const {page:p}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1180,height:820},save:Object.assign(L.save40('princess',{chDone:63+k*7,ch:62+k*7,progs:Array(70).fill(10),name:'小美'}),{liteUser:true})});
  await p.waitForTimeout(3000);const z=await p.evaluate(q=>__ev(q),Q);
  // 恐龍頁三張的名字從英文改成中文，用 id 比
  for(const n of ['pics','quiz','dex','ptopics']){const f=x=>{if(n!=='pics')return x;const [i,nm,id]=x.split('|');return i+'|'+(/^dino31_/.test(id)?id:nm)};const d=A[n].filter((x,i)=>f(x)!==f(z[n][i]||''));if(d.length)bad++;console.log(k,n,A[n].length,'→',z[n].length,'不同',d.length,d.slice(0,3))}
  const miss=A.items.filter(x=>!z.items.includes(x));console.log('東西不見',miss);console.log('最後七張',z.last.join('、'),'errs',errs.filter(e=>!/promo|403|net::/.test(e)));await p.close()}
 console.log(bad?'FAIL':'OK');await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e);process.exit(1)});
