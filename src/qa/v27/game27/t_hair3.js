const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.env.HERO||'princess';
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:56,progs:Array(55).fill(10),ch:54})});
 await page.evaluate(()=>__ev(`go('bath24')`));await page.waitForTimeout(1500);
 await page.click('.g27o');await page.click('#bt24go');await page.waitForTimeout(1500);
 console.log(JSON.stringify(await page.evaluate(()=>{const sv=document.querySelector('#bt24stage svg');const g=sv.querySelector('.bt24bh')||sv.querySelector('.bt24bust');
  const m=sv.getScreenCTM().inverse();const r=g.getBoundingClientRect();const p=(x,y)=>{const q=sv.createSVGPoint();q.x=x;q.y=y;const z=q.matrixTransform(m);return [Math.round(z.x),Math.round(z.y)]};
  const bh=sv.querySelector('.bt24bh');const rb=bh&&bh.getBoundingClientRect();
  return {bust:[p(r.left,r.top),p(r.right,r.bottom)],head:rb?[p(rb.left,rb.top),p(rb.right,rb.bottom)]:null,cls:[...new Set([...sv.querySelectorAll('g[class]')].map(x=>x.getAttribute('class')))].slice(0,20)}})));
 for(const st of ['pony','twin','bun']){await page.evaluate(st=>{__G27H_T.s3();setTimeout(()=>{const b=document.querySelector(`.g27sty[data-s="${st}"]`);b&&b.click()},100)},st);await page.waitForTimeout(800);
  await page.evaluate(()=>{const b=document.querySelector('.g27tie[data-i="1"]');b&&b.click()});await page.waitForTimeout(600);
  await page.screenshot({path:`hb_${st}.jpg`,type:'jpeg',quality:75})}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
