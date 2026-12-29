const L=require('/home/claude/w/s7/qa/v33/shots33/lib');(async()=>{const b=await L.chromium.launch();const O='/home/claude/w/s7/qa/v34/main/';
const stub=`window.CAST36=window.CAST36||{stub:1,svg:(id,o)=>String((id==='leo'?prince():princess({dress:'basic',hs:id==='mia'?'short':'long',hair:'black'}))).replace('<svg','<svg data-cast="'+id+'"')};`;
for(const hero of ['princess','prince']){const p=await L.open(b,{dev:'ipad',hero,owned:['full'],save:L.save55(hero,{look:{dress:hero==='prince'?'b_basic':'basic',pet:'unicorn'},progs:Array(75).fill(10),ch:74,chDone:75}),scale:.6});await L.clean(p);
 await L.ev(p,stub);await p.waitForTimeout(1500);
 const plan=await L.ev(p,`(()=>{const o={};[1,2,3,4,9,24,26,27,28,35,54,59,74].forEach(c=>{try{const PL=window.__st19plan?__st19plan(c):null;o[c+1]=PL?PL.segs.map(s=>s.at+':'+s.pages.map(p=>(p.t||'').slice(0,12)).join('/')).join(' | '):'沒有函式'}catch(e){o[c+1]='x '+e}});return JSON.stringify(o)})()`);console.log(hero,plan.slice(0,300));
 console.log(await L.ev(p,`JSON.stringify([typeof ST26,!!ST26.__c36,typeof L36,window.L36N,Object.keys(window).filter(k=>/19/.test(k)).slice(0,20)])`));
 await L.ev(p,`homeHub()`);await p.waitForTimeout(400);await p.click('.hrow[data-k="rate36"]');await p.waitForTimeout(300);await p.screenshot({path:O+'r_'+hero+'.png'});
 await L.ev(p,`document.querySelectorAll('.overlay').forEach(x=>x.remove());parentPanel()`);await p.waitForTimeout(500);console.log('白天晚上',await p.evaluate(()=>{const d=document.querySelector('#tod36');return d?d.textContent.slice(0,40)+'｜'+(d.closest('[data-s8]')||{dataset:{}}).dataset.s8:'沒有'}));
 await L.ev(p,`document.querySelectorAll('.overlay').forEach(x=>x.remove());hush();going=false;S.from='title';V2.cast36=null;go('park')`);await p.waitForTimeout(1500);for(let i=0;i<6;i++){await p.evaluate(()=>{document.querySelectorAll('.coach').forEach(x=>x.remove());document.querySelectorAll('.overlay').forEach(x=>{if(!x.querySelector('.m36c'))x.remove()})});await p.waitForTimeout(700)}
 console.log('介紹',await p.evaluate(()=>(document.querySelector('.m36c')||{}).textContent));await p.screenshot({path:O+'m_'+hero+'.png'});
 console.log('錯誤',p.errs.slice(0,4).join('|')||'沒有');await p.close()}
await b.close()})()
