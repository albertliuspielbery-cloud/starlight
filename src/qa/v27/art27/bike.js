// 腳踏車安全帽特寫 node bike.js hero [WxH]
const L=require('../../s7/lib');
const HERO=process.argv[2]||'princess',VP=(process.argv[3]||'1180x820').split('x').map(Number);
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40(HERO,{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',hero:HERO,owned:['full'],errs,save:sv,v2:{s3pw:1,gateTour:1},vp:{width:VP[0],height:VP[1]}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 if(process.env.OFF)await ev(`window.A27.off=1`);
 await ev(`(()=>{S.rest=0;try{TM.since=0;TM.restUntil=0;V2.dayLimit=0}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());go('bike8')})()`);
 await page.waitForSelector('#bk8start',{timeout:15000});await page.waitForTimeout(800);
 await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove());document.querySelector('#bk8start').click()`);
 await page.waitForSelector('.bk8face',{timeout:10000});await page.waitForTimeout(1500);
 console.log(await ev(`[...document.querySelectorAll('.bk8face')].map(e=>e.className.baseVal).join(',')`));
 await page.screenshot({path:__dirname+`/bike_${HERO}_${VP[0]}.jpg`,type:'jpeg',quality:80});
 await ev(`(()=>{const h=document.querySelector('#bk8hw');h.classList.remove('off','tilt','loose');h.classList.add('on','buck')})()`);await page.waitForTimeout(900);
 await page.screenshot({path:__dirname+`/bike_${HERO}_${VP[0]}_on.jpg`,type:'jpeg',quality:80});
 console.log('errs',errs.filter(e=>!/promo|Failed to load/.test(e)));await b.close()})();
