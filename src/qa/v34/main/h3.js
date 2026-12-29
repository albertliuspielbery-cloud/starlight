const L=require('/home/claude/w/s7/qa/v33/shots33/lib');(async()=>{const b=await L.chromium.launch();const O='/home/claude/w/s7/qa/v34/main/';
for(const [n,vp] of [['pad',{width:1180,height:820}],['ph',{width:844,height:390}],['pv',{width:820,height:1180}],['se',{width:375,height:667}]]){const p=await L.open(b,{dev:'ipad',hero:'princess',owned:['full'],save:L.save55('princess',{look:{dress:'basic',pet:'unicorn'},progs:Array(75).fill(10),ch:74,chDone:75}),scale:1});await p.setViewportSize(vp);await L.clean(p);
 await L.ev(p,`window.__TOD36='night';hush();going=false;S.from='park';H29.last=null;H29.x=2150;go('home29')`);await p.waitForTimeout(1500);
 console.log(n,await p.evaluate(()=>{const r=e=>{if(!e)return '無';const q=e.getBoundingClientRect();return [q.left,q.top,q.width,q.height].map(Math.round).join(',')};const v=document.querySelector('#screen .h29vp');const out=[...document.querySelectorAll('#screen .h29hit')].map(e=>e.dataset.k+' '+r(e));v&&v.scrollTo&&v.scrollTo(99999,0);return out.join(' | ')+' 里歐 '+r(document.querySelector('.c36h'))}));
 await p.evaluate(()=>{});await p.waitForTimeout(1500);
 console.log('   ',await p.evaluate(()=>{const r=e=>{if(!e)return '無';const q=e.getBoundingClientRect();return [q.left,q.top,q.width,q.height].map(Math.round).join(',')};return ['pethouse','farm','petplay'].map(k=>k+' '+r(document.querySelector('.h29hit[data-k="'+k+'"]'))).join(' | ')+' 里歐 '+r(document.querySelector('.c36h'))}));
 await p.screenshot({path:O+`n_${n}.png`});console.log('錯誤',p.errs.slice(0,3).join('|')||'沒有');await p.close()}
await b.close()})()
