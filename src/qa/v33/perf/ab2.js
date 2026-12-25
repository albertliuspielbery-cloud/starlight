// 沒有節流：各畫面打開和閒置的主執行緒毫秒（總、樣式、排版、程式）＋ 圖層
const L=require('../shots33/lib');const E=process.env;const N=+(E.N||2);
const SCR=(E.SCR||'title,world,park,home29,play33,maze33,tower33,chef5,story19').split(',');const med=a=>a.sort((x,y)=>x-y)[a.length>>1];
(async()=>{const b=await L.chromium.launch();const R={};
 for(const [tag,url] of [['a','http://127.0.0.1:8980/index.html'],['z','http://127.0.0.1:8982/index.html']]){const O=R[tag]={};const add=(k,v)=>(O[k]=O[k]||[]).push(v);
  const p=await L.open(b,{dev:E.DEV||'iphone',scale:+(E.SC||1),save:L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75,lite:E.LITE==='1',liteUser:true})});await p.goto(url);await p.waitForTimeout(6000);
  const c=await p.context().newCDPSession(p);await c.send('Performance.enable');const M=async()=>{const o={};(await c.send('Performance.getMetrics')).metrics.forEach(x=>o[x.name]=x.value);return o};const ms=(a,z,k,d=1)=>Math.round((z[k]-a[k])*1000/d);
  for(let i=0;i<N;i++)for(const s of SCR){await L.clean(p);await L.ev(p,"(()=>{hush();going=false;go('title')})()");await p.waitForTimeout(1500);const a=await M();
   await L.ev(p,s==='story19'?"(()=>{setCh(70);S.screen='story19';show('story19',{mode:'full',c:70})})()":`(()=>{hush();going=false;S.from='park';go('${s}')})()`);await p.waitForTimeout(2500);const z=await M();for(const [n,k] of [['總','TaskDuration'],['樣式','RecalcStyleDuration'],['排版','LayoutDuration'],['程式','ScriptDuration']])add(s+' 打開 '+n,ms(a,z,k));await p.waitForTimeout(500);const x=await M();await p.waitForTimeout(3000);const y=await M();for(const [n,k] of [['總','TaskDuration'],['樣式','RecalcStyleDuration'],['程式','ScriptDuration']])add(s+' 閒置 '+n,ms(x,y,k,3))}
  await p.ctx.close()}
 const K=Object.keys(R.a);for(const s of SCR)for(const w of ['打開','閒置'])console.log((s+' '+w).padEnd(13),K.filter(k=>k.startsWith(s+' '+w)).map(k=>k.split(' ')[2]+' '+med(R.a[k])+'→'+med(R.z[k])).join('  '));
 await b.close()})()
