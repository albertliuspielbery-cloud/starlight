const L=require('../../s7/lib.js');
const E=(page,fn,arg)=>page.evaluate(s=>__ev(s),`(${fn.toString()})(${JSON.stringify(arg)})`);
(async()=>{const b=await L.chromium.launch();const errs=[];
 for(const [hero,vp,tag] of [['prince',{width:1180,height:820},'ipad'],['princess',{width:390,height:844},'iphone']]){
 const {page,ctx}=await L.open(b,{ver:'app',hero,errs,vp,save:L.save40(hero,{chDone:45,progs:Array(45).fill(10).concat(Array(10).fill(0))})});
 // 走「第 3 關後」那一段（seg 模式），找新小段那頁
 const segs=await E(page,c=>{S.ch=c;show('story19',{mode:'seg',c,k:0});return 1},25);await page.waitForTimeout(500);
 const info=await E(page,()=>{const o=window.ST26;let out=[];return 'ok'});
 // 直接用完整故事找到第一段新小段
 await E(page,c=>{show('story19',{mode:'full',c})},25);await page.waitForTimeout(500);
 for(let k=0;k<15;k++){const t=await page.evaluate(()=>(document.querySelector('.st19text')||{}).textContent||'');
  if(/零件/.test(t)){await page.waitForTimeout(1500);await page.evaluate(()=>{const s=document.querySelector('.st19say:not(.st19sp)');if(s)s.classList.add('on')});await page.waitForTimeout(300);
   console.log(hero,tag,t);await page.screenshot({path:`${__dirname}/st27_${hero}_${tag}_ch26_s1.jpg`,type:'jpeg',quality:80});
   const ov=await page.evaluate(()=>{const r=[...document.querySelectorAll('.st19stage .scene>.st27prop,.st19say,.st19next')].map(e=>{const b=e.getBoundingClientRect();return [e.className.split(' ')[0],Math.round(b.left),Math.round(b.right),Math.round(b.top),Math.round(b.bottom)]});return {w:innerWidth,h:innerHeight,r}});console.log(JSON.stringify(ov));break}
  await page.evaluate(()=>{const n=document.querySelector('#next');if(n){n.disabled=false;n.click()}});await page.waitForTimeout(350)}
 await ctx.close()}
 console.log(errs.filter(e=>!/promo|TUNNEL/.test(e)).slice(0,5));await b.close()})();
