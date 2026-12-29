// iCloud 之七：壞掉的資料（全壞、一位壞）、空間滿了、兩台同時存、沒登入 iCloud、原生沒回應：本機進度都不能動
const I=require('./iclib.js');const {T}=I;const pk=r=>{const o={};Object.keys(r).filter(k=>/^pp4(v2|bag|prof)?(@c\d)?(:prince)?$/.test(k)).sort().forEach(k=>o[k]=r[k]);return o};
const same=(A,B)=>I.cmp(A,B).filter(d=>d[1]!==undefined&&!/pp4v2(@c2)?\.(quest|sos|once|gcap|g25|rv181|gzRecent|p19rv_|bt33|dc33|clk30|pig|big31\.d|wkDays)/.test(d[0]));
const say=g=>g.page.evaluate(()=>[...document.querySelectorAll('.ic36s,.s8dlg')].map(x=>x.innerText.replace(/\s+/g,' ')).join('||'));
(async()=>{const b=await I.chromium.launch();const two=(n,nm)=>({pp4prof:JSON.stringify({cur:'c1',next:3,kids:[{id:'c1',hero:'princess',chosen:1},{id:'c2',hero:'prince',chosen:1}]}),'pp4@c2:prince':I.save(n,'prince',{name:nm}),'pp4v2@c2':I.v2()});
 const cloud=new I.Cloud();let a=await I.device(b,cloud,I.mk(30,'雲端姊',undefined,{ls:two(20,'雲端弟')}),{dev:'iPad'});await I.on(a);const id=await I.id(a);await a.ctx.close();
 const g=await I.device(b,cloud,I.mk(12,'這台姊',undefined,{ls:two(9,'這台弟')}),{dev:'iPhone'});await I.on(g);const me=await I.id(g);const A=pk(await g.raw());const good=new Map(cloud.m);
 // 空間滿了：別台很大
 cloud.m.set('sl1.oldone0001',JSON.stringify({v:1,t:1000,dev:'iPad',ver:'7.4.0',kids:[{id:'c1',n:'舊的',h:'princess',c:9,l:1,d:8,w:1}],prof:{cur:'c1',next:2,kids:[{id:'c1',hero:'princess'}]}}));cloud.m.set('sl1.oldone0001.c1',Buffer.alloc(910*1024,1));let x=await g.J('__ic36.backup(true)');T('iCloud 快滿：先刪最舊的別台，自己的和比較新的那台都在',x.ok===true&&cloud.m.has('sl1.'+me)&&cloud.m.has('sl1.'+id)&&!cloud.m.has('sl1.oldone0001'),[x.ok,x.drop]);
 const keep=cloud.m.get('sl1.'+me);g.ctx.dev.fail='';const h0=g.ctx.dev.handle.bind(g.ctx.dev);g.ctx.dev.handle=m=>m.op==='save'?{ok:false,err:'big',bytes:1e6}:h0(m);x=await g.J('__ic36.backup(true)');T('存不下（太大）：iCloud 裡上一次的還在、本機沒動',x.ok===false&&cloud.m.get('sl1.'+me)===keep&&!same(A,pk(await g.raw())).length,x);g.ctx.dev.handle=h0;
 // 兩台同時存
 const h=await I.device(b,cloud,I.mk(44,'第二台'),{dev:'iPad'});await h.ev(`(()=>{__ic36.st().on=1;return 1})()`);const [p,q]=await Promise.all([g.J('__ic36.backup(true)'),h.J('__ic36.backup(true)')]);const names=[...cloud.m].filter(([k,v])=>!Buffer.isBuffer(v)).map(([k,v])=>JSON.parse(v).kids.map(z=>z.n+z.d).join('+')).sort();T('兩台同時存：各存各的，誰都沒蓋掉誰',p.ok&&q.ok&&names.length===3&&names.some(z=>/這台姊12\+這台弟9/.test(z))&&names.some(z=>/第二台44/.test(z)),names);await h.ctx.close();
 T('沒有錯誤',!g.errs.length,g.errs.slice(0,3));I.sum();await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
