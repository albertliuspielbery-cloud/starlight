const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54})});
 const sets=[{wall:'g27leaf',bed:'g27tent',rug:'g27grass',lamp:'g27cloud',curtain:'g27fish'},{wall:'g27globe',bed:'g27tree',rug:'g27ocean',lamp:'g27cactus',curtain:'g27season'}];
 let i=0;for(const st of sets){await page.evaluate(st=>__ev(`(()=>{rtSlot=()=>'afternoon';Object.assign(S.room,${JSON.stringify(st)});document.querySelectorAll('.overlay').forEach(o=>o.remove());SCREENS.room()})()`),st);await page.waitForTimeout(1200);
  await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.screenshot({path:`room_day${++i}.jpg`,type:'jpeg',quality:75})}
 // 第 48 章大獎卡
 await page.evaluate(()=>__ev(`(()=>{go('stage');S.ch=47;const ov=overlay(screen,'<div class="card" id="c48"></div>');REWARD.chapter(document.getElementById('c48'),()=>{});setTimeout(()=>{const n=document.querySelector('#c48 #next');if(n)n.click()},300)})()`));
 await page.waitForTimeout(1500);await page.screenshot({path:'prize48.jpg',type:'jpeg',quality:75});
 console.log(await page.evaluate(()=>document.querySelector('#c48 h2')&&document.querySelector('#c48 h2').textContent));
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
