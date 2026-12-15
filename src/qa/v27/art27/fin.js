// 大結局截圖 node fin.js 前綴 hero chs
const L=require('../../s7/lib');
const PFX=process.argv[2]||'fin',HERO=process.argv[3]||'princess',CH=(process.argv[4]||'5,10').split(',').map(Number),VP=process.argv[5]?process.argv[5].split('x').map(Number):[1180,820];
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40(HERO,{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',hero:HERO,owned:['full'],errs,save:sv,v2:{s3pw:1,gateTour:1},vp:{width:VP[0],height:VP[1]}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 for(const c of CH){await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${c-1});go('finale')})()`);await page.waitForTimeout(6500);
  await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
  await page.screenshot({path:__dirname+`/${PFX}_${HERO}_${c}_${VP[0]}.jpg`,type:'jpeg',quality:80})}
 console.log('errs',errs.filter(e=>!/promo|Failed to load/.test(e)));await b.close()})();
