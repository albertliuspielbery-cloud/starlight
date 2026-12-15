const L=require('../../s7/lib');const fs=require('fs');const OUT=__dirname+'/work/';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),tutWard:1}),v2:{s3pw:1,gateTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 for(const i of [21,22,17]){await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.from='park';go('storyhouse')})()`);await page.waitForTimeout(1500);
  await ev(`readStory(${i})`);await page.waitForTimeout(2500);await page.screenshot({path:OUT+`book_${i}.png`})}
 console.log(errs.filter(e=>!/promo/.test(e)).slice(0,5));await b.close()})();
