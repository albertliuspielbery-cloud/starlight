// 開機剖析：主執行緒花在哪裡。
const L=require('../shots33/lib');const fs=require('fs');const E=process.env;
(async()=>{const b=await L.chromium.launch();const S=L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 const p=await L.open(b,{dev:'iphone',save:S,scale:1});
 await b.startTracing(p,{path:'/tmp/tr3.json',categories:['devtools.timeline','disabled-by-default-devtools.timeline','disabled-by-default-v8.cpu_profiler','v8','blink.user_timing']});
 const t=Date.now();await p.goto('about:blank');await p.goto(E.APPURL||'http://127.0.0.1:8982/index.html');await p.waitForFunction(()=>typeof window.__ev==='function'&&document.querySelector('#screen')&&document.querySelector('#screen').children.length>0);console.log('可用',Date.now()-t);await p.waitForTimeout(5000);await b.stopTracing();
 const T=JSON.parse(fs.readFileSync('/tmp/tr3.json')).traceEvents;const tm={},n={};const main={};for(const e of T)if(e.ph==='X'&&e.name==='EvaluateScript')main[e.pid+':'+e.tid]=(main[e.pid+':'+e.tid]||0)+e.dur;const mt=Object.entries(main).sort((a,b)=>b[1]-a[1])[0][0];
 for(const e of T)if(e.ph==='X'&&e.pid+':'+e.tid===mt){tm[e.name]=(tm[e.name]||0)+e.dur/1000;n[e.name]=(n[e.name]||0)+1}
 console.log(Object.entries(tm).sort((a,b)=>b[1]-a[1]).slice(0,22).map(([k,v])=>k+' '+Math.round(v)+'ms×'+n[k]).join('\n'));
 const rc=T.filter(e=>e.name==='UpdateLayoutTree'&&e.pid+':'+e.tid===mt).map(e=>[Math.round(e.ts/1000),Math.round(e.dur/1000),e.args.elementCount||(e.args.beginData&&0)]);const t0=T.filter(e=>e.name==='navigationStart').pop();console.log('重算大的',JSON.stringify(rc.filter(x=>x[1]>=8).map(x=>x.slice(1))));
 await b.close()})()
