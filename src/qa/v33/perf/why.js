// 打開畫面時，每一次大的樣式重算：多少元素、多久、是哪一段程式逼出來的、誰讓它失效
const L=require('../shots33/lib');const fs=require('fs');const E=process.env;
(async()=>{const b=await L.chromium.launch();const S=L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 const p=await L.open(b,{dev:E.DEV||'iphone',save:S,scale:1});const src=fs.readFileSync('/home/claude/w/s7/out/app/app/www/index.html','utf8');
 for(const s of (E.SCR||'chef5,world').split(',')){await L.clean(p);await L.ev(p,"(()=>{hush();going=false;go('title')})()");await p.waitForTimeout(1500);
  await b.startTracing(p,{path:'/tmp/tr4.json',categories:['devtools.timeline','disabled-by-default-devtools.timeline','disabled-by-default-devtools.timeline.invalidationTracking','disabled-by-default-devtools.timeline.stack']});
  await L.ev(p,`(()=>{hush();going=false;S.from='park';go('${s}')})()`);await p.waitForTimeout(2500);await b.stopTracing();
  const T=JSON.parse(fs.readFileSync('/tmp/tr4.json')).traceEvents.sort((a,b)=>a.ts-b.ts);const fr=q=>(q.functionName||'?')+':'+q.lineNumber+':'+q.columnNumber;let inv=[],tot=0,n=0;const t0=T.find(e=>e.name==='UpdateLayoutTree').ts;console.log('\n==',s);
  for(const e of T){if(/StyleRecalcInvalidationTracking|StyleInvalidatorInvalidationTracking/.test(e.name)){const d=e.args.data||{};if(d.reason!=='Animation')inv.push([d.reason,d.extraData||'',d.nodeName,(d.stackTrace||[]).slice(0,1).map(fr)].join('|'))}
   if(e.name==='UpdateLayoutTree'){tot+=e.dur;n++;const el=e.args.elementCount;if(e.dur>=9000){const bd=(e.args.beginData||{});const st=(bd.stackTrace||[]).slice(0,4).map(fr).join(' < ');const C={};inv.forEach(x=>C[x]=(C[x]||0)+1);console.log('+'+Math.round((e.ts-t0)/1000)+'ms',Math.round(e.dur/1000)+'ms',el+'個','逼出來的:',st);Object.entries(C).sort((a,b)=>b[1]-a[1]).slice(0,+(E.TOP||4)).forEach(([k,v])=>console.log('      ',v,k.slice(0,230)))}inv=[]}}
  console.log('合計',n,'次',Math.round(tot/1000)+'ms')}
 await b.close()})()
