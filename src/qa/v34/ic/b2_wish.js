// 願望星不見的重現：全部用畫面上的按鈕。爸媽送 3 顆 → 孩子進房間 → 看到第一顆就按左上角返回；另外：換兩顆金色（20 顆大寶石）→ 進房間 → 按返回
const X=require('./lib.js');const {T}=X;const st=`(()=>{const o=V2.wish36||{};return {掛好:(o.l||[]).length,總數:o.n||0,在等:(o.q||[]).length}})()`;
const cards=async g=>{for(let i=0;i<8;i++){const n=await g.page.evaluate(()=>{const b=document.querySelector('#screen .overlay .btn');if(b){b.click();return 1}return 0});await g.W(n?350:200)}};
(async()=>{const b=await X.chromium.launch();
for(const [nm,prep] of [['三顆（黃、綠、粉紅）',null],['兩顆金色','gold']]){const v=JSON.parse(X.v2());v.big31={n:25,d:'',m:0,cv:1};const c=await X.ctx(b,{ls:X.base(20,'princess',{pp4v2:JSON.stringify(v)})});const g=await X.boot(c);const p=g.page;
 // 先進一次房間把「房間有新東西」看完
 await g.go('room',900);await cards(g);await g.W(600);
 if(prep){for(let i=0;i<2;i++){await g.ev(`BIG31.buy('wish36',{})`);await g.W(350);await p.click('.b31yes');await g.W(350);await p.click('.b31ok');await g.W(250)}}else{await g.clean();await g.ev('homeHub()');await g.W(500);await p.click('.hrow[data-k="wish36"]');await g.W(400);for(const k of ['y','g','p']){await p.click(`.w36b[data-c="${k}"]`);await g.W(780)}await p.click('#w36hb');await g.W(300)}
 await g.clean();const a=await g.J(st);await g.go('park',1500);await g.clean();const n0=await g.J('BIG31.n()');await p.click('.w36n');for(let i=0;i<80;i++){await g.W(60);if(await p.$('.w36fly'))break}await g.W(500);await g.shot('wish_bug_'+(prep||'3'));const back=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].filter(x=>x.offsetParent).map(x=>{const r=x.getBoundingClientRect();return [x,r.left,r.top,r.width]}).filter(x=>x[1]<130&&x[2]<110&&x[3]>=40)[0];if(!b)return '';const r=b[0].getBoundingClientRect();return JSON.stringify([r.left+r.width/2,r.top+r.height/2,(b[0].id||b[0].className)+''])});const q=JSON.parse(back||'[80,36,""]');await p.mouse.click(q[0],q[1]);await g.W(2500);const z=await g.J(st),scr=await g.ev('S.screen');const raw=X.parse((await g.raw()).pp4v2).wish36;
 T(`${nm}：第一顆飛進來就按「返回」，一顆都沒少`,z.總數+z.在等===a.總數+a.在等,{進房間前:a,按返回以後:z,存檔裡:[raw.n,raw.q.length],現在在:scr,按的是:q[2],大寶石:n0});
 await g.go('room',1200);await cards(g);await g.W(5000);const y=await g.J(st);console.log('   之後再進房間：',JSON.stringify(y));await c.close()}
X.sum();await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
