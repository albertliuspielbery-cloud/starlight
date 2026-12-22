// 第 8、9 項：窗外只放戶外、縮圖速度、晚上顏色；挪位置前後、挪完反應（node t_win4.js ipad|phone|land）
const L=require('../../s7/lib.js');const path=require('path');
const VP={ipad:{width:1180,height:820},phone:{width:390,height:844},land:{width:844,height:390}};const w=process.argv[2]||'ipad';
const shot=(page,n)=>page.screenshot({path:path.join(__dirname,n+'_'+w+'.jpg'),type:'jpeg',quality:82});
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],vp:VP[w],save:L.save40('princess',{chDone:70,progs:Array(70).fill(10)}),v2:{win9_princess:'night70'},errs});
 await page.evaluate(()=>{const e=new Date();e.setHours(10,0,0);window.__rtNow=e.getTime()});const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);await page.evaluate(()=>{__ev("S.lite=false;S.liteUser=true");document.body.classList.remove('lite')});
 const enter=async(ms)=>{for(let k=0;k<6;k++){await ev("S.from='park';go('room')");await W(1300);if(await ev('S.screen')==='room'&&await page.$('.hm32btn'))break}await W(ms||0);await clean()};
 const clean=()=>page.evaluate(()=>document.querySelectorAll('#screen .overlay').forEach(o=>o.remove()));
 await ev("S.from='park';go('room')");await W(1500);await clean();console.log('舊存檔選了臥室（室內）→ 現在用的',JSON.stringify(await page.evaluate(()=>__WIN9.cur())),'窗戶圖',await page.evaluate(()=>!!document.querySelector('image.win9img')));
 await W(w==='ipad'?6000:3000);
 const open=async()=>{for(let k=0;k<6;k++){await clean();await page.evaluate(()=>{const h=document.querySelector('.rscene2 .rmhit[data-k="win"]');window.__o0=performance.now();h&&h.click()});if(await page.waitForSelector('.win9card',{timeout:1500}).then(()=>1,()=>0))return 1}return 0};
 await open();await page.evaluate(()=>new Promise(r=>{const o=[];const G=document.querySelector('.win9g').getBoundingClientRect();const vis=()=>[...document.querySelectorAll('.win9t:not(.lock)')].filter(t=>{const q=t.getBoundingClientRect();return q.top<G.bottom-10&&q.bottom>G.top&&q.left<G.right-10});const V=vis();let d=0;const iv=setInterval(()=>{const n=V.filter(t=>t.classList.contains('ready')).length;const all=document.querySelectorAll('.win9t.ready').length;const t=Math.round(performance.now()-__o0);if(!d&&n===V.length){d=1;o.push(`看得到的 ${V.length} 張都好 @${t}ms`)}if(t>9000){clearInterval(iv);o.push(`9 秒時 全部 ${all}/${document.querySelectorAll('.win9t:not(.lock)').length}`);window.__r=o.join('；');r()}},60)}));
 console.log('縮圖',await page.evaluate(()=>__r));console.log('排',await page.evaluate(()=>[...document.querySelectorAll('.hm32sea')].map(x=>x.querySelector('.hm32sl').textContent+x.querySelectorAll('.win9t').length).join(' ')));await shot(page,'w4_pick');
 const k=await page.evaluate(()=>{const t=document.querySelector('.win9t[data-k="garden63"]')||document.querySelectorAll('.win9t:not(.lock)')[1];t.click();return t.dataset.k});await W(3800);await clean();await W(300);await shot(page,'w4_day');
 // 晚上
 const has=await page.evaluate(()=>{const e=new Date();e.setHours(21,0,0);window.__rtNow=e.getTime();return __ev("rtSlot()")});await ev("go('park')");await W(800);await enter(2600);await W(400);console.log('晚上',has,k,'窗戶裡',await page.evaluate(()=>(document.querySelector('.hm32life')||{dataset:{}}).dataset.m));await shot(page,'w4_night');
 await page.evaluate(()=>{const e=new Date();e.setHours(10,0,0);window.__rtNow=e.getTime()});await ev("go('park')");await W(600);await enter(800);
 // 挪位置：小熊放到主角前面、後面
 await page.click('.hm32btn');await W(500);const ctr=()=>page.evaluate(()=>{const it=__HM32.items('room');const i=it.findIndex(x=>x.key==='toy');const r=document.querySelectorAll('.hm32h')[i].getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});
 const u2c=(x,y)=>page.evaluate(([x,y])=>{const M=document.querySelector('.rscene2>svg.bg').getScreenCTM();return [M.a*x+M.e,M.d*y+M.f]},[x,y]);
 const z=()=>page.evaluate(()=>['.rpr','.rpet','.rtoy'].map(s=>s+getComputedStyle(document.querySelector('.rscene2>'+s)).zIndex).join(' '));
 const drag=async(bb)=>{const a=await ctr();await page.mouse.move(...a);await page.mouse.down();for(let i=1;i<=12;i++)await page.mouse.move(a[0]+(bb[0]-a[0])*i/12,a[1]+(bb[1]-a[1])*i/12);await page.mouse.up()};
 const px=await page.evaluate(()=>{const r=document.querySelector('.rscene2>.rpr').getBoundingClientRect(),M=document.querySelector('.rscene2>svg.bg').getScreenCTM();return (r.left+r.width/2-M.e)/M.a});
 await drag(await u2c(px+6,372));await W(1300);await shot(page,'w4_front');console.log('小熊放主角前面',await z(),'寵物',await page.evaluate(()=>document.querySelector('.rscene2>.rpet').style.left));await W(2600);
 await drag(await u2c(px+40,300));await W(3600);await shot(page,'w4_back');console.log('小熊放主角後面',await z());
 await drag(await u2c(px+6,372));await W(400);await page.click('.hm32ok');await W(3600);console.log('放好了以後',await z());await shot(page,'w4_ok');await ev("go('park')");await W(700);await enter(600);console.log('重新進房間',await z());
 if(process.env.VOICE){const V=await L.voiceDump(page);console.log('TTS',V.tts.length)}
 await ctx.close();console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))));await b.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
