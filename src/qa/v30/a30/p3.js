// P3：房間注音名牌、挖化石恐龍蛋
const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:60,ch:55,progs:Array(60).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`go('room')`);await page.waitForTimeout(2500);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
await page.click('.rmhit[aria-label="書架"]',{force:true}).catch(e=>console.log('click',e.message));await page.waitForTimeout(900);
console.log('tag:',await ev(`(document.querySelector('.zn30tag')||{}).textContent||'none'`));await page.screenshot({path:'shots/p3_tag.jpg',type:'jpeg',quality:78});
await page.click('.rmhit[aria-label="床"]',{force:true}).catch(()=>{});await page.waitForTimeout(700);console.log('tag2:',await ev(`(document.querySelector('.zn30tag')||{}).textContent||'none'`));
// 第 50 章的小朋友：床（ㄤ）不出現、書架（ㄚ）出現
await ev(`S.chDone=50;document.querySelectorAll('.zn30tag').forEach(x=>x.remove())`);await page.click('.rmhit[aria-label="床"]',{force:true}).catch(()=>{});await page.waitForTimeout(600);
console.log('ch50 床:',await ev(`(document.querySelector('.zn30tag')||{}).textContent||'none'`));
await ev(`S.chDone=60;hush();const ov=overlay(screen,'<div class="card"><h2>挖到了！</h2><div class="row"><button class="btn">再挖一次</button></div></div>');OG30.eggEvent(ov.querySelector('.card'))`);await page.waitForTimeout(1200);
await page.screenshot({path:'shots/p3_egg1.jpg',type:'jpeg',quality:78});
await ev(`document.querySelectorAll('.og30pc').forEach(b=>b.click())`);await page.waitForTimeout(5800);
await page.screenshot({path:'shots/p3_egg2.jpg',type:'jpeg',quality:78});console.log('egg keep:',await ev(`JSON.stringify(KEEP29.list('fossil').map(x=>x.id))`));
console.log('ERRS',errs.filter(e=>!/promo.json/.test(e)).slice(0,5));await b.close()})();
