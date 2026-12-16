// 審查 R2 修正：開機時進度還沒確定 → 小客人排隊不能用暫時的進度；重開 App 回到上次的章節；小任務從全部打開的章挑（A31 2026-12-15）
// 有購買快取（pp4iap）和沒有快取（重裝、換 iPad 還原、家人共享第一次開）兩種都測
const R=require('./r2lib.js');const out=(...a)=>console.log(...a);
const NOC={pp4iap:''};
(async()=>{const b=await R.L.chromium.launch();let bad=0;const ok=(c,m)=>{if(!c){bad++;out('  ✗',m)}else out('  ✓',m)};
const full=n=>Array(n).fill(10).concat(Array(65-n).fill(0));
const waitSettle=async g=>{for(let i=0;i<30;i++){const s=await g.ev(`(S.chDone|0)+'|'+(window.__progUnsettled?__progUnsettled():'-')`);if(s.startsWith('65|false')||(i>8&&s.endsWith('|false')))break;await g.W(400)}await g.W(1200)};
const V=g=>g.ev(`JSON.stringify(V2.g25&&V2.g25.visit||{})`).then(JSON.parse);
// ---- A. 小客人排隊 ----
for(const [nm,raw] of [['有快取',null],['沒快取',NOC]]){
 out('== A',nm);
 // A1 第二輪（第一輪 65 章都來過）
 let g=await R.open(b,{save:R.L.save40('princess',{chDone:65,ch:64,progs:full(65)}),v2:{g25:{visit:{ch:65,round:2,r2:0,day:'',cur:null}}},raw});await waitSettle(g);
 await g.ev(`hush();go('title')`);await g.W(1500);let v=await V(g);
 ok(v.m31===65&&Array.isArray(v.q31)&&v.q31.length===65&&v.q31.every(x=>x[1]===2),`第二輪：排 65 位（m31=${v.m31}，${(v.q31||[]).length} 位，今天 ${JSON.stringify(v.t31)}）`);await g.ctx.close();
 // A2 第一輪走到第 60 章
 g=await R.open(b,{save:R.L.save40('princess',{chDone:65,ch:64,progs:full(65)}),v2:{g25:{visit:{ch:60,round:1,day:'',cur:null}}},raw});await waitSettle(g);
 await g.ev(`hush();go('title')`);await g.W(1500);v=await V(g);
 ok(v.m31===65&&JSON.stringify(v.t31)==='[61,1]'&&v.q31.slice(0,5).map(x=>x[0]).join()==='61,62,63,64,65',`第一輪到第 60 章：今天第 61 章（今天 ${JSON.stringify(v.t31)}，前面 ${JSON.stringify((v.q31||[]).slice(0,5))}）`);await g.ctx.close();
 // A3 已經有完整的隊伍、換日：不能刪掉第 16～65 章
 const q=[];for(let c=3;c<=65;c++)q.push([c,2]);
 g=await R.open(b,{save:R.L.save40('princess',{chDone:65,ch:64,progs:full(65)}),v2:{g25:{visit:{ch:65,round:2,r2:0,day:'',cur:null,q31:q,r31:2,m31:65,c31:[],d31:'2000-01-01',t31:[3,2]}}},raw});await waitSettle(g);
 await g.ev(`hush();go('title')`);await g.W(1500);v=await V(g);
 ok(v.q31.length>=62&&v.q31.some(x=>x[0]===65)&&v.d31!=='2000-01-01',`換日不刪：${v.q31.length} 位、最大第 ${Math.max(...v.q31.map(x=>x[0]))} 章、今天 ${JSON.stringify(v.t31)}`);await g.ctx.close();
 // A4 以前被排壞的隊伍（m31=15，只有 1～15）：補回 16～65
 const q2=[];for(let c=5;c<=15;c++)q2.push([c,2]);
 g=await R.open(b,{save:R.L.save40('princess',{chDone:65,ch:64,progs:full(65)}),v2:{g25:{visit:{ch:65,round:2,r2:0,day:'',cur:null,q31:q2,r31:2,m31:15,c31:[],d31:'2000-01-01',t31:[4,2]}}},raw});await waitSettle(g);
 await g.ev(`hush();go('title')`);await g.W(1500);v=await V(g);
 ok(v.m31===65&&v.q31.some(x=>x[0]===65)&&v.q31[0][0]===5,`排壞的補回：m31=${v.m31}、${v.q31.length} 位、第一位 ${JSON.stringify(v.q31[0])}`);await g.ctx.close();
}
// ---- B. 重開 App 回到上次的章節；小任務 ----
for(const [nm,raw] of [['有快取',null],['沒快取',NOC]]){out('== B',nm);
 for(const ci of [45,60]){const progs=Array(ci).fill(10).concat([3],Array(64-ci).fill(0));
  const g=await R.open(b,{save:R.L.save40('princess',{chDone:ci,ch:ci,progs}),raw});await waitSettle(g);
  const r=JSON.parse(await g.ev(`JSON.stringify({ch:S.ch,chDone:S.chDone,re:window.__reopenCh||null,q:V2.quest||null,err:window.__n31z1err||''})`));
  ok(r.ch===ci,`存檔第 ${ci+1} 章 → 重開後 S.ch=${r.ch}（${JSON.stringify(r.re)}）`);
  await g.ev(`hush();go('title')`);await g.W(1200);
  const q=JSON.parse(await g.ev(`JSON.stringify((typeof questToday==='function'&&questToday())||null)`));ok(!q||!q.tmp,`小任務 ${JSON.stringify(q)}`);
  await g.ev(`hush();go('world')`);await g.W(1500);const t=await g.txt(80);out('   大地圖：',t.slice(0,60));
  if(ci===45)await g.shot('reopen_ch46_'+(raw?'nocache':'cache'));
  await g.ctx.close()}}
out(bad?`有 ${bad} 項沒過`:'全部通過');await b.close()})();
