// 回歸抽測（獨立審查）：第 1、21、41、55 章各一關到過關獎勵；遊樂園四區各開一個；家長專區；console
const {L,ok,res,mk}=require('./h.js');
const VP=process.env.VP==='phone'?{width:390,height:844}:{width:1180,height:820};
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,vp:VP,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500}),v2:{gateTour:1,s3pw:1}});
 const {ev,w,until,playStage}=mk(page);
 await ev(`(()=>{try{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0}catch(e){}const _l=levelDone;levelDone=function(){window.__ld=(window.__ld||0)+1;return _l.apply(this,arguments)}})()`);
 for(const [c,lv] of (process.env.SKIPCH?[]:[[0,2],[20,2],[40,2],[54,2]])){const n0=errs.length;
  await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
  await ev(`(()=>{window.__ld=0;going=false;S.pmode=null;setCh(${c});go('map')})()`);await w(1500);
  await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
  await ev(`(()=>{going=false;startLevel(${lv})})()`);
  await until(`S.screen==='stage'`,6000);
  const r=await playStage(120000,`window.__ld>0`);
  await w(3000);
  const after=await ev(`JSON.stringify({scr:S.screen,ld:window.__ld,ov:[...document.querySelectorAll('.overlay')].map(o=>(o.querySelector('h2')||o).textContent.trim().slice(0,30))})`);
  ok(r.stop&&errs.length===n0,`第 ${c+1} 章第 ${lv+1} 關玩到過關 ${JSON.stringify(r)} ${after}`);
  if(c===40)await page.screenshot({path:__dirname+`/reg_ch41_reward.jpg`,type:'jpeg',quality:70});
  // 點掉獎勵卡
  for(let k=0;k<6;k++){const any=await page.evaluate(()=>{const o=[...document.querySelectorAll('.overlay')].pop();if(!o)return false;const bt=o.querySelector('button.btn,button');if(bt)bt.click();return true});if(!any)break;await w(1500)}
 }
 // 遊樂園四區
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await ev(`(()=>{going=false;go('park')})()`);await w(2000);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 const zones=await page.evaluate(()=>[...document.querySelectorAll('.gzt[data-z]')].map(t=>t.dataset.z));console.log('zones',zones);
 for(const z of zones){const n0=errs.length;
  await ev(`(()=>{going=false;go('park')})()`);await w(1500);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
  await page.evaluate(z=>{const t=document.querySelector(`.gzt[data-z="${z}"]`);t&&t.click()},z);await w(1000);
  const cards=await page.evaluate(z=>[...document.querySelectorAll('.pcard')].filter(c=>!c.classList.contains('gzoff')&&c.offsetParent).map(c=>c.dataset.k||c.textContent.trim().slice(0,6)),z);
  const pickK={home:'bath24',story:'coloring',games:'puzzle9',practice:null}[z];
  const k=(pickK&&cards.includes(pickK))?pickK:cards.filter(x=>!/visit25|pcbox25/.test(x))[z==='home'?0:1]||cards[0];
  for(let t=0;t<2;t++){if(await ev('S.screen')!=='park')break;await page.evaluate(k=>{const c=[...document.querySelectorAll('.pcard')].find(c=>!c.classList.contains('gzoff')&&c.offsetParent&&(c.dataset.k||c.textContent.trim().slice(0,6))===k);c&&c.click()},k);await w(900)}
  await w(1500);
  const ovs=await page.evaluate(()=>[...document.querySelectorAll('.overlay')].map(o=>o.className+':'+o.textContent.trim().slice(0,40)));if(ovs.length)console.log('  overlays',JSON.stringify(ovs));
  await page.evaluate(()=>{const o=[...document.querySelectorAll('.overlay')].pop();const b=o&&o.querySelector('button.btn');b&&b.click()});await w(1500);
  const scr=await ev('S.screen');
  ok(scr!=='park'&&errs.length===n0,`遊樂園「${z}」區開 ${k} → ${scr} （卡：${cards.join(',')}）`);
 }
 // 家長專區
 await ev(`(()=>{going=false;go('title')})()`);await w(1500);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 const pp=await ev(`(()=>{try{parentPanel();const c=[...document.querySelectorAll('.overlay')].pop();return {n19:c.querySelectorAll('[data-p19n]').length,txt:c.textContent.replace(/\\s+/g,' ').slice(0,400)}}catch(e){return {err:e.message}}})()`);
 ok(pp&&!pp.err&&pp.n19===3,'家長專區開得起來、有 1／3／5 關 '+JSON.stringify(pp).slice(0,500));
 await w(800);await page.screenshot({path:__dirname+`/reg_parent${VP.width<500?'_ph':''}.jpg`,type:'jpeg',quality:70,fullPage:false});
 const e=errs.filter(e=>!/promo\.json|ERR_TUNNEL|favicon/.test(e));ok(!e.length,'console 沒有錯誤 '+JSON.stringify(e.slice(0,8)));
 console.log('SUMMARY reg',res.filter(x=>x[0]).length+'/'+res.length);
 await b.close()})();
