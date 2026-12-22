// 小客人：3.1 第二輪排到一半的隊伍 → 3.2；每天換日；大寶石能不能重複拿；郵差多來的那位
const X=require('./lib.js');const DAY=864e5;
(async()=>{const b=await X.L.chromium.launch();
 const q31=[];for(let c=20;c<=65;c++)q31.push([c,2]);
 const ls=X.base({pp4:X.save({progs:Array(70).fill(10),ch:69,chDone:70,wallet:500}),pp4v2:X.v2({parkSeen:{},g25:{got:{},fresh:{},box:[{ch:5,day:'2026-12-20',r:{s:[],t:[]}},{ch:9,day:'2026-12-19',r:{s:[],t:[]}},{ch:12,day:'2026-12-18',r:{s:[],t:[]}}],visit:{ch:65,round:2,r2:19,day:'2026-12-21',q31,r31:2,m31:65,c31:[[3,2],[7,2]],d31:'2026-12-21',t31:[20,2],cur:{day:'2026-12-21',ch:20,round:2,step:3}}}})});
 const c=await X.ctx(b,{ls});const g=await X.boot(c,'32');await g.W(3000);const {ev,W,shot}=g;const J=s=>X.ev2(g,s);
 const clr=()=>ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
 const T0=Date.now();const log=[];
 for(let d=0;d<9;d++){await g.page.evaluate(ms=>window.__setOff(ms),d*DAY);await clr();await ev(`S.from='park';go('visit25')`);await W(1900);const v=await J(`{t:__v25.guestToday(),q:V2.g25.visit.q31.slice(0,7),n:V2.g25.visit.q31.length,c:V2.g25.visit.c31,m:V2.g25.visit.m31,day:V2.g25.visit.d31}`);
  const nm=await ev(`(document.querySelector('.v25sig')||{}).textContent||''`);console.log('第',d,'天',v.day,'客人',v.t&&v.t.ch+'(第'+v.t.round+'輪)',nm,'前面',JSON.stringify(v.q),'共',v.n,'下一輪',JSON.stringify(v.c));
  if(d===0)await shot('visit_66');
  // 第 0、1、3、5 天做完；第 2、4 天不做
  if([0,1,2,3,5].includes(d)){const big0=await J('BIG31.n()');await ev(`__v25.setStep(1);go('visit25')`);await W(900);await ev(`(()=>{const s=document.querySelector('.v25tools button[data-t]:last-child');if(s)s.click()})()`);
   const bx=await g.page.evaluate(()=>{const r=document.querySelector('svg.v25draw').getBoundingClientRect();return [r.left+r.width*.4,r.top+r.height*.5]});await g.page.mouse.click(bx[0],bx[1]);await W(300);await ev(`document.querySelector('#v25send').click()`);await W(2200);
   const s2=await ev(`(document.querySelector('.v25pnl')||{}).innerText||''`);if(d===2)await shot('visit_68_gift');await ev(`(()=>{const b=document.querySelector('#v25gift')||document.querySelector('#v31gok');if(b)b.click()})()`);await W(1500);
   for(let k=0;k<6;k++){const r=await ev(`(()=>{const o=document.querySelector('.g25card');if(!o)return '';const b=[...o.querySelectorAll('button')].pop();if(b){b.click();return b.textContent}return '?'})()`);if(!r)break;await W(900)}
   await W(700);console.log('   做完：',s2.replace(/\s+/g,' ').slice(0,40),'→ step',await J(`(__v25.guestToday()||{}).step`),'大寶石 +',(await J('BIG31.n()'))-big0,'禮物',await J(`Object.keys(V2.g25.got).filter(k=>/32/.test(k))`),'畫面',await ev('S.screen'));
   if(d===2){await shot('visit_68_done');await clr();const see=await ev(`G25SEE.color&&G25SEE.color('col32_68')`);await W(1800);await shot('visit_68_color');console.log('   看塗色頁',see,await ev(`S.screen+' '+[...document.querySelectorAll('.ccard.g22newc')].map(x=>x.textContent).join()`))}}
 }
 // 第二輪客人的大寶石：停在送大寶石的畫面 → 返回 → 再進來
 await g.page.evaluate(ms=>window.__setOff(ms),9*DAY);await clr();await ev(`S.from='park';go('visit25')`);await W(1900);console.log('第 9 天',JSON.stringify(await J(`__v25.guestToday()`)));
 const b0=await J('BIG31.n()');await ev(`__v25.setStep(2)`);for(let k=0;k<4;k++){await ev(`go('visit25')`);await W(1100);if(k===0)await shot('visit_gem2');await ev(`document.querySelector('#v25back').click()`);await W(900)}
 console.log('★ 第二輪大寶石：進出 4 次，沒按「謝謝」，大寶石',b0,'→',await J('BIG31.n()'));
 // 200 天模擬：每一輪每章一次、不連兩天同一位
 const sim=await ev(`(()=>{const v={ch:65,round:2,r2:0,q31:${JSON.stringify(q31)},r31:2,m31:65,c31:[[3,2]],d31:'2027-0-0',t31:[20,2]};let last=0,dup=0;const cnt={};let nul=0;for(let i=1;i<=300;i++){const d='D'+i;const mx=i<30?65:i<40?66:i<41?68:70;const t=__v31q.next(v,mx,d);if(!t){nul++;continue}if(t[0]===last)dup++;last=t[0];cnt[t[0]]=(cnt[t[0]]||0)+1;if(Math.random()<.6)v.cur={day:d,ch:t[0],round:t[1],step:3}}const a=Object.values(cnt);return JSON.stringify({dup,nul,chs:Object.keys(cnt).length,min:Math.min(...a),max:Math.max(...a),r31:v.r31})})()`);console.log('300 天模擬',sim);
 // 郵差：昨天寄的 → 今天多來
 await g.page.evaluate(ms=>window.__setOff(ms),10*DAY);
 await ev(`V2.pm32={sent:'x',q:[{ch:12,who:__v25.D(12).who,pic:1,th:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',day:'2026-12-31'},{ch:9,who:__v25.D(9).who,pic:1,th:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',day:'2026-12-30'}]};save2()`);
 const before=JSON.stringify(await J(`[__v25.guestToday(),V2.g25.visit.q31]`));await clr();await ev(`go('park')`);await W(1800);await shot('pm_park');console.log('遊樂園卡',await ev(`(document.querySelector('.pcard[data-k="pm32visit"]')||{}).innerText||'沒有'`));
 const w0=await J('S.wallet');await ev(`document.querySelector('.pcard[data-k="pm32visit"]').click()`);await W(1500);await shot('pm_visit1');
 // 第一步就離開再進來
 await ev(`document.querySelector('#pm32vb').click()`);await W(1200);console.log('中途離開還在',await ev(`!!document.querySelector('.pcard[data-k="pm32visit"]')`));await ev(`document.querySelector('.pcard[data-k="pm32visit"]').click()`);await W(1200);
 for(let k=0;k<8;k++){const r=await ev(`(()=>{const b=document.querySelector('#pm32pok')||document.querySelector('#pm32gift')||[...document.querySelectorAll('#pm32vp button')].pop();if(!b)return 'x';const t=b.textContent||b.id;b.click();try{if(b.isConnected)b.click()}catch(e){}return t.trim()})()`);await W(900);if(k===2)await shot('pm_visit3');if(await ev(`S.screen`)!=='pm32visit')break}
 console.log('送完 screen',await ev('S.screen'),'郵票',await ev(`['pm'].length&&JSON.stringify(Object.keys((V2.keep29||{}).stamp||{}))`),'寶石 +',(await J('S.wallet'))-w0,'剩',JSON.stringify(await J('V2.pm32.q.map(x=>x.ch)')),'今天的客人沒變',before===JSON.stringify(await J(`[__v25.guestToday(),V2.g25.visit.q31]`)));
 console.log('同一天再進：卡片',await ev(`!!document.querySelector('.pcard[data-k="pm32visit"]')`));await g.page.evaluate(ms=>window.__setOff(ms),11*DAY);await clr();await ev(`go('park')`);await W(1500);console.log('隔天下一位',await ev(`(document.querySelector('.pcard[data-k="pm32visit"]')||{}).innerText||'沒有'`));
 console.log('ERR',X.clean(g.errs).slice(0,8));await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
