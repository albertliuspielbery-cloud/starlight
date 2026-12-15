const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.env.HERO||'princess';
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,v2:{bath26:{last:'wash',n:{wash:1}}},save:L.save40(hero,{chDone:56,progs:Array(55).fill(10),ch:54})});
 await page.evaluate(()=>__ev(`go('bath24')`));await page.waitForTimeout(1500);
 console.log('preselected',await page.evaluate(()=>[...document.querySelectorAll('.bt24opt.sel')].map(b=>b.textContent.trim())));
 await page.click('.g27o');await page.waitForTimeout(300);await page.click('#bt24go');await page.waitForTimeout(900);
 console.log('step',await page.evaluate(()=>document.getElementById('bt24stn').textContent));
 const tap=async(x,y)=>{const r=await page.evaluate(()=>{const s=document.querySelector('#bt24stage svg').getBoundingClientRect();return [s.left,s.top,s.width,s.height]});
  const sc=Math.min(r[2]/500,r[3]/400),ox=r[0]+(r[2]-500*sc)/2,oy=r[1]+(r[3]-400*sc)/2;await page.mouse.click(ox+x*sc,oy+y*sc)};
 await page.waitForTimeout(600);await page.screenshot({path:`hb_1_${hero}.jpg`,type:'jpeg',quality:75});
 await tap(420,270);await page.waitForTimeout(600);for(let i=0;i<6;i++){await tap(250,200);await page.waitForTimeout(700)}await page.waitForTimeout(2600);
 if(hero!=='prince'){for(const st of ['pony','twin','bun']){await page.evaluate(st=>{window.__G27H.style=st;__G27H_T.s3&&0},st);
   await page.evaluate(st=>{const b=document.querySelector(`.g27sty[data-s="${st}"]`);if(b)b.click();else{window.__G27H.style=st}},st);await page.waitForTimeout(900);
   await page.screenshot({path:`hb_${st}.jpg`,type:'jpeg',quality:75})}}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
