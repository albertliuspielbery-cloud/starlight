// 螢火蟲新畫法（兜風傍晚、第 1 章第 3 頁）＋裝扮存檔：關掉分頁、重新開一個新分頁再看
const L=require('/home/claude/w/s7_a31/qa/s7/lib.js');const fs=require('fs');const path=require('path');const out='/home/claude/w/s7_a31/qa/v321/a32/shots';
const MOCK=fs.readFileSync(path.join(__dirname,'../../iapmock.js'),'utf8');
(async()=>{const b=await L.chromium.launch();const errs=[];const save=L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10)});
const {page,ctx}=await L.open(b,{vp:{width:1180,height:820},ver:'app',hero:'princess',owned:['full'],errs,save});const wire=p=>p.on('console',m=>{if(/rd33|n33|st33/.test(m.text()))errs.push(m.text())});wire(page);
const evp=p=>s=>p.evaluate(s=>__ev(s),s);let ev=evp(page);
const garage=async(p,ev)=>{await ev(`S.lite=false;document.body.classList.remove('lite');S.from='park';go('bike8');0`);await p.waitForTimeout(1300);await p.click('.rdmenu');await p.waitForTimeout(900)};
const look=p=>p.evaluate(()=>{const r={};[...document.querySelectorAll('.rdcatb')].forEach(b=>{b.click();r[b.textContent.trim()]=(document.querySelector('.rdopt.sel')||{}).getAttribute&&document.querySelector('.rdopt.sel').getAttribute('aria-label')});return JSON.stringify(r)});
await page.waitForTimeout(1200);
// 1. 用點的裝扮
await garage(page,ev);console.log('一開始　',await look(page));
for(const [c,i] of [['c',4],['b',2],['l',3],['d',2],['w',1]]){await page.click(`.rdcatb[data-k=${c}]`);await page.waitForTimeout(120);await page.click(`.rdopt[data-i="${i}"]`);await page.waitForTimeout(160)}
const a=await look(page);console.log('換好以後',a);await page.waitForTimeout(700);
// 2. 直接關掉分頁，再開一個新的（不放任何存檔進去）
await page.close();const p2=await ctx.newPage();p2.on('pageerror',e=>errs.push('pageerror '+e.message));wire(p2);await p2.addInitScript(MOCK);await p2.goto(L.URL.app);await p2.waitForFunction(()=>typeof window.__ev==='function'&&(window.__game||document.querySelector('.title')||document.querySelector('#screen')),null,{timeout:90000});await p2.waitForTimeout(3500);
ev=evp(p2);console.log('重新開　',await ev(`S.screen+' '+JSON.stringify(V2.ride33)`));await garage(p2,ev);const z=await look(p2);console.log('重開以後',z,a===z?'→ 一樣':'→ 不一樣！');await p2.screenshot({path:'/tmp/a33/reopen.jpg',type:'jpeg',quality:84});
// 3. 兜風傍晚的螢火蟲
let ok=false;for(let n=0;n<14&&!ok;n++){await ev(`RIDE33.ride(document.querySelector('.bk8'),'dusk');0`);ok=await p2.evaluate(()=>/^firefly/.test(document.querySelector('.rd33').__dbg.s.list))}
await p2.waitForTimeout(1200);await p2.screenshot({path:'/tmp/a33/ff_before.jpg',type:'jpeg',quality:88});await p2.evaluate(()=>{const r=document.querySelector('.rd33');const e=[...document.querySelectorAll('.rdit')].find(e=>e.__it.k==='firefly');e.__it.tap(e.__it);r.__dbg.press.add('t')});await p2.waitForTimeout(2600);await p2.screenshot({path:out+'/螢火蟲_兜風傍晚.jpg',type:'jpeg',quality:88});
// 4. 第 1 章第 3 段
await ev(`go('story19',{mode:'full',c:0});0`);await p2.waitForFunction(()=>document.querySelector('.st19 #next'),null,{timeout:20000});for(let k=0;k<20;k++){const t=await ev(`(document.querySelector('.st19text')||{}).textContent||''`);if(await ev(`ST33.NEW[0].indexOf(${JSON.stringify(t)})`)===2)break;await ev(`(()=>{const n=document.querySelector('.st19 #next');n.disabled=false;n.click()})();0`);await p2.waitForTimeout(80)}
await p2.waitForTimeout(1600);await p2.screenshot({path:out+'/螢火蟲_第1章第3頁.jpg',type:'jpeg',quality:88});
console.log('errors',JSON.stringify([...new Set(errs)].filter(e=>!/promo/.test(e)).slice(0,10)));await b.close()})().catch(e=>{console.log('Error',e.message.slice(0,400));process.exit(1)});
