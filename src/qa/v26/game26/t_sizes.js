// 其他尺寸：開始卡、搓手、睡衣、小廚師選單有沒有超出畫面（2026-12-03 星光工作室）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();for(const vp of [{width:1180,height:820},{width:844,height:390},{width:375,height:667}]){const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10)}),errs,vp});await page.emulateMedia({reducedMotion:'reduce'});
 const ev=(f,a)=>page.evaluate(f,a);const W=ms=>page.waitForTimeout(ms);
 const over=async()=>ev(()=>{const r=[];document.querySelectorAll('button,.g26r').forEach(b=>{const q=b.getBoundingClientRect();if(q.width&&getComputedStyle(b).visibility!=='hidden'&&(q.right>innerWidth+1||q.bottom>innerHeight+1||q.left<-1))r.push((b.id||b.className).slice(0,20))});return r.join(' ')||'ok'});
 const res=[];await ev(()=>__ev("go('bath24')"));await W(1000);await L.closeOverlays(page);res.push('menu:'+await over());
 await page.click('#bt24opts .g26o[data-k="wash"]');await page.click('#bt24go');await W(700);
 await ev(()=>window.__G26B.h.down({x:236,y:204}));await W(700);await ev(()=>window.__G26B.h.down({x:262,y:330}));await W(2700);await ev(()=>{const h=window.__G26B.h;if(h&&h.up)h.up()});await W(1500);
 await ev(()=>{const h=window.__G26B.h;if(h&&h.down)h.down({x:394,y:206})});await W(900);res.push('rub:'+await over());
 await ev(()=>__ev("SCREENS.bath24()"));await W(600);await page.click('#bt24opts .g26o[data-k="bed"]');await page.click('#bt24go');await page.waitForSelector('.g26pj');res.push('pj:'+await over());
 await ev(()=>__ev("go('chef5')"));await W(900);await L.closeOverlays(page);res.push('chef:'+await over());
 if(vp.width===844)await page.screenshot({path:__dirname+'/land_chef.jpg',type:'jpeg',quality:60});
 console.log(vp.width+'x'+vp.height,res.join(' | '),errs.filter(e=>!/promo\.json|Failed to load/.test(e)).length?'ERR':'');await ctx.close()}
 await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
