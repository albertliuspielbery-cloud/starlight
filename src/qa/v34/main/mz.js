const L=require('/home/claude/w/s7/qa/v33/shots33/lib');(async()=>{const b=await L.chromium.launch();const O='/home/claude/w/s7/qa/v34/main/';
for(const [dev,hero,ph] of [['ipad','princess','day'],['iphone','prince','night']]){const p=await L.open(b,{dev,hero,owned:['full'],save:L.save55(hero,{look:{dress:hero==='prince'?'b_basic':'basic',pet:'unicorn'},progs:Array(75).fill(10),ch:74,chDone:75}),scale:.6});await L.clean(p);
 await L.ev(p,`window.__TOD36='${ph}';hush();going=false;S.from='park';go('maze33')`);await p.waitForTimeout(2200);await p.screenshot({path:O+`mz_${dev}_menu.png`});
 console.log(dev,await p.evaluate(()=>[...document.querySelectorAll('#screen button')].map(b=>(b.innerText||b.getAttribute('aria-label')||'').replace(/\s+/g,' ').slice(0,14)).join('｜')));
 const ok=await p.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(b=>/大冒險/.test(b.innerText+(b.getAttribute('aria-label')||'')));if(b)b.click();return !!b});console.log('大冒險卡片',ok);await p.waitForTimeout(2500);await p.screenshot({path:O+`mz_${dev}_map.png`});
 await p.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(b=>/^第? ?1( 關)?$|第 1 關/.test((b.innerText||'').trim())||/第 ?1 ?關/.test(b.getAttribute('aria-label')||''));b&&b.click()});await p.waitForTimeout(3000);await p.screenshot({path:O+`mz_${dev}_1.png`});
 console.log('錯誤',p.errs.slice(0,4).join('|')||'沒有');await p.close()}
await b.close()})()
