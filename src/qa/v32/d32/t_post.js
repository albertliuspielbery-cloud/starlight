// 小小郵差「寄我的畫」＋隔天朋友來（flock /tmp/pw.lock）
const L=require('../../s7/lib.js');const path=require('path');
const VP={ipad:{width:1180,height:820},phone:{width:390,height:844},land:{width:844,height:390}};
const shot=(page,n)=>page.screenshot({path:path.join(__dirname,n+'.jpg'),type:'jpeg',quality:78});
(async()=>{const b=await L.chromium.launch();const errs=[];const w=process.argv[2]||'ipad';const vp=VP[w];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],vp,save:L.save40('princess',{chDone:65,progs:Array(65).fill(10)}),errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);
 // 畫冊放一張畫、明信片盒放兩位見過的客人
 await ev(`(async()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,600,600);x.fillStyle='#FFB3CF';x.beginPath();x.arc(300,300,180,0,7);x.fill();x.fillStyle='#7FC8FF';x.fillRect(80,420,440,90);x.fillStyle='#FFD24D';x.beginPath();x.arc(450,140,60,0,7);x.fill();
  const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));await ADB.put({id:Date.now()-5000,pic:0,name:'小花',blob:bl});
  x.fillStyle='#9BE07A';x.fillRect(0,0,600,250);const b2=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));await ADB.put({id:Date.now(),pic:1,name:'草地',blob:b2});
  const g=G25.st();g.box=[{ch:3,day:'2026-12-18'},{ch:12,day:'2026-12-20'},{ch:20,day:'2026-12-21'}];save2()})()`);
 await page.waitForTimeout(500);
 await ev("S.from='park';go('postgame')");await page.waitForSelector('.pm32opt',{timeout:8000});await page.waitForTimeout(400);
 await page.click('.pm32opt');await page.waitForTimeout(300);await shot(page,`pm_menu_${w}`);
 await page.click('#gc9go');await page.waitForSelector('.pm32pi');await page.waitForTimeout(500);await shot(page,`pm_pick_${w}`);
 await page.click('#pm32next');await page.waitForSelector('.pm32fi');await page.waitForTimeout(500);await shot(page,`pm_who_${w}`);
 await page.click('.pm32fi:nth-child(2)');const tg=Date.now();await page.click('#pm32next');
 await page.waitForSelector('#pphouses',{timeout:15000});await page.waitForFunction(()=>[...document.querySelectorAll('.pph')].some(x=>!x.disabled),null,{timeout:15000});console.log('按出發到可以送第一封',Date.now()-tg,'ms','封數',await page.evaluate(()=>document.querySelectorAll('#ppnotes i').length));
 let wrongDone=0,t0=Date.now(),mineAt=0;
 while(Date.now()-t0<200000){await page.waitForTimeout(300);
  const s=await page.evaluate(()=>{const L=document.getElementById('ppletter');const on=document.querySelectorAll('#ppnotes i.on').length;const n=document.querySelectorAll('#ppnotes i').length;
   return {end:!!(document.getElementById('ppagain')&&document.getElementById('ppagain').offsetParent),k:L&&L.dataset.k,vis:L&&L.style.visibility!=='hidden',last:on===n-1,en:[...document.querySelectorAll('.pph')].some(x=>!x.disabled),side:!!document.querySelector('.pm32side'),cu:!!document.querySelector('.pm32cu')}});
  if(s.end)break;
  if(s.cu){console.log('近景出現',((Date.now()-tg)/1000).toFixed(1)+'s');await page.waitForTimeout(900);await shot(page,`pm_cu1_${w}`);await page.waitForTimeout(1800);await shot(page,`pm_cu2_${w}`);await page.waitForTimeout(2500);await page.click('.pm32cf');await page.waitForTimeout(500);await page.click('.pm32cf');await page.waitForTimeout(650);await shot(page,`pm_cu3_${w}`);await page.waitForTimeout(1500);await page.click('.pm32cf');await page.click('.pm32cp');await page.waitForTimeout(1200);{const r=await page.evaluate(()=>{const b=document.querySelector('.pm32cg'),q=b.getBoundingClientRect(),c=getComputedStyle(b);return [q.left+q.width/2,q.top+q.height/2,c.animationName,c.transform,Math.round(q.height)]});console.log('繼續鈕',JSON.stringify(r));await page.mouse.click(r[0],r[1])}await page.waitForTimeout(500);continue}
  if(!s.en||!s.vis)continue;
  if(s.last&&s.side){if(!mineAt){mineAt=1;console.log('輪到她的畫',((Date.now()-tg)/1000).toFixed(1)+'s')}if(!wrongDone){await page.waitForTimeout(700);await shot(page,`pm_last_${w}`);const other=await page.evaluate(k=>{const x=[...document.querySelectorAll('.pph')].find(b=>b.dataset.k!==k);return x?x.dataset.k:null},s.k);
   if(other!=null){await page.click(`.pph[data-k="${other}"]`);wrongDone=1;await page.waitForTimeout(600);continue}}}
  await page.click(`.pph[data-k="${s.k}"]`).catch(()=>{});await page.waitForTimeout(700)}
 console.log('一局',((Date.now()-tg)/1000).toFixed(0)+'s');await page.waitForTimeout(1500);await shot(page,`pm_end_${w}`);
 console.log('pm32',await ev("JSON.stringify(Object.assign({},V2.pm32,{q:V2.pm32.q.map(x=>Object.assign({},x,{th:x.th.length}))}))"));
 // 再寄一次：念「明天再寄」
 await page.click('#ppagain');await page.waitForSelector('.pm32opt',{timeout:8000});await page.click('.pm32opt');await page.click('#gc9go');await page.waitForTimeout(600);
 console.log('once badge',await page.evaluate(()=>!!document.querySelector('.pm32tmr')&&!document.querySelector('.pm32pick')));
 // 隔天
 await ev("V2.pm32.q.forEach(x=>x.day='2026-12-21');V2.pm32.sent='2026-12-21';save2();go('park')");await page.waitForTimeout(1500);
 await ev("try{if(window.__gate&&__gate.show)__gate.show('home')}catch(e){}");await page.waitForTimeout(800);
 console.log('park card',await page.evaluate(()=>!!document.querySelector('.pcard[data-k="pm32visit"]')));
 await page.evaluate(()=>{const c=document.querySelector('.pcard[data-k="pm32visit"]');if(c)c.scrollIntoView()});await shot(page,`pm_park_${w}`);
 await ev("S.from='park';go('pm32visit')");const tv=Date.now();await page.waitForTimeout(1300);await shot(page,`pm_v1_${w}`);
 await page.waitForFunction(()=>{const c=document.getElementById('pm32cd');return c&&!c.hidden},null,{timeout:8000});console.log('可以動手貼',Date.now()-tv,'ms');await page.waitForTimeout(900);await shot(page,`pm_v2_${w}`);
 const c=await page.evaluate(()=>{const f=e=>{const r=document.getElementById(e).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};return [f('pm32cd'),f('pm32tg')]});
 // 先放錯地方（回到原位），再拖到圓圈
 await page.mouse.move(...c[0]);await page.mouse.down();await page.mouse.move(c[0][0]+40,c[0][1]+30,{steps:6});await page.mouse.up();await page.waitForTimeout(2200);console.log('放錯會回來',await page.evaluate(()=>!document.getElementById('pm32cd').classList.contains('on')&&document.querySelector('.pm32vt').textContent));
 const c2=await page.evaluate(()=>{const r=document.getElementById('pm32cd').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});
 await page.mouse.move(...c2);await page.mouse.down();await page.mouse.move(...c[1],{steps:14});await shot(page,`pm_v3_${w}`);await page.mouse.up();await page.waitForTimeout(1500);await shot(page,`pm_v4_${w}`);
 await page.waitForSelector('#pm32gift',{timeout:12000});{const r=await page.evaluate(()=>{const q=document.getElementById('pm32gift').getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]});await page.mouse.click(...r)}await page.waitForTimeout(900);await shot(page,`pm_v5_${w}`);
 console.log('來訪',((Date.now()-tv)/1000).toFixed(0)+'s');if(w==='ipad')await page.waitForTimeout(5000);await page.click('#pm32thx');await page.waitForTimeout(900);console.log('回到',await ev('S.screen'));
 console.log('after',await ev("JSON.stringify({vd:V2.pm32.vd,q:V2.pm32.q.length,stamp:KEEP29.list('stamp').map(x=>x.id)})"));
 if(process.env.VOICE){const V=await L.voiceDump(page);const bad=[...new Set(V.said.filter(x=>!x.ok).map(x=>x.t))];console.log('TTS',V.tts.length,'said',V.said.length,'還沒錄',bad.length)}
 await ctx.close();console.log('errs',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)));await b.close()})();
