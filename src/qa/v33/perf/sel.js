// 找出最花時間的 CSS 選擇器、樣式重算原因、插入樣式的時機。
const L=require('../shots33/lib');const fs=require('fs');const E=process.env;
(async()=>{const b=await L.chromium.launch();const S=L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 const p=await L.open(b,{dev:E.DEV||'iphone',save:S,scale:1});
 console.log('樣式表',await p.evaluate(()=>{let n=0,r=0,has=0,k=0,st=0;const walk=l=>{for(const x of l){if(x.cssRules&&x.selectorText===undefined&&x.type!==7)walk(x.cssRules);else if(x.type===7)k++;else{r++;if(/:has\(/.test(x.selectorText||''))has++}}};for(const s of document.styleSheets){n++;try{walk(s.cssRules)}catch(e){}}return {sheets:n,rules:r,has,keyframes:k,styleEls:document.querySelectorAll('style').length,styleInBody:document.body.querySelectorAll('style').length}}));
 const go={world:"go('world')",chef5:"go('chef5')",park:"go('park')",tower33:"go('tower33')",maze33:"go('maze33')",title:"go('title')"};
 for(const s of (E.SCR||'world,chef5').split(',')){await L.clean(p);await L.ev(p,"(()=>{hush();going=false;go('title')})()");await p.waitForTimeout(1500);
  await b.startTracing(p,{path:'/tmp/tr.json',categories:['devtools.timeline','disabled-by-default-devtools.timeline','disabled-by-default-blink.debug','disabled-by-default-devtools.timeline.invalidationTracking','blink']});
  await p.evaluate(()=>{window.__ins=[];if(!window.__mo){window.__mo=new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeName==='STYLE')__ins.push((n.id||'?')+' in '+m.target.nodeName+'.'+(m.target.className&&m.target.className.baseVal===undefined?m.target.className:'')+' '+n.textContent.length);else if(n.querySelectorAll)n.querySelectorAll('style').forEach(q=>__ins.push('(內) '+(q.id||q.textContent.slice(0,40).replace(/\s+/g,' '))+' '+q.textContent.length))})));__mo.observe(document,{childList:true,subtree:true})}});
  await L.ev(p,`(()=>{hush();going=false;S.from='park';${go[s]||`go('${s}')`}})()`);await p.waitForTimeout(3500);const ins=await p.evaluate(()=>__ins);await b.stopTracing();
  const T=JSON.parse(fs.readFileSync('/tmp/tr.json')).traceEvents;let sel={},rc=0,nrc=0,big=[];
  for(const e of T){if(e.name==='UpdateLayoutTree'||e.name==='RecalculateStyles'){rc+=(e.dur||0);nrc++;big.push([Math.round(e.dur/1000),e.args&&e.args.elementCount])}
   if(e.name==='SelectorStats'){for(const q of (e.args.selector_stats||{}).selector_timings||[]){const k=q.selector;const o=sel[k]=sel[k]||{t:0,a:0,m:0};o.t+=q['elapsed (us)'];o.a+=q.match_attempts;o.m+=q.match_count}}}
  console.log('\n==',s,'重算',nrc,'次',Math.round(rc/1000)+'ms','最大',JSON.stringify(big.sort((a,b)=>b[0]-a[0]).slice(0,8)));
  console.log('插入樣式',ins.length,JSON.stringify(ins.slice(0,14)));
  const A=Object.entries(sel).sort((a,b)=>b[1].t-a[1].t);console.log('選擇器總時間',Math.round(A.reduce((s,x)=>s+x[1].t,0)/1000)+'ms',A.length);A.slice(0,+(E.TOP||22)).forEach(([k,o])=>console.log(String(Math.round(o.t/100)/10).padStart(7)+'ms',String(o.a).padStart(7),String(o.m).padStart(6),k.slice(0,150)))}
 await b.close()})()
