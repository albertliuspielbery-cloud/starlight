// 小小郵差「寄我的畫」＋隔天朋友來（flock /tmp/pw.lock）
const L=require('./lib.js');const path=require('path');
const VP={ipad:{width:1180,height:820},phone:{width:390,height:844},land:{width:844,height:390}};
const shot=(page,n)=>page.screenshot({path:path.join(__dirname,'shots',n+'.jpg'),type:'jpeg',quality:78});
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
 await page.click('.pm32fi:nth-child(2)');await page.click('#pm32next');
 await page.waitForSelector('#pphouses',{timeout:15000});
 let lastShot=0,wrongDone=0,t0=Date.now();
 while(Date.now()-t0<300000){await page.waitForTimeout(350);
  const s=await page.evaluate(()=>{const L=document.getElementById('ppletter');const on=document.querySelectorAll('#ppnotes i.on').length;
   return {end:!!(document.getElementById('ppagain')&&document.getElementById('ppagain').offsetParent),wet:!!document.querySelector('.gc9wet'),mb:!!document.querySelector('.gc9mbox'),k:L&&L.dataset.k,vis:L&&L.style.visibility!=='hidden',on,
    en:[...document.querySelectorAll('.pph')].some(x=>!x.disabled),side:!!document.querySelector('.pm32side'),door:!!document.querySelector('.pm32door')}});
  if(s.end)break;
  if(s.door&&lastShot<2){await page.waitForTimeout(600);await shot(page,`pm_door_${w}`);lastShot=2;continue}
  if(s.wet){await page.click('#ppletter').catch(()=>{});continue}
  if(s.mb){await page.click('.gc9mbox').catch(()=>{});continue}
  if(!s.en||!s.vis)continue;
  if(s.on===5&&s.side&&!wrongDone){await page.waitForTimeout(700);await shot(page,`pm_last_${w}`);const other=await page.evaluate(k=>{const x=[...document.querySelectorAll('.pph')].find(b=>b.dataset.k!==k);return x?x.dataset.k:null},s.k);
   if(other!=null){await page.click(`.pph[data-k="${other}"]`);wrongDone=1;await page.waitForTimeout(600);continue}}
  await page.click(`.pph[data-k="${s.k}"]`).catch(()=>{});if(s.on===5&&lastShot<2){const ok=await page.waitForSelector('.pm32door',{timeout:6000}).then(()=>1,()=>0);if(ok){await page.waitForTimeout(1200);await shot(page,`pm_door_${w}`);lastShot=2}}await page.waitForTimeout(800)}
 await page.waitForTimeout(1500);await shot(page,`pm_end_${w}`);
 console.log('pm32',await ev("JSON.stringify(Object.assign({},V2.pm32,{q:V2.pm32.q.map(x=>Object.assign({},x,{th:x.th.length}))}))"));
 // 再寄一次：念「明天再寄」
 await page.click('#ppagain');await page.waitForSelector('.pm32opt',{timeout:8000});await page.click('.pm32opt');await page.click('#gc9go');await page.waitForTimeout(600);
 console.log('once badge',await page.evaluate(()=>!!document.querySelector('.pm32tmr')&&!document.querySelector('.pm32pick')));
 // 隔天
 await ev("V2.pm32.q.forEach(x=>x.day='2026-12-21');V2.pm32.sent='2026-12-21';save2();go('park')");await page.waitForTimeout(1500);
 await ev("try{if(window.__gate&&__gate.show)__gate.show('home')}catch(e){}");await page.waitForTimeout(800);
 console.log('park card',await page.evaluate(()=>!!document.querySelector('.pcard[data-k="pm32visit"]')));
 await page.evaluate(()=>{const c=document.querySelector('.pcard[data-k="pm32visit"]');if(c)c.scrollIntoView()});await shot(page,`pm_park_${w}`);
 await ev("S.from='park';go('pm32visit')");await page.waitForTimeout(1800);await shot(page,`pm_v1_${w}`);
 const nxt=async(n)=>{await page.click('#pm32vp .pm32vbt button');await page.waitForTimeout(1200);if(n)await shot(page,n)};
 await nxt(`pm_v2_${w}`);await nxt(`pm_v3_${w}`);
 await page.click('#pm32pok');await page.waitForTimeout(800);await shot(page,`pm_v4_${w}`);
 await page.click('#pm32gift');await page.waitForTimeout(900);await shot(page,`pm_v5_${w}`);
 await page.click('#pm32thx');await page.waitForTimeout(800);await shot(page,`pm_v6_${w}`);
 console.log('after',await ev("JSON.stringify({vd:V2.pm32.vd,q:V2.pm32.q.length,stamp:KEEP29.list('stamp').map(x=>x.id)})"));
 await ctx.close();console.log('errs',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)));await b.close()})();
