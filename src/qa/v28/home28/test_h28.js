// HOME28 功能測試（2026-12-05 星光工作室）：時段切換、換手機時間、去大地圖再回來、減少動態、王子版、選主角畫面、各尺寸不超出
const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{console.log((c?'OK  ':'FAIL')+' '+m);if(!c)bad++};
 const sv=h=>L.save40(h,{chDone:30,ch:30,name:'小星',progs:Array(30).fill(10).concat(Array(25).fill(0))});
 const clr=async p=>{for(let i=0;i<6;i++){await p.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await p.waitForTimeout(250)}};
 // 1. 時段切換（iPad）
 {const errs=[];const {ctx,page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv('princess')});await clr(page);
  const ph=()=>page.evaluate(()=>({ph:document.querySelector('.title').dataset.ph,sky:(document.querySelector('#rd41sky .t svg')||{}).getAttribute?.('class')||'',castle:(document.querySelector('.title .art svg.castleback')||{dataset:{}}).dataset.h28,cb:document.querySelectorAll('.title .art .h28cb').length}));
  for(const [h,want] of [[9,'day'],[16,'dusk'],[17,'dusk'],[18,'night'],[5,'night'],[6,'day'],[15,'day']]){await page.evaluate(h=>{window.__H28H=h;window.__ev('H28.check()')},h);await page.waitForTimeout(250);const r=await ph();
   ok(r.ph===want&&r.castle===want&&(want==='night'?!/h28day|h28dusk/.test(r.sky):r.sky.includes('h28'+want))&&r.cb===(want==='night'?0:1),`${h} 點 → ${want} ${JSON.stringify(r)}`)}
  // 去大地圖再回首頁
  await page.evaluate(()=>{window.__H28H=10;window.__ev("go('world')")});await page.waitForTimeout(1600);
  const wsky=await page.evaluate(()=>{const w=document.querySelector('#rd41sky .w svg');return w?w.getAttribute('class')||'base':'none'});ok(!/h28/.test(wsky),'大地圖天空不受影響 '+wsky);
  await page.evaluate(()=>window.__ev("going=false;go('title')"));await page.waitForTimeout(1600);await clr(page);const r=await ph();ok(r.ph==='day'&&r.sky.includes('h28day'),'回首頁是白天 '+JSON.stringify(r));
  // 漸層 id 不重複
  const dup=await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.length-new Set(ids).size});ok(dup===0,'id 不重複 dup='+dup);
  ok(errs.filter(e=>!/promo/.test(e)).length===0,'沒有錯誤 '+errs.filter(e=>!/promo/.test(e)).slice(0,3).join(' | '));await ctx.close()}
 // 2. 減少動態
 {const errs=[];const {ctx,page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv('princess')});await page.emulateMedia({reducedMotion:'reduce'});await clr(page);
  await page.evaluate(()=>{window.__H28H=10;window.__ev('S.lite=false');document.body.classList.remove('lite');window.__ev('SCREENS.title()')});await page.waitForTimeout(400);
  const an=await page.evaluate(()=>[...document.querySelectorAll('.h28sky .h28tw,.h28sky .h28spin,.h28sky .h28dr')].filter(e=>getComputedStyle(e).animationName!=='none').length);ok(an===0,'減少動態：天空動畫停 '+an);
  await page.emulateMedia({reducedMotion:'no-preference'});await page.evaluate(()=>window.__ev('SCREENS.title()'));await page.waitForTimeout(300);
  const an2=await page.evaluate(()=>[...document.querySelectorAll('.h28sky .h28tw')].filter(e=>getComputedStyle(e).animationName!=='none').length);ok(an2>5,'一般：星光會閃 '+an2);
  await page.evaluate(()=>{document.body.classList.add('lite');window.__ev('S.lite=true;SCREENS.title()')});await page.waitForTimeout(300);
  const an3=await page.evaluate(()=>[...document.querySelectorAll('.h28sky *')].filter(e=>getComputedStyle(e).animationName!=='none').length);ok(an3===0,'流暢模式：不動 '+an3);await ctx.close()}
 // 3. 各尺寸：按鈕在畫面內、不重疊、至少 44
 for(const [nm,vp] of [['iPhone',{width:390,height:844}],['iPhone大',{width:440,height:956}],['SE',{width:375,height:667}],['橫放',{width:844,height:390}],['iPad',{width:1180,height:820}]])for(const h of [10,21]){
  const {ctx,page}=await L.open(b,{ver:'app',owned:['full'],vp,save:sv('prince'),hero:'prince'});await clr(page);await page.evaluate(h=>{window.__H28H=h;window.__ev('SCREENS.title()')},h);await clr(page);
  const r=await page.evaluate(()=>{const R=s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return {x:b.x,y:b.y,r:b.right,b:b.bottom,w:b.width,h:b.height}};
   const els=['#pzone','.gembag','.title .logo','.title .sub','#go','#quest','#dress','#parkbtn'].map(s=>[s,R(s)]).filter(x=>x[1]);
   const out=[];for(const [s,b] of els){if(b.x<-1||b.y<-1||b.r>innerWidth+1||b.b>innerHeight+1)out.push('超出 '+s);if(/#go|#quest|#dress|#parkbtn|#pzone/.test(s)&&b.h<44)out.push('太小 '+s)}
   for(let i=0;i<els.length;i++)for(let j=i+1;j<els.length;j++){const a=els[i][1],c=els[j][1];if(a.x<c.r-2&&c.x<a.r-2&&a.y<c.b-2&&c.y<a.b-2)out.push('重疊 '+els[i][0]+'/'+els[j][0])}
   const tl=['#quest','#dress','#parkbtn'].map(R).filter(Boolean);if(tl.length===3&&new Set(tl.map(t=>Math.round(t.h)+'x'+Math.round(t.w))).size>1)out.push('下排大小不一 '+tl.map(t=>Math.round(t.w)+'x'+Math.round(t.h)).join(','));
   return out});ok(r.length===0,`${nm} ${h}點 王子 ${r.join('；')}`);
  if(nm==='SE'&&h===10)await page.screenshot({path:__dirname+'/shots/t_se_day_prince.jpg',type:'jpeg',quality:80});
  await ctx.close()}
 // 4. 選主角畫面（還沒選過）
 {const {ctx,page}=await L.open(b,{ver:'app',owned:['full'],save:sv('princess')});await page.evaluate(()=>{const P=window.__ev('window.PROF');P.kids[0].chosen=0;window.__H28H=10;document.querySelectorAll('.overlay').forEach(o=>o.remove());window.__ev('S.lite=false');document.body.classList.remove('lite');window.__ev('SCREENS.title()')});await page.waitForTimeout(1500);
  await page.screenshot({path:__dirname+'/shots/t_choose_day.jpg',type:'jpeg',quality:80});console.log('選主角畫面截圖 shots/t_choose_day.jpg overlay='+await page.evaluate(()=>[...document.querySelectorAll('.overlay')].map(o=>o.className).join(',')));await ctx.close()}
 await b.close();console.log(bad?`有 ${bad} 項沒過`:'全部通過')})();
