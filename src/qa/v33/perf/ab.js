// 改前改後對照：同一台、同樣節流，重覆 N 次取中位數
const L=require('../shots33/lib');const E=process.env;const N=+(E.N||3),THR=+(E.THR||4);
const SCR=(E.SCR||'title,world,park,home29,play33,maze33,tower33,chef5,story19').split(',');const med=a=>a.sort((x,y)=>x-y)[a.length>>1];
(async()=>{const b=await L.chromium.launch();const R={};
 for(const [tag,url] of [['改前','http://127.0.0.1:8980/index.html'],['改後','http://127.0.0.1:8982/index.html']]){const O=R[tag]={};const add=(k,v)=>(O[k]=O[k]||[]).push(v);
  const p=await L.open(b,{dev:E.DEV||'iphone',scale:1,save:L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75,lite:E.LITE==='1',liteUser:true})});
  const c=await p.context().newCDPSession(p);await c.send('Performance.enable');await c.send('Emulation.setCPUThrottlingRate',{rate:THR});
  const M=async()=>{const o={};(await c.send('Performance.getMetrics')).metrics.forEach(x=>o[x.name]=x.value);return o};
  // 測網址：lib 的 open 固定用 APPURL；這裡直接換
  for(let i=0;i<N;i++){await p.goto('about:blank');const t=Date.now();await p.goto(url);await p.waitForFunction(()=>typeof window.__ev==='function'&&document.querySelector('#screen *'),null,{timeout:120000});add('開機 看到首頁',Date.now()-t);await p.waitForTimeout(6000);const m=await M();add('開機 主執行緒',Math.round(m.TaskDuration*1000))}
  if(p.errs.length)console.log(tag,'errs',p.errs.slice(0,3));
  for(let i=0;i<N;i++)for(const s of SCR){await L.clean(p);await L.ev(p,"(()=>{hush();going=false;go('title')})()");await p.waitForTimeout(1800);const a=await M();
   await L.ev(p,s==='story19'?"(()=>{setCh(70);S.screen='story19';show('story19',{mode:'full',c:70})})()":`(()=>{hush();going=false;S.from='park';go('${s}')})()`);await p.waitForTimeout(3500);const z=await M();add(s+' 打開',Math.round((z.TaskDuration-a.TaskDuration)*1000));await p.waitForTimeout(300);const x=await M();await p.waitForTimeout(3000);const y=await M();add(s+' 閒置/秒',Math.round((y.TaskDuration-x.TaskDuration)*1000/3))}
  await p.ctx.close()}
 for(const k of Object.keys(R['改前'])){const a=med(R['改前'][k]),z=med(R['改後'][k]||[0]);console.log(k.padEnd(16),String(a).padStart(6),'→',String(z).padStart(6),(Math.round((z/a-1)*100)+'%').padStart(6))}
 await b.close()})()
