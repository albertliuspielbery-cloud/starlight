// 只看：2.8 的白天、黃昏首頁（家長 2.9 說不習慣的那版）和按鈕用的字型；順便量首頁畫出來要多久
const L=require('/home/claude/w/s7/qa/v33/shots33/lib');(async()=>{const b=await L.chromium.launch();const O='/home/claude/w/s7/qa/v34/main/hm_';
const p=await L.open(b,{dev:'ipad',hero:'princess',owned:['full'],save:L.save55('princess',{look:{dress:'basic',pet:'unicorn'},progs:Array(75).fill(10),ch:74,chDone:75}),scale:.7});await p.setViewportSize({width:1180,height:820});await L.clean(p);
for(const [n,h] of [['old_day',12],['old_dusk',17]]){await L.ev(p,`(()=>{window.__H28H=${h};hush();going=false;go('title')})()`);await p.waitForTimeout(2600);await p.screenshot({path:O+n+'.png'})}
await L.ev(p,`(()=>{delete window.__H28H;going=false;go('title')})()`);await p.waitForTimeout(2500);
console.log(await p.evaluate(()=>['.logo h1','.logo .rib','#go','.tile .tlab','.sub','#nameit'].map(s=>{const e=document.querySelector('#screen '+s);if(!e)return s+' 無';const c=getComputedStyle(e);return s+' '+c.fontFamily.slice(0,90)+' '+c.fontWeight+' '+c.fontSize}).join('\n')));
console.log('首頁 SVG 節點',await p.evaluate(()=>document.querySelectorAll('#screen *').length),'背景節點',await p.evaluate(()=>(document.querySelector('#b19bg')||document.querySelector('#sky')||document.body).querySelectorAll('*').length));
await b.close()})()
