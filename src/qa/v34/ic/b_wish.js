// 願望星：一天 3 顆、換日、時鐘往回調、飛到一半離開房間／關掉、第 10 顆星座、金色、兩位小朋友、刪除小朋友
const X=require('./lib.js');const {T}=X;const DAY=864e5;
(async()=>{const b=await X.chromium.launch();const st=`(()=>{const o=V2.wish36||{};return {l:(o.l||[]).length,n:o.n||0,q:(o.q||[]).length,k:o.k||0,d:o.d,L:(o.l||[]).map(x=>x[0]).join('')}})()`;
const ok=async g=>{for(let i=0;i<8;i++){const n=await g.page.evaluate(()=>{const b=document.querySelector('#screen .overlay .btn');if(b){b.click();return 1}return 0});await g.W(n?350:250)}};
const send=async(g,cs)=>{await g.clean();await g.ev('homeHub()');await g.W(500);await g.page.click('.hrow[data-k="wish36"]');await g.W(400);const r=[];for(const c of cs){const d=await g.page.evaluate(c=>document.querySelector(`.w36b[data-c="${c}"]`).disabled,c);if(d){r.push('按不了');continue}await g.page.click(`.w36b[data-c="${c}"]`);await g.W(800);r.push('送了')}const t=await g.page.evaluate(()=>document.querySelector('.w36t').textContent+'｜'+document.querySelector('.w36tot').textContent);await g.clean();return [r.join(),t]};
{// 一、一天 3 顆；三顆在等的時候進房間，飛到一半離開
 const c=await X.ctx(b,{ls:X.base(20)});let g=await X.boot(c);const r=await send(g,['y','g','p','b']);T('一天最多 3 顆，第 4 顆按不了',r[0]==='送了,送了,送了,按不了',r);
 T('程式直接叫也送不出第 4 顆',(await g.ev(`WISH36.give('v')`))===false);
 let a=await g.J(st);T('三顆在等',a.q===3&&a.n===0,a);
 await g.go('room',900);await ok(g);for(let i=0;i<60;i++){await g.W(200);const s=await g.J(st);if(s.l>=1)break}await g.W(900);const mid=await g.J(st);const rawMid=X.parse((await g.raw()).pp4v2).wish36;await g.shot('w_mid');
 await g.go('home29',2500);a=await g.J(st);T('第一顆飛進來的時候離開房間：三顆都還在（掛好的＋還在等的＝3）',a.n+a.q===3,{飛到一半:mid,存檔裡:{l:rawMid.l.length,q:rawMid.q.length},離開後:a});
 await g.go('room',900);await ok(g);await g.W(9000);a=await g.J(st);T('再進房間：三顆都掛上去',a.n+a.q===3,a);await c.close()}
{// 二、飛到一半整個關掉
 const c=await X.ctx(b,{ls:X.base(20)});let g=await X.boot(c);await g.ev(`WISH36.give('y');WISH36.give('o');WISH36.give('v')`);await g.go('room',900);await ok(g);for(let i=0;i<60;i++){await g.W(150);const s=await g.J(st);if(s.l>=1)break}await g.W(300);const bf=await g.J(st);await g.close();g=await X.boot(c);const a=await g.J(st);console.log('   關掉前',JSON.stringify(bf));T('飛到一半把遊戲關掉再打開：三顆都還在',a.n+a.q===3,a);
 // 換日、往回調
 await g.ev(`__setOff(${DAY})`);T('隔天又可以送 3 顆',(await g.ev('WISH36.left()'))===3);await g.ev(`WISH36.give('y');WISH36.give('y');WISH36.give('y')`);T('隔天送滿',(await g.ev('WISH36.left()'))===0);
 await g.ev(`__setOff(${-3*DAY})`);const L1=await g.ev('WISH36.left()');const g1=await g.ev(`WISH36.give('g')`);const s1=await g.J(st);await g.ev(`__setOff(${DAY})`);const L2=await g.ev('WISH36.left()');T('時鐘往回調 3 天：不會出錯、之前的都還在',s1.n+s1.q===a.n+a.q+4&&g1===true,{往回調可以送:L1,調回來還可以送:L2,s1});T('沒有錯誤',!g.errs.length,g.errs);await c.close()}
{// 二之二、開著聲音：三顆飛完要多久、第 4 秒離開會剩幾顆
 const pp=JSON.parse(X.save(20));Object.assign(pp,{sound:true,voice:true,vo:true});const c=await X.ctx(b,{ls:X.base(20,'princess',{pp4:JSON.stringify(pp)})});let g=await X.boot(c);await g.ev(`WISH36.give('y');WISH36.give('o');WISH36.give('v')`);await g.go('room',900);await ok(g);let t0=0,t1=0;for(let i=0;i<200;i++){await g.W(150);const s=await g.J(st);if(!t0&&s.l>=1)t0=Date.now();if(s.l>=3){t1=Date.now();break}}const a=await g.J(st);console.log('   開著聲音：第 1 顆到第 3 顆開始飛，隔了',((t1-t0)/1000).toFixed(1),'秒',JSON.stringify(a));
 await g.ev(`__setOff(${DAY})`);await g.go('park',900);await g.clean();await g.ev(`WISH36.give('y');WISH36.give('o');WISH36.give('v')`);const b0=await g.J(st);await g.go('room',900);await ok(g);for(let i=0;i<60;i++){await g.W(150);const s=await g.J(st);if(s.n>b0.n)break}await g.W(4000);await g.go('home29',2500);const z=await g.J(st);T('開著聲音，第 1 顆出來 4 秒後離開房間：總數沒有變少',z.n+z.q===b0.n+b0.q,{離開前:b0.n+b0.q,離開後:z.n+z.q});await c.close()}
{// 三、第 10 顆、金色、重開
 const v=JSON.parse(X.v2());v.wish36={l:[['y','12/20'],['g','12/21'],['p','12/21'],['b','12/22'],['o','12/23'],['v','12/24'],['gold','12/25'],['y','12/26'],['p','12/27']],n:9,q:[],d:'',k:0};v.big31={n:25,d:'',m:0,cv:1};
 const c=await X.ctx(b,{ls:X.base(20,'princess',{pp4v2:JSON.stringify(v)})});let g=await X.boot(c);await g.ev(`WISH36.give('v')`);await g.go('room',900);await ok(g);await g.W(6500);let a=await g.J(st);T('第 10 顆：窗外有星座',a.n===10&&await g.page.evaluate(()=>!!document.querySelector('.w36c svg')),a);await g.shot('w_ten');
 // 金色：連點兩下「換」
 await g.clean();await g.ev(`BIG31.openBag()`);await g.W(700);const has=await g.page.evaluate(()=>!!document.querySelector('.g31it[data-id="wish36"]'));T('寶石袋裡有金色願望星',has);await g.clean();
 await g.ev(`BIG31.buy('wish36',{})`);await g.W(400);await g.page.evaluate(()=>{const b=document.querySelector('.b31yes');b.click();b.click()});await g.W(400);let n=await g.J(`[BIG31.n(),WISH36.pend().length]`);T('10 顆大寶石換一顆金色、連點兩下只換一次',n[0]===15&&n[1]===1,n);await g.page.click('.b31ok');
 await g.ev(`BIG31.buy('wish36',{})`);await g.W(300);await g.page.click('.b31yes');await g.W(300);n=await g.J(`[BIG31.n(),WISH36.pend().length]`);T('再換一顆也可以',n[0]===5&&n[1]===2,n);await g.clean();await g.ev(`BIG31.buy('wish36',{})`);await g.W(300);T('不夠 10 顆：沒有「換」的按鈕、寶石不動',!(await g.page.$('.b31yes'))&&(await g.ev('BIG31.n()'))===5);
 // 金色在等的時候進房間又馬上離開
 await g.go('room',900);await ok(g);for(let i=0;i<60;i++){await g.W(150);const s=await g.J(st);if(s.n>10)break}await g.go('park',1500);a=await g.J(st);T('金色飛到一半離開：兩顆金色都還在',a.n+a.q===12,a);
 const A=X.parse((await g.raw()).pp4v2).wish36;await g.close();g=await X.boot(c);const B=X.parse((await g.raw()).pp4v2).wish36;T('關掉重開都還在',JSON.stringify([A.l,A.n,A.q])===JSON.stringify([B.l,B.n,B.q]),[A.n,A.q.length,B.n,B.q.length]);T('沒有錯誤',!g.errs.length,g.errs);await c.close()}
X.sum();await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
