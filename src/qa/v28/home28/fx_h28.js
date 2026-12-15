// HOME28 星光彩蛋測試（2026-12-05 星光工作室）：點天空、連點 5 下愛心、彩虹流星、尖塔星、按鈕照常、玩過了
const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{console.log((c?'OK  ':'FAIL')+' '+m);if(!c)bad++};
 const sv=L.save40('princess',{chDone:30,ch:30,name:'小星',progs:Array(30).fill(10).concat(Array(25).fill(0))});
 const VP=process.env.VP==='iphone'?{width:390,height:844}:{width:1180,height:820};
 const errs=[];const {ctx,page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,vp:VP});
 const clr=async()=>{for(let i=0;i<6;i++){await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.waitForTimeout(250)}};
 await clr();await page.evaluate(()=>{window.__H28H=10;window.__ev('S.lite=false');document.body.classList.remove('lite');window.__ev('SCREENS.title()')});await clr();
 ok(await page.evaluate(()=>document.querySelectorAll('.title .h28spire .h28sp').length===5),'尖塔 5 顆小星星');
 ok(await page.evaluate(()=>document.querySelectorAll('.h28sky animateMotion').length===1),'彩虹流星 1 顆');
 ok(await page.evaluate(()=>document.querySelectorAll('.h28sky .h28fall').length>=10),'光束星塵');
 // 點天空空白處
 const P=VP.width>800?[[900,720],[880,700],[920,740],[860,710],[900,700]]:[[80,150],[70,170],[90,160],[60,150],[85,165]];
 await page.mouse.click(P[0][0],P[0][1]);await page.waitForTimeout(250);
 ok(await page.evaluate(()=>document.querySelectorAll('#h28tap .h28ts').length===1),'點一下冒一顆星');
 for(const [x,y] of P.slice(1)){await page.mouse.click(x,y);await page.waitForTimeout(150)}
 await page.waitForTimeout(120);
 const n=await page.evaluate(()=>{const an=[...document.querySelectorAll('#h28tap .h28ts')].flatMap(e=>e.getAnimations());an.forEach(a=>{a.pause();a.currentTime=1150});return document.querySelectorAll('#h28tap .h28ts').length});ok(n>=14,'第 5 下排愛心 '+n);
 await page.screenshot({path:__dirname+`/shots/fx_heart_${VP.width}.jpg`,type:'jpeg',quality:82});
 await page.evaluate(()=>[...document.querySelectorAll('#h28tap .h28ts')].flatMap(e=>e.getAnimations()).forEach(a=>a.play()));
 await page.waitForTimeout(2600);ok(await page.evaluate(()=>document.querySelectorAll('#h28tap .h28ts').length===0),'散開後清乾淨');
 // 點按鈕不冒星星（點遊樂園卡片用 pointerdown 模擬，不真的換畫面）
 await page.evaluate(()=>{const b=document.querySelector('#parkbtn');const r=b.getBoundingClientRect();b.dispatchEvent(new PointerEvent('pointerdown',{clientX:r.x+5,clientY:r.y+5,bubbles:true}))});await page.waitForTimeout(150);
 ok(await page.evaluate(()=>document.querySelectorAll('#h28tap .h28ts').length===0),'點按鈕不冒星星');
 // 流星滑到一半的截圖（SMIL 時間跳到 begin 2s + 1.2s）
 await page.evaluate(()=>{const s=document.querySelector('.h28sky');s.pauseAnimations();s.setCurrentTime(2.75)});await page.waitForTimeout(200);
 await page.screenshot({path:__dirname+`/shots/fx_comet_${VP.width}.jpg`,type:'jpeg',quality:82});
 await page.evaluate(()=>document.querySelector('.h28sky').unpauseAnimations());
 // 小客人玩過了 → 卡片寫「玩過了」
 await page.evaluate(()=>{const q=document.querySelector('#quest');q.classList.add('qdone');q.querySelector('.tlab').textContent='玩過了';const bd=q.querySelector('.badge');if(bd)bd.remove()});
 await clr();await page.screenshot({path:__dirname+`/shots/fx_done_${VP.width}.jpg`,type:'jpeg',quality:82});
 // 真的點繼續冒險能進去
 await page.click('#go');await page.waitForTimeout(1800);const sc=await page.evaluate(()=>window.__ev('S.screen'));ok(sc!=='title','繼續冒險照常 → '+sc);
 const e2=errs.filter(e=>!/promo/.test(e));ok(e2.length===0,'沒有錯誤 '+e2.slice(0,3).join(' | '));
 await ctx.close();await b.close();console.log(bad?`有 ${bad} 項沒過`:'全部通過')})();
