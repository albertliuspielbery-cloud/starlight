// iPhone 390×844 最後驗：浴室開始卡、洗手搓手、睡衣、小廚師選單（2026-12-03 星光工作室）
const L=require('../../s7/lib.js');const OUT=__dirname+'/';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero:'prince',owned:['full'],save:L.save40('prince',{chDone:55,progs:Array(55).fill(10)}),errs,vp:{width:390,height:844}});
 await page.emulateMedia({reducedMotion:'reduce'});const ev=(f,a)=>page.evaluate(f,a);const W=ms=>page.waitForTimeout(ms);const shots=[];
 const snap=async n=>{const p=OUT+'ph_'+n+'.jpg';await page.screenshot({path:p,type:'jpeg',quality:70});shots.push(p)};
 const over=async()=>ev(()=>{const r=[];document.querySelectorAll('button').forEach(b=>{const q=b.getBoundingClientRect();if(q.width&&(q.right>innerWidth+1||q.bottom>innerHeight+1||q.left<-1))r.push((b.id||b.className)+':'+Math.round(q.right)+','+Math.round(q.bottom))});return r.join(' ')});
 await ev(()=>__ev("go('bath24')"));await W(1200);await L.closeOverlays(page);await snap('bath_menu');console.log('menu 超出',await over());
 await page.click('#bt24opts .g26o[data-k="wash"]');await page.click('#bt24go');await W(800);
 await ev(()=>window.__G26B.h.down({x:236,y:204}));await W(900);await ev(()=>window.__G26B.h.down({x:262,y:330}));await W(2600);await ev(()=>{const h=window.__G26B.h;if(h&&h.up)h.up()});await W(1500);
 await ev(()=>{const h=window.__G26B.h;if(h&&h.down)h.down({x:394,y:206})});await W(900);await ev(()=>{const h=window.__G26B.h;h.down({x:220,y:300});for(let i=0;i<10;i++)h.move({x:220+(i%2)*80,y:300})});await W(400);await snap('wash_rub');console.log('rub 超出',await over());
 const sz=await ev(()=>{const r=document.querySelector('.g26r').getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)});console.log('七字訣格',sz);
 await ev(()=>{__ev("SCREENS.bath24()")});await W(800);await page.click('#bt24opts .g26o[data-k="bed"]');await page.click('#bt24go');await page.waitForSelector('.g26pj');await W(400);await snap('bed_pj');console.log('pj 超出',await over());
 await ev(()=>__ev("go('chef5')"));await W(1000);await L.closeOverlays(page);await snap('chef_menu');console.log('chef 超出',await over());
 const minFont=await ev(()=>{let m=99;document.querySelectorAll('.ch5opt b,.ch5opt small,.bt24opt b').forEach(e=>{const f=parseFloat(getComputedStyle(e).fontSize);if(f<m)m=f});return m});console.log('最小字',minFont);
 console.log('errs',errs.filter(e=>!/promo\.json|Failed to load resource/.test(e)).join('\n')||'none');await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
