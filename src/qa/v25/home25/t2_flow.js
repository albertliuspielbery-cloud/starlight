// 第二階段：全破存檔＋G25 全部 → 手作 4 種走完、浴缸玩具、帶她去看、房間舊功能、console 錯誤、裝置語音
const {L,fullSave,G25ALL,g25,goScr}=require('./common');const fs=require('fs');
const ART='/home/claude/w/s7_art25/qa/v25/art25/src/art25.js';const OUT=__dirname+'/';
const hero=process.argv[2]||'princess';
const stub=`(()=>{if(!window.G25)window.G25={ITEMS:[],has:id=>{try{return !!((V2.g25||{}).got||{})[id]}catch(e){return false}},give(){},art:(id,s)=>window.G25ART&&G25ART[id]?G25ART[id](s):''};})()`;
(async()=>{const b=await L.chromium.launch();const errs=[];const {sv,v2}=fullSave(hero);v2.g25=g25(G25ALL);
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:sv,v2});
 if(fs.existsSync(ART))await page.addScriptTag({path:ART});
 await page.evaluate(s=>__ev(s),stub);
 await page.evaluate(()=>{window.__tts=[];try{speechSynthesis.speak=u=>window.__tts.push(u.text)}catch(e){}});
 const R={};const ev=s=>page.evaluate(x=>__ev(x),s);
 // 1. 手作 4 種：每種從頭做到尾
 for(const k of ['crown25','jelly25','snow25','candy25']){
  await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('craft23')})()`);await page.waitForTimeout(1200);
  const has=await page.evaluate(k=>!!document.querySelector(`.cr23opt[data-k="${k}"]`),k);if(!has){R[k]='不在選單';continue}
  await page.click(`.cr23opt[data-k="${k}"]`);await page.click('#cr23go');await page.waitForTimeout(500);
  await page.click('#cr23next');await page.waitForTimeout(500);
  const nseg=await ev(`H25.art.cr['${k}'].cut.length`);
  for(let si=0;si<nseg;si++){
   const pts=await page.evaluate(([k,si])=>{const svg=document.getElementById('cr23svg');const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',__ev(`H25.art.cr['${k}'].cut[${si}]`));svg.appendChild(p);const L=p.getTotalLength(),m=svg.getScreenCTM(),o=[];for(let i=0;i<=60;i++){const q=p.getPointAtLength(L*i/60);const P=svg.createSVGPoint();P.x=q.x;P.y=q.y;const r=P.matrixTransform(m);o.push([r.x,r.y])}p.remove();return o},[k,si]);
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
  if(ok){await page.click('#cr23room');if(k==='candy25')await page.screenshot({path:OUT+'craft_done_candy.jpg',type:'jpeg',quality:80})}
  R[k]=ok?'做完':'沒做完';}
 R.works=await ev(`__H23.works().map(w=>w.k).join(',')`);R.shown=await ev(`__H23.shown().map(w=>w.k).join(',')`);
 await goScr(page,'room',2500);await page.screenshot({path:OUT+'room_crafts25.jpg',type:'jpeg',quality:80});
 // 2. 浴缸（直接用 m9zr 的畫法畫一張）
 R.tub=await page.evaluate(()=>__ev(`(()=>{const A=__BT24.art;const s=A.sceneTub({hero:A.heroLook(),water:1,foam:1,duck:true,floats:' ',seed:3});const d=document.createElement('div');d.id='tubt';d.style.cssText='position:fixed;inset:0;z-index:9999;background:#fff';d.innerHTML='<svg viewBox="0 0 500 400" style="width:100%;height:100%">'+s+'</svg>';document.body.appendChild(d);return d.querySelectorAll('.h25tb').length})()`));
 await page.screenshot({path:OUT+'bath_tub.jpg',type:'jpeg',quality:80});
 const tb=await page.evaluate(()=>{const g=document.querySelector('#tubt .h25tb');const r=g.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});await page.mouse.click(tb[0],tb[1]);await page.waitForTimeout(300);
 R.spray=await page.evaluate(()=>document.querySelectorAll('#tubt .h25spray').length);await page.evaluate(()=>document.getElementById('tubt').remove());
 // 3. 帶她去看
 R.bath=await ev(`H25.showBathItem('bt25_boat')`);await page.waitForTimeout(2200);R.bathScr=await ev(`S.screen+'/'+!!document.querySelector('.bt24opt[data-k="bath"] .bt24new')`);
 R.craftShow=await ev(`H25.showCraftItem('cr25_snow')`);await page.waitForTimeout(2000);R.craftScr=await ev(`S.screen+'/'+(document.querySelector('.cr23opt.sel')||{}).dataset?.k`);
 R.col=await ev(`H25.showColorPage('col25_1')`);
 await ev(`(()=>{V2.shelf25={seed:1,on:['toy:train','toy:horse'],k:{}}})()`);
 R.room1=await ev(`H25.showRoomItem('rm25_rainbow')`);await page.waitForTimeout(1500);
 R.room1b=await ev(`H25.shelf.list().join(',')+' glow='+document.querySelectorAll('.h25glow').length`);
 R.room2=await ev(`H25.showRoomItem('rm25_pool48')`);await page.waitForTimeout(1500);
 R.room2b=await ev(`H25.shelf.list().length+' deco='+document.querySelector('.rwrap').classList.contains('deco')+' hl='+document.querySelectorAll('.h25hl').length`);
 await page.screenshot({path:OUT+'show_full.jpg',type:'jpeg',quality:80});
 // 4. 玩具格換成架上的一樣 → 架上不重複
 await ev(`(()=>{S.room.toy='train';saveP&&saveP()})()`);await goScr(page,'room',2500);
 R.dup=await ev(`[...document.querySelectorAll('.rscene2 .h25it')].map(g=>g.dataset.id).join(',')`);
 // 5. 房間舊功能：點玩具格、點床、點架上東西、點櫃子
 for(const sel of ['.rscene2 .rtoy','.rmhit[data-k="bed"]']){await page.evaluate(s=>{const e=document.querySelector(s);if(e)e.dispatchEvent(new MouseEvent('click',{bubbles:true}))},sel);await page.waitForTimeout(3200)}
 await page.evaluate(()=>{const h=document.querySelector('.rscene2 .h25it .h25hit');h&&h.dispatchEvent(new MouseEvent('click',{bubbles:true}))});await page.waitForTimeout(600);
 R.hop=await page.evaluate(()=>document.querySelectorAll('.h25hop').length);
 await page.evaluate(()=>{const h=document.querySelector('.rscene2 .h25cabhit');h&&h.dispatchEvent(new MouseEvent('click',{bubbles:true}))});await page.waitForTimeout(900);
 R.cabTab=await page.evaluate(()=>!!document.querySelector('.h25tab[aria-selected="true"]'));
 // 佈置：手作作品分類、節日分類還在
 R.tabs=await page.evaluate(()=>[...document.querySelectorAll('.rside .tabs .tab')].map(t=>t.textContent.trim()).join('|'));
 await goScr(page,'album',2500);R.album=await page.evaluate(()=>[...document.querySelectorAll('.h25sec')].map(s=>s.dataset.k+':'+s.querySelectorAll('.h25card').length).join(','));
 await page.click('.h25sec[data-k="craft"] .h25card');await page.waitForTimeout(500);R.view=await page.evaluate(()=>!!document.querySelector('.h25view'));
 R.tts=await page.evaluate(()=>window.__tts);
 console.log(hero,JSON.stringify(R,null,1));console.log(errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).slice(0,10));await b.close()})();
