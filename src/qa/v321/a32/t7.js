// 螢火蟲在主角後面飛（兜風傍晚），用滑鼠真的點、真的按住
const L=require('/home/claude/w/s7_a31/qa/s7/lib.js');const out='/home/claude/w/s7_a31/qa/v321/a32/shots';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10)})});page.on('console',m=>{if(/rd33|n33|st33/.test(m.text()))errs.push(m.text())});const ev=s=>page.evaluate(s=>__ev(s),s);
await page.waitForTimeout(1200);await ev(`S.lite=false;document.body.classList.remove('lite');S.from='park';go('bike8');0`);await page.waitForTimeout(1200);
let ok=false;for(let n=0;n<14&&!ok;n++){await ev(`RIDE33.ride(document.querySelector('.bk8'),'dusk');0`);ok=await page.evaluate(()=>/^firefly/.test(document.querySelector('.rd33').__dbg.s.list))}
await page.waitForTimeout(1000);const c=await page.evaluate(()=>{const e=[...document.querySelectorAll('.rdit')].find(e=>e.__it.k==='firefly');const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});await page.mouse.move(c[0],c[1]);await page.mouse.down();
await page.waitForTimeout(2600);await page.screenshot({path:out+'/螢火蟲_兜風傍晚.jpg',type:'jpeg',quality:88});await page.waitForTimeout(1500);await page.screenshot({path:'/tmp/a33/ff2.jpg',type:'jpeg',quality:84});
const d=await page.evaluate(()=>({s:document.querySelector('.rd33').__dbg.s,n:document.querySelectorAll('.rd33back .rdfly').length}));await page.mouse.up();console.log('驚喜',d.s.hits.join(),'前進',Math.round(d.s.px),'後面的螢火蟲',d.n);
console.log('errors',JSON.stringify([...new Set(errs)].filter(e=>!/promo/.test(e)).slice(0,10)));await b.close()})().catch(e=>{console.log('Error',e.message.slice(0,400));process.exit(1)});
