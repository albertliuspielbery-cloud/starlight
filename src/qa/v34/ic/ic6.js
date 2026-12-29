// iCloud 之六（收尾）：①只接錯一次、發現得早 → 回得去（安全網平常有用）②弟弟的照片：不按還原前、只接回一位 ③接錯一次以後孩子又玩了、離開 App，再回到還原前 ④舊玩家更新當天，我的家有沒有還沒認識的朋友
const I=require('./iclib.js');const {T}=I;
(async()=>{const b=await I.chromium.launch();const cloud=new I.Cloud();let a=await I.device(b,cloud,I.mk(3,'平板'),{dev:'iPad'});await I.on(a);const id=await I.id(a);await a.ctx.close();
 const g=await I.device(b,cloud,I.mk(55,'大寶'),{dev:'iPad'});await I.on(g);const me=await I.id(g);const mine=()=>JSON.parse(cloud.m.get('sl1.'+me)).kids.map(k=>k.n+k.d).join();
 await I.take(g,id);await g.ev(`S.progs[3]=2;S.stars['3-0']=3;S.wallet+=9;save();__setOff(5*60e3)`);await g.ev(`(async()=>{await __ic36.backup();return 1})()`);await g.W(500);const c1=mine();const u=await I.undo(g);let s=await I.see(g);T('只接錯一次、玩了一關、離開過 App：按「回到還原前」回得到 55 章',s.name==='大寶'&&s.done===55,s);await g.ev(`__setOff(10*60e3)`);await g.ev(`(async()=>{await __ic36.backup();return 1})()`);await g.W(400);T('回來以後下一次自動備份：iCloud 也變回 55 章',/大寶55/.test(mine()),[c1,mine()]);
 // 舊玩家更新當天：我的家
 const h=await I.device(b,new I.Cloud(),I.mk(55,'大寶'),{});const r=[];for(const ph of ['dawn','day','night']){await h.ev(`window.__TOD36='${ph}'`);await h.go('home29',1600);r.push([ph,await h.page.evaluate(()=>[...document.querySelectorAll('.c36h')].map(x=>x.getAttribute('aria-label')).join()),await h.J(`['ruby','mia','leo'].filter(x=>MEET36.met(x))`)])}console.log('   還沒認識任何一位，我的家看得到：',JSON.stringify(r));T('沒有錯誤',!g.errs.length&&!h.errs.length,g.errs.concat(h.errs).slice(0,3));
 I.sum();await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
