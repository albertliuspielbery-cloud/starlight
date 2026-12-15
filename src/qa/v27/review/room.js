const L=require('../../s7/lib.js');
const hero=process.env.HERO||'princess';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:55,progs:Array(55).fill(10),ch:54})});
 console.log('hour',await page.evaluate(()=>new Date().getHours()),await page.evaluate(()=>__ev('typeof rtSlot==="function"?rtSlot():"?"')));
 await page.evaluate(()=>__ev(`(()=>{Object.assign(S.room,{wall:'g27leaf',bed:'g27tent',rug:'g27grass',lamp:'g27cloud',curtain:'g27fish'});document.querySelectorAll('.overlay').forEach(o=>o.remove());go('room')})()`));
 await page.waitForTimeout(2500);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await page.screenshot({path:`${__dirname}/room_day_${hero}.jpg`,type:'jpeg',quality:72});
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
