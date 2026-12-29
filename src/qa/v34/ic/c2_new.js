// 新玩家：0、1、2、3 章；兩位小朋友各自算；刪除小朋友以後不留下
const X=require('./lib.js');const {T}=X;const DAY=864e5;
const card=g=>g.page.evaluate(()=>{const c=document.querySelector('#screen .m36c');return c?((c.querySelector('.m36n')||{}).textContent||c.textContent):''});
const park=async(g,ms=3200)=>{await g.go('park',ms);return card(g)};
(async()=>{const b=await X.chromium.launch();
{const c=await X.ctx(b,{ls:X.base(0)});let g=await X.boot(c);let k=await park(g,9000);T('0 章：不會跳',!k,k);await g.ev(`S.chDone=1;S.progs=[10,0];save()`);k=await park(g);T('1 章：不會跳',!k,k);await g.ev(`S.chDone=2;S.progs=[10,10,0];save()`);k=await park(g);T('2 章：露比',/露比/.test(k),k);await g.page.click('.m36go');await g.W(300);await g.page.click('.m36ok');
 await g.ev(`S.chDone=4;S.progs=[10,10,10,10];save()`);k=await park(g);T('同一天一口氣破到 4 章：今天不再跳',!k,k);await g.ev(`__setOff(${DAY})`);k=await park(g);T('隔天：米亞',/米亞/.test(k),k);T('沒有錯誤',!g.errs.length,g.errs.slice(0,3));await c.close()}
{// 兩位小朋友
 const ls=X.base(20);ls.pp4prof=JSON.stringify({cur:'c1',next:3,kids:[{id:'c1',hero:'princess',chosen:1},{id:'c2',hero:'prince',chosen:1}]});ls['pp4@c2:prince']=X.save(20,'prince',{name:'弟弟'});ls['pp4v2@c2']=X.v2();
 const c=await X.ctx(b,{ls});let g=await X.boot(c);let k=await park(g);T('第一位：露比',/露比/.test(k),k);await g.page.click('.m36go');await g.W(300);await g.page.click('.m36ok');await g.ev(`WISH36.give('y');WISH36.give('g');V2.mz36={lv:4,d:[1,1,1],s:5};save2()`);
 await g.ev(`profGo('c2')`);await g.W(6500);await g.clean();T('換到第二位',(await g.ev('KID.id+HERO'))==='c2prince');k=await park(g);T('第二位同一天也有自己的露比',/露比/.test(k),k);T('第二位的願望星、迷宮是自己的',(await g.ev(`WISH36.pend().length`))===0&&!(await g.J('V2.mz36||null')),await g.J(`[WISH36.pend().length,V2.mz36||null]`));
 const L2=await g.ev(`WISH36.left()`);T('第二位今天也有 3 顆可以送',L2===3,L2);await g.page.click('.m36go');await g.W(300);await g.page.click('.m36ok');await g.ev(`WISH36.give('p');save2()`);
 // 從第二位刪掉第一位
 await g.clean();await g.ev(`parentPanel()`);await g.W(900);await g.ev(`(()=>{const o=document.querySelector('[data-pdel="c1"]');o&&o.click()})()`);await g.W(700);const q=await g.txt(80);await g.page.evaluate(()=>{const o=[...document.querySelectorAll('.overlay')].pop();const b=[...o.querySelectorAll('button')].find(x=>/^刪除$/.test(x.textContent.trim()));b&&b.click()});await g.W(900);
 let R=await g.raw();const left=Object.keys(R).filter(k=>/^pp4(v2|bag|time|paint)?(:prince)?$/.test(k));T('刪掉第一位：他的存檔都不在了',!left.length,[q,left,R.pp4prof]);T('第二位的都還在',(await g.ev(`WISH36.pend().length`))===1&&JSON.parse(R['pp4v2@c2']).wish36.q.length===1);
 await g.close();g=await X.boot(c);T('重開：第二位正常',(await g.ev('KID.id+HERO+S.name'))==='c2prince弟弟',await g.ev('KID.id+HERO+S.name'));
 // 再新增一位：不會拿到之前的
 await g.ev(`profAdd()`);await g.W(6500);const id=await g.ev('KID.id');T('新增的小朋友：沒有舊的願望星、迷宮、朋友',(await g.J(`[WISH36.count(),WISH36.pend().length,V2.mz36||0,Object.keys((V2.cast36||{}).m||{}).length,S.chDone]`)).join()==='0,0,0,0,0',[id,await g.J(`[WISH36.count(),WISH36.pend().length,V2.mz36||0,Object.keys((V2.cast36||{}).m||{}).length,S.chDone]`)]);T('沒有錯誤',!g.errs.length,g.errs.slice(0,3));await c.close()}
X.sum();await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
