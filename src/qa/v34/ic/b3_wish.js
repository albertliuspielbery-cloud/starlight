// 真的按「返回」會不會離開；離開以後願望星有沒有少。每種送法各做一次，記下每一刻的數字
const X=require('./lib.js');const {T}=X;const st=`(()=>{const o=V2.wish36||{};return [(o.l||[]).length,o.n||0,(o.q||[]).length,S.screen,going?1:0]})()`;
const cards=async g=>{for(let i=0;i<8;i++){const n=await g.page.evaluate(()=>{const b=document.querySelector('#screen .overlay .btn');if(b){b.click();return 1}return 0});await g.W(n?350:200)}};
(async()=>{const b=await X.chromium.launch();
for(const [nm,kind,wait] of [['三顆、第一顆一出現就按返回','3',250],['三顆、第一顆掛好才按返回','3',1900],['兩顆金色、第一顆一出現就按返回','gold',250]]){const v=JSON.parse(X.v2());v.big31={n:25,d:'',m:0,cv:1};const c=await X.ctx(b,{ls:X.base(20,'princess',{pp4v2:JSON.stringify(v)})});const g=await X.boot(c);const p=g.page;
 await g.go('room',900);await cards(g);await g.W(600);await g.go('park',1500);await g.clean();
 // 先試一次：房間裡沒有星星的時候，返回鍵會離開嗎
 await g.go('room',1500);await cards(g);const box=async()=>p.evaluate(()=>{const x=74,y=35;const e=document.elementFromPoint(x,y),b=e&&e.closest('button');return [x,y,b?'按鈕 '+(b.id||b.className)+' '+(b.getAttribute('aria-label')||b.textContent.trim()):'沒有按鈕 '+(e&&(e.id||e.className))]});let q=await box();await p.mouse.click(q[0],q[1]);await g.W(1800);const s0=await g.ev('S.screen');
 if(kind==='gold'){for(let i=0;i<2;i++){await g.ev(`BIG31.buy('wish36',{})`);await g.W(350);await p.evaluate(()=>document.querySelector('.b31yes').click());await g.W(350);await p.evaluate(()=>document.querySelector('.b31ok').click());await g.W(250)}}else await g.ev(`WISH36.give('y');WISH36.give('g');WISH36.give('p')`);
 const a=await g.J(st);await g.go('room',300);let k=0;for(;k<120;k++){await g.W(50);if(await p.$('.w36fly'))break}await g.W(wait);q=await box();const tl=[];tl.push(await g.J(st));await p.mouse.click(q[0],q[1]);for(const w of [100,300,600,1200,2500]){await g.W(w);tl.push(await g.J(st))}const z=tl[tl.length-1];const left=z[3]!=='room';await g.go('room',1200);await cards(g);await g.W(9000);const y=await g.J(st);
 T(`${nm}：最後還是 ${a[1]+a[2]} 顆`,y[1]+y[2]===a[1]+a[2],{平常按返回會到:s0,這次有離開房間:left,按在:q[2],'[掛好,總數,在等,畫面,切換中]':tl,再進房間9秒後:y,大寶石:await g.ev('BIG31.n()')});await c.close()}
X.sum();await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
