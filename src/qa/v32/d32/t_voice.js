// 語音檢查（VOICE=1）：三個新玩法各走一遍，確認沒有裝置語音（TTS），列出還沒錄音的句子（flock /tmp/pw.lock）
process.env.VOICE='1';
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:65,progs:Array(65).fill(10)}),errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);
 // 1. 地球儀
 await ev("S.from='park';go('globe8')");await page.waitForTimeout(3000);await page.click('#gl8find');await page.click('.gl32m[data-m="animal"]');await page.click('#gl8go');await page.waitForTimeout(2500);const st=await page.$('.gl32star');if(st)await st.click().catch(()=>{});
 for(let i=0;i<4;i++){await page.waitForFunction(()=>{const p=document.querySelector('.gl32pick:not([hidden]) .gl32pb');if(p){p.click();return false}return __GL32.st()&&__GL32.st().cur&&!__GL32.st().busy},null,{timeout:30000,polling:400});await page.waitForTimeout(300);
  await page.evaluate(([i])=>{const g=__gl8,A=__GL32.st();const H={an:[0,-75],arc:[0,84],af:[20,4],sa:[-60,-16],na:[-100,45],as:[95,40],tw:[121,23.7],au:[134,-25],nz:[172,-41]};const h=A.cur.home;let c=i===0?[-150,0]:H[h];g.panTo(c[0],i===0?0:h==='an'?-60:h==='arc'?62:c[1],0);const p=g.proj(c[0],c[1]);g.tap(p.X,p.Y)},[i]);await page.waitForTimeout(800)}
 await page.waitForFunction(()=>!__GL32.st(),null,{timeout:40000}).catch(()=>console.log('globe end wait timeout'));
 // 2. 郵差
 await ev(`(async()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');x.fillStyle='#FFB3CF';x.fillRect(0,0,600,600);const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));await ADB.put({id:Date.now(),pic:0,name:'小花',blob:bl});G25.st().box=[{ch:12,day:'2026-12-20'}];save2()})()`);
 await ev("S.from='park';go('postgame')");await page.waitForSelector('.pm32opt',{timeout:8000});await page.click('.pm32opt');await page.click('#gc9go');await page.waitForSelector('.pm32pi');await page.click('#pm32next');await page.waitForSelector('.pm32fi');await page.click('#pm32next');
 await page.waitForSelector('#pphouses',{timeout:20000});let t0=Date.now(),wrongDone=0;
 while(Date.now()-t0<400000){await page.waitForTimeout(400);const s=await page.evaluate(()=>{const L=document.getElementById('ppletter');return {end:!!(document.getElementById('ppagain')&&document.getElementById('ppagain').offsetParent),wet:!!document.querySelector('.gc9wet'),mb:!!document.querySelector('.gc9mbox'),k:L&&L.dataset.k,vis:L&&L.style.visibility!=='hidden',en:[...document.querySelectorAll('.pph')].some(x=>!x.disabled),on:document.querySelectorAll('#ppnotes i.on').length,side:!!document.querySelector('.pm32side')}});
  if(s.end)break;if(s.wet){await page.click('#ppletter').catch(()=>{});continue}if(s.mb){await page.click('.gc9mbox').catch(()=>{});continue}if(!s.en||!s.vis)continue;
  if(s.on===5&&s.side&&!wrongDone){wrongDone=1;const o=await page.evaluate(k=>{const x=[...document.querySelectorAll('.pph')].find(b=>b.dataset.k!==k);return x&&x.dataset.k},s.k);if(o!=null){await page.click(`.pph[data-k="${o}"]`);await page.waitForTimeout(2500);continue}}
  await page.click(`.pph[data-k="${s.k}"]`).catch(()=>{});await page.waitForTimeout(900)}
 console.log('pp loop',Date.now()-t0);await page.waitForTimeout(6000);
 await page.click('#ppagain');await page.waitForSelector('.pm32opt',{timeout:8000});await page.click('.pm32opt');await page.click('#gc9go');await page.waitForTimeout(2500);
 await ev("V2.pm32.q.forEach(x=>x.day='2026-12-21');V2.pm32.sent='2026-12-21';save2();S.from='park';go('pm32visit')");await page.waitForTimeout(4000);
 for(const sel of ['#pm32vp .pm32vbt button','#pm32vp .pm32vbt button','#pm32pok','#pm32gift','#pm32thx']){await page.click(sel).catch(e=>console.log('click',sel));await page.waitForTimeout(3500)}
 // 3. 回收
 await ev("S.from='park';GC29.goRC=1;GC29.v.recyclesort='park';go('recyclesort')");await page.waitForTimeout(2500);
 await ev("overlay(screen,`<div class=\"card\"><h2>回收分類完成了！</h2><div class=\"row\"><button class=\"btn\" id=\"ragain\">再玩一次</button></div></div>`)");await page.waitForTimeout(9000);
 await ev("V2.rc32={m:{box:4,bottle:2,roll:2},n:1};V2.farm=Object.assign(V2.farm||{},{sill:['sun']});save2();S.from='park';go('craft23')");await page.waitForTimeout(1500);
 await page.click('.rc32opt');await page.waitForTimeout(2500);await page.click('.rc32mat[data-m="bottle"]');await page.waitForTimeout(3000);await page.click('.rc32mat[data-m="box"]');await page.waitForTimeout(3000);await page.click('.rc32mat[data-m="roll"]');await page.waitForTimeout(3000);
 await page.click('.rc32work[data-w="vase"]');await page.waitForTimeout(2500);
 const pt=async(x,y)=>page.evaluate(([x,y])=>{const s=document.getElementById('rc32svg');const r=s.getBoundingClientRect();return [r.left+x*r.width/200,r.top+y*r.height/200]},[x,y]);
 const c=await pt(100,120);await page.mouse.move(c[0],c[1]);await page.mouse.down();for(let i=0;i<40;i++){const p=await pt(75+(i%2)*50,70+i*2.5);await page.mouse.move(p[0],p[1],{steps:3})}await page.mouse.up();
 await page.waitForFunction(()=>__RC32.M().step===1,null,{timeout:8000});await page.waitForTimeout(2500);await page.click('#rc32ask');await page.waitForFunction(()=>__RC32.M().step===2,null,{timeout:12000});await page.waitForTimeout(2500);
 await page.click('#rc32next');await page.waitForTimeout(2500);await page.click('.rc32fpick[data-f="sun"]');await page.waitForTimeout(2500);await page.click('#rc32next');await page.waitForSelector('#rc32room');await page.waitForTimeout(4000);await page.click('#rc32room');await page.waitForTimeout(3000);
 await page.click('#rc32again');await page.waitForTimeout(1500);await page.click('.rc32opt');await page.waitForTimeout(1500);await page.click('.rc32work[data-w="roll"]');await page.waitForTimeout(2500);await page.click('#rc32next');await page.waitForTimeout(2500);await page.click('#rc32ask');await page.waitForFunction(()=>__RC32.M().step===2,null,{timeout:12000});await page.waitForTimeout(2000);await page.click('#rc32next');await page.waitForTimeout(2500);
 const V=await L.voiceDump(page);
 const mine=V.said.filter(x=>/^(gl|pm|rc|craft23|globe8|postgame|recyclesort|pm32visit)/.test(x.w)||true);
 const bad=[...new Set(V.said.filter(x=>!x.ok).map(x=>x.t))];
 console.log('TTS',V.tts.length,JSON.stringify(V.tts.slice(0,5)));
 console.log('said',V.said.length,'ok',V.said.filter(x=>x.ok).length,'未錄音',bad.length);console.log(bad.join('\n'));
 await ctx.close();console.log('errs',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)));await b.close()})();
