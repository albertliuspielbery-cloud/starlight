const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const hero=process.env.HERO||'princess';const errs=[];
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:56,progs:Array(55).fill(10),ch:54})});
 for(const g of (process.env.G||'chef5,cashier,floatsink').split(',')){await page.evaluate(s=>__ev(`go('${s}')`),g);await page.waitForTimeout(3500);
  await page.screenshot({path:`base_${g}_menu.jpg`,type:'jpeg',quality:75});
  // try start
  await page.evaluate(()=>{const b=document.querySelector('#ch5go,.p23go,[id$="go"],.m9go');if(b)b.click()});await page.waitForTimeout(3500);
  await page.screenshot({path:`base_${g}_play.jpg`,type:'jpeg',quality:75});
  console.log(g,await page.evaluate(()=>[...document.querySelectorAll('#screen button')].map(b=>b.id||b.className).slice(0,30).join(' | ')))}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
