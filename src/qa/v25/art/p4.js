const L=require('../../s7/lib');const fs=require('fs');const OUT=__dirname+'/work/';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),tutWard:1}),v2:{s3pw:1,gateTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 await ev(`(()=>{setCh(36);S.prog=10;startLevel(0)})()`);await page.waitForTimeout(2000);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
 const k=await ev(`QUIZ.findIndex(q=>/螞蟻排成/.test(q[1]))`);
 // 37 章：把這題的選項直接畫在題目區（跟 BUILD.quiz 一樣用 art()）
 await ev(`(()=>{const q=QUIZ[${k}];const opts=[q[2]].concat(q[3]);const p=document.querySelector('.stage .play');setPrompt(q[1],[],false);
   p.innerHTML='<div class="qopts" style="display:flex;gap:18px;justify-content:center;margin-top:20px">'+opts.map(o=>'<button class="qcard opt" style="width:150px;height:150px;background:#fff;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:15px"><span style="width:84px;height:84px;display:block;font-size:64px;line-height:84px">'+art(o[0])+'</span>'+o[1]+'</button>').join('')+'</div>'})()`);
 await page.waitForTimeout(800);await page.screenshot({path:OUT+'card_c37_dance2.png'});
 await ev(`(()=>{setCh(2);S.prog=10;startLevel(6)})()`);await page.waitForTimeout(2000);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
 const qi=await ev(`S.qs.indexOf('dance')`);await ev(`(()=>{S.q=${qi};renderQ(false)})()`);await page.waitForTimeout(1500);await page.screenshot({path:OUT+'card_c03_dance.png'});
 console.log(k,qi,errs.filter(e=>!/promo/.test(e)).slice(0,5));await b.close()})();
