// 效能量測：開機、換頁、閒置（主執行緒時間）。2026-12-25 星光工作室 Starlight Studio
// 用法：APPURL=… OUT=x.json THR=4 node perf.js
const L=require('../shots33/lib');const fs=require('fs');const E=process.env;const THR=+(E.THR||4);
const SCR=(E.SCR||'title,world,park,home29,room2,play33,maze33,tower33,chef5,story19,dress,book,room3x').split(',');
(async()=>{const b=await L.chromium.launch({args:['--js-flags=--expose-gc']});const R={boot:{},scr:{}};
 const S=L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 const dev=E.DEV||'iphone';
 const T0=Date.now();const p=await L.open(b,{dev,save:S,scale:1});
 // 開機：另開一頁重新量，先放好存檔再加節流
 const c=await p.context().newCDPSession(p);await c.send('Performance.enable');
 const M=async()=>{const m=(await c.send('Performance.getMetrics')).metrics;const o={};m.forEach(x=>o[x.name]=x.value);return o};
 const D=(a,z,k)=>Math.round((z[k]-a[k])*1000);
 await c.send('Emulation.setCPUThrottlingRate',{rate:THR});
 for(let i=0;i<+(E.BOOTS||2);i++){const t=Date.now();await p.goto('about:blank').catch(()=>{});await p.goto(E.APPURL||'http://127.0.0.1:8982/index.html');await p.waitForFunction(()=>typeof window.__ev==='function'&&document.querySelector('#screen')&&document.querySelector('#screen').children.length>0,null,{timeout:120000});const t1=Date.now()-t;await p.waitForTimeout(6000);const m=await M();R.boot['r'+i]={ready:t1,script:Math.round(m.ScriptDuration*1000),task:Math.round(m.TaskDuration*1000),style:Math.round(m.RecalcStyleDuration*1000),layout:Math.round(m.LayoutDuration*1000),heapMB:+(m.JSHeapUsedSize/1e6).toFixed(1),nodes:m.Nodes}}
 console.log(JSON.stringify(R.boot));
 const go=async s=>{if(s==='story19')return L.ev(p,"(()=>{setCh(70);S.screen='story19';show('story19',{mode:'full',c:70})})()");if(/^lv(\d+)_(\d+)$/.test(s)){const m=s.match(/^lv(\d+)_(\d+)$/);return L.ev(p,`(()=>{hush();going=false;setCh(${m[1]-1});S.lv=${m[2]};go('play')})()`)}return L.ev(p,`(()=>{hush();going=false;S.from='park';go('${s}')})()`)};
 for(const s of SCR){try{await L.clean(p);await L.ev(p,"(()=>{hush();going=false;go('title')})()");await p.waitForTimeout(1800);const a=await M();const t=Date.now();await go(s);await p.waitForTimeout(3500);const z=await M();await p.waitForTimeout(400);const i0=await M();const ti=Date.now();await p.waitForTimeout(4000);const i1=await M();const sec=(Date.now()-ti)/1000;
  R.scr[s]={at:await L.ev(p,'S.screen'),open:D(a,z,'TaskDuration'),script:D(a,z,'ScriptDuration'),style:D(a,z,'RecalcStyleDuration'),layout:D(a,z,'LayoutDuration'),idle:Math.round(D(i0,i1,'TaskDuration')/sec),idScript:Math.round(D(i0,i1,'ScriptDuration')/sec),idStyle:Math.round(D(i0,i1,'RecalcStyleDuration')/sec),idLayout:Math.round(D(i0,i1,'LayoutDuration')/sec),nodes:i1.Nodes,heap:+(i1.JSHeapUsedSize/1e6).toFixed(0)};
  console.log(s.padEnd(9),JSON.stringify(R.scr[s]))}catch(e){console.log(s,'ERR',e.message.slice(0,120))}}
 if(E.OUT)fs.writeFileSync(E.OUT,JSON.stringify(R));console.log('errs',p.errs);await b.close()})()
