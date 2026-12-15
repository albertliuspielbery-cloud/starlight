const L=require('../../s7/lib');const fs=require('fs');
const OUT=__dirname+'/work/';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2:{s3pw:1,gateTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 const clean=()=>ev(`(()=>{hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null})()`).catch(()=>{});
 for(const ch of [1,13,21,41]){
  await clean();await ev(`(()=>{setCh(${ch-1});S.prog=10;S.diff='mid';startLevel(0)})()`);await page.waitForTimeout(1200);
  await page.screenshot({path:OUT+`x_intro${ch}.png`});
  await page.evaluate(()=>{const o=document.querySelector('.stage .overlay');if(o){const x=o.querySelector('button');if(x)x.click()}});
  await page.waitForTimeout(1500);await page.screenshot({path:OUT+`x_q${ch}.png`});
  await clean();await ev(`(()=>{setCh(${ch-1});go('story')})()`);await page.waitForTimeout(2000);await page.screenshot({path:OUT+`x_story${ch}.png`});
  await clean();await ev(`(()=>{setCh(${ch-1});go('story19',{mode:'seg',c:${ch-1},k:0})})()`);await page.waitForTimeout(2000);await page.screenshot({path:OUT+`x_seg${ch}.png`});
  await clean();await ev(`(()=>{setCh(${ch-1});S.prog=6;go('map')})()`);await page.waitForTimeout(1800);await page.screenshot({path:OUT+`x_map${ch}.png`});
 }
 console.log(errs.slice(0,8));
 await b.close()})();
