// 認識新朋友：一天一位、換日、配件拿得到穿得上、重開還在、不重複、新玩家不會太早、兩位小朋友、換主角
const X=require('./lib.js');const {T}=X;const DAY=864e5;
const card=g=>g.page.evaluate(()=>{const c=document.querySelector('#screen .m36c');return c?c.querySelector('h2').textContent+'｜'+((c.querySelector('.m36n')||{}).textContent||''):''});
const park=async(g,ms=3200)=>{await g.go('park',ms);return card(g)};
const st=`({m:(V2.cast36||{}).m||{},d:(V2.cast36||{}).d||'',own:['band36','gog36','gls36'].filter(x=>S.owned.includes(x)),done:S.chDone,kid:KID.id,hero:HERO,head:S.look.head,clip:S.look.clip})`;
(async()=>{const b=await X.chromium.launch();
for(const hero of ['princess','prince']){const nm=hero==='prince'?'王子':'公主';const c=await X.ctx(b,{ls:X.base(75,hero)});let g=await X.boot(c);
 let k=await park(g);T(`${nm} 75 章第一次進遊樂園：先是露比`,/露比/.test(k),k);
 // 還沒按「你好！」就關掉：下次還會再來
 await g.close();g=await X.boot(c);k=await park(g);T(`${nm} 沒按完就關掉：下次還是露比`,/露比/.test(k),k);
 await g.page.click('.m36go');await g.W(500);const it=await g.page.evaluate(()=>(document.querySelector('.m36c h2')||{}).textContent+'｜圖 '+!!document.querySelector('.m36g svg'));await g.page.click('.m36ok');await g.W(300);let s=await g.J(st);T(`${nm} 送露比的髮帶`,/髮帶/.test(it)&&/true/.test(it)&&s.own.join()==='band36',[it,s]);
 k=await park(g);T(`${nm} 同一天再進去：不再跳`,!k,k);await g.close();g=await X.boot(c);k=await park(g);T(`${nm} 同一天重開：不再跳`,!k,k);
 // 換裝間穿上、重開還在
 await g.go('wardrobe',1800);const w=await g.J(`(()=>{const i=ITEMS.find(x=>x.id==='band36');return !!i})()`);const cell=await g.page.evaluate(()=>{const t=[...document.querySelectorAll('#screen [data-id="band36"],#screen [data-it="band36"]')].length;return t});
 await g.ev(`S.look.head='band36';save()`);await g.W(200);await g.close();g=await X.boot(c,null,{wait:12500});s=await g.J(st);T(`${nm} 換裝間找得到、戴著重開 12 秒後還戴著`,w&&s.head==='band36',{清單裡:w,格子:cell,head:s.head});
 // 隔天、再隔天、第四天
 await g.ev(`__setOff(${DAY})`);k=await park(g);T(`${nm} 隔天：米亞`,/米亞/.test(k),k);await g.page.click('.m36go');await g.W(400);await g.page.click('.m36ok');await g.W(300);k=await park(g);T(`${nm} 隔天只來一位`,!k,k);
 // 時鐘往回調一天（露比那天）：
 await g.ev(`__setOff(0)`);k=await park(g);console.log(`   ${nm} 把日期調回前一天：`,k||'沒有跳');await g.clean();
 await g.ev(`__setOff(${2*DAY})`);k=await park(g);T(`${nm} 第三天：里歐`,/里歐/.test(k),k);if(k){await g.page.click('.m36go');await g.W(400);await g.page.click('.m36ok');await g.W(300)}s=await g.J(st);T(`${nm} 三樣配件都有`,s.own.length===3,s);
 await g.ev(`__setOff(${3*DAY})`);k=await park(g);T(`${nm} 第四天：沒有人了`,!k,k);
 // 眼鏡、護目鏡一起戴、重開
 await g.ev(`S.look.clip='gls36';S.look.head='gog36';save()`);await g.close();g=await X.boot(c,null,{wait:12500});s=await g.J(st);T(`${nm} 護目鏡、眼鏡重開還戴著`,s.head==='gog36'&&s.clip==='gls36',s);
 // 換另一位主角：配件有沒有
 const h2=hero==='prince'?'princess':'prince';await g.ev(`profGo('c1','${h2}')`);await g.W(6500);await g.clean();s=await g.J(st);const s0=await g.J(`[S.chDone,HERO]`);await g.ev(`S.chDone=75;S.progs=Array(75).fill(10);save()`);await g.ev(`__setOff(${5*DAY})`);k=await park(g);s=await g.J(st);T(`${nm} → 換成另一個主角：配件也有（或會再認識一次）`,s.own.length===3||!!k,{換過去:s0,配件:s.own,跳出來:k});
 T(`${nm} 沒有錯誤`,!g.errs.length&&!g.logs.length,g.errs.concat(g.logs).slice(0,3));await c.close()}
X.sum();await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
