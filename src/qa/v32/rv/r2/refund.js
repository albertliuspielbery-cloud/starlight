// 查不到購買（App Store 暫時回空的）再回來：目前章節會不會跳；3.1 和 3.2 比；快取還在／快取也沒了
const X=require('./lib.js');
(async()=>{const b=await X.L.chromium.launch();const st=g=>g.ev(`JSON.stringify({ch:S.ch+1,done:S.chDone,prog:S.prog,iap:window.__rawLS.get('pp4iap'),dress:S.look.dress})`);
 for(const v of ['31','32'])for(const [nm,cache] of [['快取還在','["full"]'],['快取也空了','[]']]){const c=await X.ctx(b,{ls:X.base({__iapmock_owned:'[]',pp4iap:cache})});
  let g=await X.boot(c,v);await g.W(5500);await g.ev(`go('title')`);await g.W(1500);console.log(v,nm,'① 店家回空的',await st(g));await g.ev(`go('world')`);await g.W(1500);console.log('   大地圖後',await st(g));await g.page.evaluate(()=>window.__rawLS.set('__iapmock_owned','["full"]'));await g.page.close();
  g=await X.boot(c,v);await g.W(7000);await g.ev(`go('title')`);await g.W(1500);console.log('   ② 回來',await st(g));await g.W(6000);console.log('   再等',await st(g));await c.close()}
 await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
