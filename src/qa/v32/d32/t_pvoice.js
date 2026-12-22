process.env.VOICE='1';
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:65,progs:Array(65).fill(10)}),errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);
 await ev(`(async()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.fillStyle='#FFB3CF';x.fillRect(0,0,600,600);const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));await ADB.put({id:Date.now(),pic:0,name:'小花',blob:bl});G25.st().box=[{ch:12,day:'2026-12-20'}];save2()})()`);
 await ev("S.from='park';go('postgame')");await page.waitForSelector('.pm32opt',{timeout:8000});await page.click('.pm32opt');await page.click('#gc9go');await page.waitForSelector('.pm32pi');await page.click('#pm32next');await page.waitForSelector('.pm32fi');await page.click('#pm32next');
 await page.waitForSelector('#pphouses',{timeout:20000});let t0=Date.now(),last='';
 while(Date.now()-t0<300000){await page.waitForTimeout(400);const s=await page.evaluate(()=>{const L=document.getElementById('ppletter');return {end:!!(document.getElementById('ppagain')&&document.getElementById('ppagain').offsetParent),wet:!!document.querySelector('.gc9wet'),mb:!!document.querySelector('.gc9mbox'),k:L&&L.dataset.k,vis:L&&L.style.visibility!=='hidden',en:[...document.querySelectorAll('.pph')].filter(x=>!x.disabled).length,on:document.querySelectorAll('#ppnotes i.on').length,side:!!document.querySelector('.pm32side'),lk:document.body.classList.contains('pk96-wait'),miss:__PM32.PM.miss}});
  const j=JSON.stringify(s);if(j!==last){console.log(((Date.now()-t0)/1000).toFixed(1),j);last=j}
  if(s.end)break;if(s.wet){await page.click('#ppletter').catch(()=>{});continue}if(s.mb){await page.click('.gc9mbox').catch(()=>{});continue}if(!s.en||!s.vis||s.lk)continue;
  await page.click(`.pph[data-k="${s.k}"]`).catch(e=>console.log('clickfail'));await page.waitForTimeout(900)}
 await ctx.close();console.log('errs',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)));await b.close()})();
