// 今天的小任務、朋友求救挑章的範圍：開機進度還沒確定時、確定以後各看一次（有快取／沒快取）（A31 2026-12-16）
const R=require('./r2lib.js');const out=(...a)=>console.log(...a);
const HOOK=`(()=>{window.__qs0=null;const iv=setInterval(()=>{try{if(typeof window.__ev!=='function')return;
 const r=window.__ev('(()=>{if(typeof S==="undefined"||typeof V2==="undefined"||typeof questToday!=="function"||!window.__progUnsettled||!__progUnsettled())return null;const q=questToday(),s=sosToday();return JSON.stringify({chDone:S.chDone,q:q&&{ch:q.ch,tmp:q.tmp},s:s&&{ch:s.ch,tmp:s.tmp}})})()');
 if(r){window.__qs0=r;clearInterval(iv)}}catch(e){}},40);setTimeout(()=>clearInterval(iv),15000)})()`;
(async()=>{const b=await R.L.chromium.launch();let bad=0;const ok=(c,m)=>{if(!c){bad++;out('  ✗',m)}else out('  ✓',m)};
const d=new Date(Date.now()+8*3600e3);const td=d.getUTCFullYear()+'-'+(d.getUTCMonth()+1)+'-'+d.getUTCDate();
for(const [nm,raw] of [['有快取',null],['沒快取',{pp4iap:''}]]){out('==',nm);
 const g=await R.open(b,{save:R.L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)}),v2:{g25:{visit:{ch:65,round:2,r2:0,day:td,cur:null}}},raw,pre:[HOOK]});
 for(let i=0;i<30;i++){const s=await g.ev(`(S.chDone|0)+'|'+(window.__progUnsettled?__progUnsettled():'-')`);if(s==='65|false')break;await g.W(300)}await g.W(1500);
 const b0=await g.page.evaluate(()=>window.__qs0);out('   開機進度還沒確定時：',b0||'（沒有抓到還沒確定的時間點）');
 if(b0){const o=JSON.parse(b0);ok(!o.q||(o.q.tmp===1&&o.q.ch<o.chDone),`還沒確定時挑的小任務在打開的章裡、有記號（第 ${o.q&&o.q.ch+1} 章，當時 chDone=${o.chDone}）`);
  ok(!o.s||o.s.ch<o.chDone,`還沒確定時挑的朋友求救在打開的章裡（第 ${o.s&&o.s.ch+1} 章）`)}
 const a=JSON.parse(await g.ev(`JSON.stringify({q:V2.quest||null,s:V2.sos||null,chDone:S.chDone})`));
 ok(!(a.q&&a.q.tmp)&&!(a.s&&a.s.tmp),`確定以後：沒有留下還沒確定時挑的（quest=${JSON.stringify(a.q)} sos=${JSON.stringify(a.s)}）`);
 // 確定以後重挑 40 次：範圍要涵蓋第 21 章以後、全部在打開的章裡
 const L=JSON.parse(await g.ev(`(()=>{const qa=[],sa=[];for(let i=0;i<40;i++){delete V2.quest;delete V2.sos;const q=questToday();const s=sosToday();if(q)qa.push(q.ch);if(s)sa.push(s.ch)}return JSON.stringify({qa,sa})})()`));
 const mx=x=>x.length?Math.max(...x):-1,mn=x=>x.length?Math.min(...x):-1;
 ok(L.qa.length===40&&mx(L.qa)>=20&&mx(L.qa)<65,`確定以後小任務：第 ${mn(L.qa)+1}～${mx(L.qa)+1} 章（40 次）`);
 ok(L.sa.length===40&&mx(L.sa)>=20&&mx(L.sa)<65,`確定以後朋友求救：第 ${mn(L.sa)+1}～${mx(L.sa)+1} 章（40 次）`);
 out('   ERRS',R.clean(g.errs).slice(0,4));await g.ctx.close()}
out(bad?`有 ${bad} 項沒過`:'全部通過');await b.close()})();
