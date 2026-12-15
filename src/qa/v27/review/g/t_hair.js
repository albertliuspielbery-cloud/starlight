const L=require('../../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.env.HERO||'princess';
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:56,progs:Array(55).fill(10),ch:54})});
 await page.evaluate(()=>__ev(`go('bath24')`));await page.waitForTimeout(1500);
 await page.click('.g27o');await page.waitForTimeout(300);await page.click('#bt24go');await page.waitForTimeout(900);
 const tap=async(x,y)=>{const r=await page.evaluate(()=>{const s=document.querySelector('#bt24stage svg').getBoundingClientRect();return [s.left,s.top,s.width,s.height]});
  // viewBox 500x400 meet
  const sc=Math.min(r[2]/500,r[3]/400),ox=r[0]+(r[2]-500*sc)/2,oy=r[1]+(r[3]-400*sc)/2;await page.mouse.click(ox+x*sc,oy+y*sc)};
 await page.screenshot({path:`hair_1_${hero}.jpg`,type:'jpeg',quality:75});
 await tap(420,270);await page.waitForTimeout(600);
 for(let i=0;i<3;i++){await tap(250,200);await page.waitForTimeout(700)}
 await page.screenshot({path:`hair_2_${hero}.jpg`,type:'jpeg',quality:75});
 for(let i=0;i<3;i++){await tap(250,200);await page.waitForTimeout(700)}
 await page.waitForTimeout(2600);
 if(hero!=='prince'){await page.click('.g27sty[data-s="twin"]');await page.waitForTimeout(1500);await page.click('.g27tie[data-i="0"]');await page.waitForTimeout(2200)}
 await page.screenshot({path:`hair_3_${hero}.jpg`,type:'jpeg',quality:75});
 await tap(420,250);await page.waitForTimeout(2000);
 await page.screenshot({path:`hair_4_${hero}.jpg`,type:'jpeg',quality:75});
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
