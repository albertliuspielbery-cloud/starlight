// iCloud 之五：按「回到還原前的進度」寫到一半被關掉，每一步都試；重開以後至少要完整地是「還原前」或「現在」其中一份
const I=require('./iclib.js');const {T}=I;
(async()=>{const b=await I.chromium.launch();const cloud=new I.Cloud();let a=await I.device(b,cloud,I.mk(30,'雲端姊'),{dev:'iPad'});await I.on(a);const id=await I.id(a);await a.ctx.close();
 const g=await I.device(b,cloud,I.mk(55,'大寶',undefined,{ls:{'pp4:prince':I.save(40,'prince',{name:'大寶'})}}),{dev:'iPhone'});const boot=async()=>{await g.page.waitForFunction(()=>typeof window.__ev==='function'&&document.querySelector('#screen')&&document.querySelector('#screen').children.length,null,{timeout:90000});await g.W(2000)};
 const keyOK=k=>/^pp4(v2|bag|prof)?(:prince)?$/.test(k);const pk=r=>{const o={};Object.keys(r).filter(keyOK).sort().forEach(k=>o[k]=r[k]);return o};
 await I.take(g,id);const st=await I.see(g);T('先接成雲端 30 章',st.done===30,st);
 // back() 用的是 R.set／R.del：在第 K 步停住
 const HK=`(()=>{const R=__rawLS;window.__ops=0;const s0=R.set,d0=R.del;const K=+window.__killAt||0;let dead=0;const hit=()=>{window.__ops++;if(K&&window.__ops>=K)dead=1;return dead};R.set=(k,v)=>{if(hit())throw new Error('killed');return s0(k,v)};R.del=k=>{if(hit())throw new Error('killed');return d0(k)};return 1})()`;
 const res=[];for(const K of [2,4,6,7,8,9,10,11,12,13,14]){const cur=pk(await g.raw());const rec=await g.J(`__ic36.undoGet().then(r=>({n:r.keys.length,sum:r.sum.map(x=>x.n+x.d).join()}))`);
  await g.ev(`window.__s8twice=async()=>true;window.__reload=0`);await g.ev(`__ic36.page()`);await g.W(700);await g.ev(`window.__killAt=${K}`);await g.ev(HK);await g.page.evaluate(()=>{const b=document.querySelector('.ic36u button');b&&b.click()});await g.W(900);await g.page.reload();await boot();const s=await I.see(g);const z=pk(await g.raw());const snap=await g.J(`__ic36.undoGet().then(r=>r?r.sum.map(x=>x.n+x.d).join():'')`);const pr=I.parse(z['pp4:prince']||'null');res.push([K,s.name+s.done,'王子 '+(pr?pr.chDone:'不見了'),'還原點 '+snap]);
  // 復原成測試前的樣子
  await g.ev(`(()=>{const o=${JSON.stringify(cur)};window.__restoring=1;for(const k of ['pp4','pp4v2','pp4bag','pp4prof','pp4:prince'])o[k]==null?__rawLS.del(k):__rawLS.set(k,o[k]);return 1})()`);if(!/大寶55/.test(snap)){res[res.length-1].push('原本 55 章的還原點也沒了');break}await g.page.reload();await boot()}
 const bad=res.filter(r=>!/大寶55|雲端姊30/.test(r[1])||(/大寶55/.test(r[1])&&!/40/.test(r[2])));T('「回到還原前」寫到一半被關掉：重開以後是完整的一份',!bad.length,res);I.sum();await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
