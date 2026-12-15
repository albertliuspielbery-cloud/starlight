const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2:{s3pw:1,gateTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 await ev(`(()=>{setCh(0);S.prog=10;S.diff='hard';startLevel(0)})()`);
 for(let k=0;k<30;k++){if(await ev(`!!(S.screen==='stage'&&document.querySelector('.stage .play'))`).catch(()=>false))break;await page.waitForTimeout(100)}
 await page.waitForTimeout(150);
 console.log(await ev(`S.qs.join(',')`));
 await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
 for(let i=0;i<4;i++){
  await ev(`(()=>{S.q=${i};renderQ(false)})()`);
  for(const w of [100,400,1200]){await page.waitForTimeout(w);
   console.log(i,w,await ev(`S.qs[S.q]+' play='+document.querySelector('.stage .play').innerHTML.length+' svg='+document.querySelectorAll('.stage .play svg').length+' ov='+document.querySelectorAll('.overlay').length+' scr='+S.screen+' stagecount='+document.querySelectorAll('.stage').length+' plays='+document.querySelectorAll('.play').length`))}
  await page.screenshot({path:__dirname+`/work/dbg_q${i}.png`})}
 console.log(errs.slice(0,5));await b.close()})();
