// 3.2 手作 2 件：紙盤笑笑牙齒、紙捲小望遠鏡（選單、大寶石換、剪刀安全句、請大人幫忙剪、做完放進房間）（A32 2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone';
const {page}=await L.open(b,{vp:VPH?{width:390,height:844}:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),wallet:60,sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const SH=new Set((process.env.SHOT||'').split(','));const shot=n=>page.screenshot({path:`shots/mk32_${n}${VPH?'_ph':''}.jpg`,type:'jpeg',quality:74});
console.log('init',await ev(`JSON.stringify({err:window.__mk32err||'',cr:Object.keys(__H23.art.CR).filter(k=>/32$/.test(k)),ord:(window.__H23ORD||[]).filter(k=>/32$/.test(k)).length})`));
await ev(`BIG31.add(20,'test');V2.parkSeen=Object.assign(V2.parkSeen||{},{craft23:5});S.from='park';go('craft23')`);await W(1400);if(SH.has('menu'))await shot('menu');
console.log('locked:',await ev(`[...document.querySelectorAll('.mk32lock')].map(b=>b.textContent.replace(/\\s+/g,'')).join(' | ')`));
await ev(`document.querySelector('.mk32lock[data-big="mk32_scope"]').click()`);await W(800);await ev(`document.querySelector('.b31yes').click()`);await W(1000);await ev(`document.querySelector('.b31ok')&&document.querySelector('.b31ok').click()`);await W(1200);
console.log('after buy:',await ev(`JSON.stringify({has:BIG31.has('mk32_scope'),opt:!!document.querySelector('.cr23opt[data-k="scope32"]:not(.mk32lock)'),sel:(document.querySelector('.cr23opt.sel')||{dataset:{}}).dataset.k,n:BIG31.n()})`));
const K=process.env.K||'scope32';const FY=K==='teeth32'?.27:.55,SY=K==='teeth32'?.24:.7;
if(K!=='scope32')await ev(`BIG31.own('mk32_${K.replace('32','')}');SCREENS.craft23()`);
await ev(`(()=>{const b=document.querySelector('.cr23opt[data-k="${K}"]');b.click()})()`);await W(400);
await ev(`document.querySelector('#cr23go').click()`);await W(500);console.log('safe line before start:',await ev(`(document.getElementById('cr23menu')||{style:{}}).style.display+'|'+(window.__s7log||[]).slice(-3).join('/')`));await W(4500);
console.log('step:',await ev(`(document.getElementById('cr23stn')||{}).textContent`));
await ev(`document.querySelector('.cr23pap[data-i="5"]').click()`);await W(300);if(SH.has('color'))await shot('color_'+K);await ev(`document.getElementById('cr23next').click()`);await W(1200);if(SH.has('cutbefore'))await shot('cutbefore_'+K);console.log('adult badge at cut:',await ev(`!!document.querySelector('.mk32adult')`));
// 剪：沿著每條虛線描
for(let s=0;s<6;s++){const pts=JSON.parse(await ev(`JSON.stringify((()=>{const d=document.querySelector('#cr23svg .cr23dash');if(!d)return [];const L=d.getTotalLength(),m=d.getScreenCTM(),o=[];for(let i=0;i<=80;i++){const q=d.getPointAtLength(L*i/80);o.push([q.x*m.a+q.y*m.c+m.e,q.x*m.b+q.y*m.d+m.f])}return o})())`));
 if(!pts.length)break;await page.mouse.move(pts[0][0],pts[0][1]);await page.mouse.down();for(const p of pts)await page.mouse.move(p[0],p[1],{steps:2});await page.mouse.up();await W(700)}
await W(400);console.log('adult badge:',await ev(`!!document.querySelector('.mk32adult')`));await W(1100);if(SH.has('cut'))await shot('cut_'+K);console.log('step:',await ev(`(document.getElementById('cr23stn')||{}).textContent`));
// 塗：畫一筆
{const r=JSON.parse(await ev(`JSON.stringify(document.getElementById('cr23svg').getBoundingClientRect())`));await page.mouse.move(r.x+r.width*.4,r.y+r.height*FY);await page.mouse.down();for(let i=0;i<12;i++)await page.mouse.move(r.x+r.width*(.4+i*.02),r.y+r.height*(FY+(i%2)*.03));await page.mouse.up()}
await W(400);if(SH.has('paint'))await shot('paint_'+K);await ev(`document.getElementById('cr23next').click()`);await W(1200);
// 貼：點畫面放一個貼紙
{const r=JSON.parse(await ev(`JSON.stringify(document.getElementById('cr23svg').getBoundingClientRect())`));await page.mouse.click(r.x+r.width*.5,r.y+r.height*SY)}
await W(500);await ev(`document.getElementById('cr23next').click()`);await W(1400);console.log('step:',await ev(`(document.getElementById('cr23stn')||{}).textContent`));
// 黏：每個零件拖到發亮的地方
for(let k=0;k<4;k++){if(k===2&&SH.has('glue'))await shot('glue_'+K);const info=JSON.parse(await ev(`JSON.stringify((()=>{const b=document.querySelector('.cr23part');if(!b)return null;const id=b.dataset.id;const t=document.querySelector('.cr23tg[data-id="'+id+'"] circle');const r=b.getBoundingClientRect(),q=t.getBoundingClientRect();return {b:[r.x+r.width/2,r.y+r.height/2],t:[q.x+q.width/2,q.y+q.height/2]}})())`));
 if(!info)break;await page.mouse.move(info.b[0],info.b[1]);await page.mouse.down();for(let i=1;i<=12;i++)await page.mouse.move(info.b[0]+(info.t[0]-info.b[0])*i/12,info.b[1]+(info.t[1]-info.b[1])*i/12);await page.mouse.up();await W(900)}
await W(2500);if(SH.has('done'))await shot('done_'+K);console.log('step:',await ev(`(document.getElementById('cr23stn')||{}).textContent`),'works:',await ev(`JSON.stringify((V2.craft23&&V2.craft23.w||[]).map(w=>w.k))`));
if(SH.has('room')){await ev(`document.getElementById('cr23room').click()`);await W(900);await ev(`document.getElementById('cr23again').click()`);await W(1200);await shot('menu_'+K);
 await ev(`document.getElementById('cr23gal').click()`);await W(900);await shot('gal_'+K);await ev(`document.getElementById('cr23gok').click();hush();go('room')`);await W(2600);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);await W(600);await shot('room_'+K);console.log('放進房間',await ev(`document.querySelectorAll('.h23ws').length`))}
await require('./vchk.js')(page,'craft32.js');console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
