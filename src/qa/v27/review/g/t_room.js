const L=require('../../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.env.HERO||'princess';
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:56,progs:Array(55).fill(10),ch:54})});
 const sets=[{wall:'g27crayon',bed:'g27party',rug:'g27coin',lamp:'g27cupcake',curtain:'g27stripe'},{wall:'g27leaf',bed:'g27tent',rug:'g27grass',lamp:'g27cloud',curtain:'g27fish'},
  {wall:'g27book',bed:'g27paint',rug:'g27metro',lamp:'g27tooth',curtain:'g27art'},{wall:'g27wave',bed:'g27fire',rug:'g27star',lamp:'g27helmet',curtain:'g27check'},{wall:'g27globe',bed:'g27tree',rug:'g27ocean',lamp:'g27cactus',curtain:'g27season'}];
 const n=await page.evaluate(()=>__ev(`(rmPrizeCatchUp(),S.roomOwned.filter(x=>/g27/.test(x)).length)`));console.log('owned g27',n);
 let i=0;for(const st of sets){await page.evaluate(st=>__ev(`(()=>{Object.assign(S.room,${JSON.stringify(st)});document.querySelectorAll('.overlay').forEach(o=>o.remove());SCREENS.room()})()`),st);await page.waitForTimeout(900);
  await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
  await page.screenshot({path:`room_${++i}.jpg`,type:'jpeg',quality:75})}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
