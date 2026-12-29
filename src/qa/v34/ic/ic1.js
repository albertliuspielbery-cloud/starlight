// iCloud 之一：接錯一份又接第二份、自動備份會不會把自己那份好的蓋掉、兩位小朋友只下載到一半、比較新的版本
const I=require('./iclib.js');const {T}=I;
(async()=>{const b=await I.chromium.launch();const cloud=new I.Cloud();
 // 舊平板（3 章）、另一支手機（5 章）
 let a=await I.device(b,cloud,I.mk(3,'平板'),{dev:'iPad'});await I.on(a);const idA=await I.id(a);await a.ctx.close();let a2=await I.device(b,cloud,I.mk(5,'手機'),{dev:'iPhone'});await I.on(a2);const idP=await I.id(a2);await a2.ctx.close();
 // 主要在玩的這台：55 章，有開自動備份
 const g=await I.device(b,cloud,I.mk(55,'大寶',undefined,{v2:{wish36:{l:[['y','12/28'],['g','12/28']],n:2,q:[['p','12/29']],d:'2026-12-29',k:1},mz36:{lv:9,d:[1,1,1,1,1,1,1,1],s:3}}}),{dev:'iPad'});const r=await I.on(g);const idM=await I.id(g);T('這台 55 章存進 iCloud',r.ok===true&&[...cloud.m.keys()].filter(k=>k.startsWith('sl1.'+idM)).length===2);
 const info=()=>JSON.parse(cloud.m.get('sl1.'+idM)||'{}');const before=info().kids.map(k=>k.n+k.d).join();
 // 第一次接錯：接到 3 章那份
 const t1=await I.take(g,idA);let s=await I.see(g);T('接錯：變成平板 3 章',s.name==='平板'&&s.done===3,[s,(t1.q||[]).map(x=>x.slice(0,200)),t1.d]);
 // 離開 App（過了 3 分鐘）→ 自動備份
 await g.ev(`__setOff(4*60e3)`);await g.ev(`(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>'hidden'});document.dispatchEvent(new Event('visibilitychange'));return 1})()`);await g.W(900);await g.ev(`(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>'visible'});return 1})()`);
 const after=info().kids.map(k=>k.n+k.d).join();T('接錯以後離開 App：iCloud 裡這台自己的那一份（55 章）還在',after===before,before+' → '+after);
 // 發現不對，再接一次（這次選手機那份）
 const t2=await I.take(g,idP);s=await I.see(g);T('再接第二份：變成手機 5 章',s.name==='手機'&&s.done===5,s);
 // 想回到最原本的 55 章
 const u=await I.undo(g);s=await I.see(g);T('接錯兩次以後按「回到還原前的進度」：回得到原本的 55 章',s.name==='大寶'&&s.done===55,[s,(u.t||'').slice(0,90)]);
 const u2=await I.undo(g);s=await I.see(g);T('（再按一次）找得到 55 章',s.name==='大寶'&&s.done===55,s);const all=[];for(const [k,v] of cloud.m)if(!Buffer.isBuffer(v))all.push(JSON.parse(v).kids.map(x=>x.n+x.d).join());T('iCloud 裡還找得到 55 章',all.some(x=>/大寶55/.test(x)),all);T('沒有錯誤',!g.errs.length,g.errs.slice(0,3));await g.ctx.close();
 // 兩位小朋友：第二位的資料還沒下載到
 const c2=new I.Cloud();const two={pp4prof:JSON.stringify({cur:'c1',next:3,kids:[{id:'c1',hero:'princess',chosen:1},{id:'c2',hero:'prince',chosen:1}]}),'pp4@c2:prince':I.save(20,'prince',{name:'弟弟'}),'pp4v2@c2':I.v2()};a=await I.device(b,c2,I.mk(30,'姊姊',undefined,{ls:two}));await I.on(a);const id2=await I.id(a);await a.ctx.close();const keep=c2.m.get('sl1.'+id2+'.c2');c2.m.delete('sl1.'+id2+'.c2');
 const n=await I.device(b,c2,{});await n.page.waitForSelector('body>.ic36f',{timeout:15000}).catch(()=>{});await n.ev(`(async()=>{await __ic36.pick(true);return 1})()`);await n.W(700);await n.page.click('.ic36l [data-g="1"]');await n.W(1200);const m1=await n.page.evaluate(()=>[...document.querySelectorAll('.s8dlg,.ic36s')].map(x=>x.innerText.replace(/\s+/g,' ')).join('||'));T('只下載到一半（弟弟的還沒到）：說「還沒有全部下載好」，不要說壞掉',/還沒有全部下載好/.test(m1)&&!/壞掉/.test(m1),m1.slice(0,300));await n.shot('ic_half');
 await n.page.evaluate(()=>{const b=document.querySelector('.s8dlg .s8no')||document.querySelector('.ic36s button');b&&b.click()});await n.W(300);c2.m.set('sl1.'+id2+'.c2',keep);await n.ctx.close();
 // 比較新的版本
 const c3=new I.Cloud();a=await I.device(b,c3,I.mk(10,'新版'));await I.on(a);const id3=await I.id(a);const inf=JSON.parse(c3.m.get('sl1.'+id3));const g3=await I.device(b,c3,I.mk(2,'這台'));for(const [v,w] of [['7.5.0',1],['8.0.0',1],['7.4.9',0]]){inf.ver=v;c3.m.set('sl1.'+id3,JSON.stringify(inf));await I.openTake(g3);await g3.page.click(`.ic36l section[data-id="${id3}"] [data-g="1"]`);await g3.W(900);const t=await g3.page.evaluate(()=>((document.querySelector('.ic36s')||{}).innerText||'')+((document.querySelector('.s8dlg')||{}).innerText||''));T(`備份是 ${v} 存的：${w?'請先更新、不接':'可以接'}`,w?/比較新的版本/.test(t):/下一步/.test(t),t.replace(/\s+/g,' ').slice(0,60));await g3.page.evaluate(()=>{document.querySelectorAll('.s8dlg .s8no').forEach(x=>x.click())});await g3.W(200)}s=await I.see(g3);T('這台的進度沒有動',s.done===2);
 I.sum();await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
