// 閒置時為什麼一直重算樣式：列出原因和是哪一段程式。
const L=require('../shots33/lib');const fs=require('fs');const E=process.env;
(async()=>{const b=await L.chromium.launch();const S=L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 const p=await L.open(b,{dev:E.DEV||'iphone',save:S,scale:1});
 for(const s of (E.SCR||'chef5').split(',')){await L.clean(p);await L.ev(p,`(()=>{hush();going=false;S.from='park';go('${s}')})()`);await p.waitForTimeout(4000);
  await b.startTracing(p,{path:'/tmp/tr2.json',categories:['devtools.timeline','disabled-by-default-devtools.timeline','disabled-by-default-devtools.timeline.invalidationTracking','disabled-by-default-devtools.timeline.stack']});await p.waitForTimeout(3000);await b.stopTracing();
  const T=JSON.parse(fs.readFileSync('/tmp/tr2.json')).traceEvents;let R={},rc=[],tm={};
  for(const e of T){if(e.ph==='X')tm[e.name]=(tm[e.name]||0)+(e.dur||0)/1000;if(e.name==='UpdateLayoutTree')rc.push([Math.round(e.dur/100)/10,e.args&&e.args.elementCount]);
   if(/StyleRecalcInvalidationTracking|StyleInvalidatorInvalidationTracking/.test(e.name)){const d=e.args.data||{};const st=(d.stackTrace||[]).slice(0,2).map(q=>(q.functionName||'?')+':'+q.lineNumber).join('<');const k=[d.reason,d.extraData,d.nodeName,(d.selectorPart||''),(d.invalidationSet||'').toString().slice(0,60),st].join(' | ');R[k]=(R[k]||0)+1}}
  console.log('\n==',s,'重算',rc.length,JSON.stringify(rc.sort((a,b)=>b[0]-a[0]).slice(0,6)),'元素',await p.evaluate(()=>document.querySelectorAll('*').length));
  Object.entries(R).sort((a,b)=>b[1]-a[1]).slice(0,+(E.TOP||12)).forEach(([k,n])=>console.log(String(n).padStart(6),k.slice(0,260)));
  console.log(Object.entries(tm).filter(x=>!/^RunTask|ThreadControl|Task$/.test(x[0])).sort((a,b)=>b[1]-a[1]).slice(0,9).map(([k,v])=>k+' '+Math.round(v)).join(' ・ '))}
 await b.close()})()
