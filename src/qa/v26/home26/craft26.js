// 手作 3 種從頭做到尾（照 qa/v25/home25/t2_flow.js），做完放進房間截一張
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const hero='princess';
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:40,ch:39}),v2:{gateTour:1,parkSeen:{}}});
 const R={};const ev=s=>page.evaluate(x=>__ev(x),s);
 await ev(`G25.ITEMS.filter(x=>x.kind==='craft'&&/26_/.test(x.id)).forEach(x=>G25.give(x.id,{quiet:true}))`);
 // 1. 手作 4 種：每種從頭做到尾
 for(const k of ['stars26','hat26','butterfly26']){
  await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('craft23')})()`);await page.waitForTimeout(1200);
  const has=await page.evaluate(k=>!!document.querySelector(`.cr23opt[data-k="${k}"]`),k);if(!has){R[k]='不在選單';continue}
  await page.click(`.cr23opt[data-k="${k}"]`);await page.click('#cr23go');await page.waitForTimeout(500);
  await page.click('#cr23next');await page.waitForTimeout(500);
  const nseg=await ev(`H26ART.NEWCR['${k}'].cut.length`);
  for(let si=0;si<nseg;si++){
   const pts=await page.evaluate(([k,si])=>{const svg=document.getElementById('cr23svg');const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',__ev(`H26ART.NEWCR['${k}'].cut[${si}]`));svg.appendChild(p);const L=p.getTotalLength(),m=svg.getScreenCTM(),o=[];for(let i=0;i<=60;i++){const q=p.getPointAtLength(L*i/60);const P=svg.createSVGPoint();P.x=q.x;P.y=q.y;const r=P.matrixTransform(m);o.push([r.x,r.y])}p.remove();return o},[k,si]);
   await page.mouse.move(pts[0][0],pts[0][1]);await page.mouse.down();for(const q of pts)await page.mouse.move(q[0],q[1],{steps:2});await page.mouse.up();await page.waitForTimeout(300)}
  await page.waitForFunction(()=>document.querySelector('#cr23tools.cr23t2'),null,{timeout:5000}).catch(()=>{});
  // 畫一筆
  const box=await page.locator('#cr23svg').boundingBox();await page.mouse.move(box.x+box.width*.4,box.y+box.height*.5);await page.mouse.down();await page.mouse.move(box.x+box.width*.6,box.y+box.height*.52,{steps:5});await page.mouse.up();
  await page.click('#cr23next');await page.waitForTimeout(400);
  await page.mouse.click(box.x+box.width*.5,box.y+box.height*.55);await page.click('#cr23next');await page.waitForTimeout(500);
  // 黏：每個零件拖到發亮的圓
  for(let t=0;t<4;t++){const one=await page.evaluate(()=>{const b=document.querySelector('.cr23part');if(!b)return null;const id=b.dataset.id;const g=document.querySelector(`.cr23tg[data-id="${id}"] circle`);const r1=b.getBoundingClientRect(),r2=g.getBoundingClientRect();return [r1.x+r1.width/2,r1.y+r1.height/2,r2.x+r2.width/2,r2.y+r2.height/2]});if(!one)break;
   await page.mouse.move(one[0],one[1]);await page.mouse.down();await page.mouse.move(one[2],one[3],{steps:12});await page.mouse.up();await page.waitForTimeout(400)}
  await page.waitForSelector('#cr23room',{timeout:6000}).catch(()=>{});
  const ok=await page.evaluate(()=>!!document.querySelector('#cr23room'));
  if(ok){await page.click('#cr23room');}
  R[k]=ok?'做完':'沒做完';}
 R.works=await ev(`__H23.works().map(w=>w.k).join(',')`);R.shown=await ev(`__H23.shown().map(w=>w.k).join(',')`);
 await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());go('room')})()`);await page.waitForTimeout(2500);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.screenshot({path:'room_crafts26.jpg',type:'jpeg',quality:75});
 console.log(JSON.stringify(R));console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
