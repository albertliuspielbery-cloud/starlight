// 圖鑑停著時是誰在用 CPU：同一頁切換幾種狀態量，再抓 profile
const L=require(process.argv[2]||'/home/claude/w/s7_b31/qa/s7/lib.js');(async()=>{const b=await L.chromium.launch();const errs=[];const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1180,height:820},save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),wallet:300,liteUser:true,lite:false}),v2:{gateTour:1}});
 if(!await page.evaluate(()=>typeof window.__ev==='function')){console.log('FAIL 沒載入');process.exit(1)}
 const c=await ctx.newCDPSession(page);await c.send('Performance.enable');await c.send('Profiler.enable');await c.send('Emulation.setCPUThrottlingRate',{rate:4});const m=async()=>{const r=(await c.send('Performance.getMetrics')).metrics;const g=k=>r.find(x=>x.name===k).value;return ['Timestamp','TaskDuration','ScriptDuration','RecalcStyleDuration','LayoutDuration','RecalcStyleCount'].map(g)};
 const run=async(n,t=9000)=>{const a=await m();await page.waitForTimeout(t);const z=await m();const d=z[0]-a[0];console.log(n.padEnd(26),'主執行緒',((z[1]-a[1])/d).toFixed(3),'程式',((z[2]-a[2])/d).toFixed(3),'樣式',((z[3]-a[3])/d).toFixed(3),'版面',((z[4]-a[4])/d).toFixed(3),'樣式次數/秒',((z[5]-a[5])/d).toFixed(0),'動畫',await page.evaluate(()=>document.getAnimations().filter(x=>x.playState==='running').length),'lite',await page.evaluate(()=>document.body.classList.contains('lite')))};
 await page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());__ev("show('dex')")});await page.waitForTimeout(5000);await run('1 照現在的版本');
 await c.send('Profiler.start');await page.waitForTimeout(3000);const {profile}=await c.send('Profiler.stop');const self={};const dt=profile.timeDeltas;const id={};profile.nodes.forEach(n=>id[n.id]=n);profile.samples.forEach((s,i)=>{const n=id[s].callFrame;const k=n.functionName+' '+(n.url.split('/').pop()||'')+':'+n.lineNumber;self[k]=(self[k]||0)+dt[i]});console.log('  前幾名(ms/3s):',Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,7).map(([k,v])=>k+' '+(v/1000).toFixed(0)).join(' | '));
 const st=async(css,n)=>{await page.evaluate(css=>{let s=document.getElementById('tst');if(!s){s=document.createElement('style');s.id='tst';document.head.appendChild(s)}s.textContent=css},css);await page.waitForTimeout(600);await run(n)};
 await st('#dbody .blink{animation:none!important}','只點頭、不眨眼');
 await st('.dcard.dc33.dcgo .dpic .db33{animation:none!important}','只眨眼、不點頭');
 await st('#dbody *{animation:none!important}','卡片全關');
 await st('','再量一次現在的版本');
 await b.close()})().catch(e=>console.log('FAIL',e.message.slice(0,300)));
