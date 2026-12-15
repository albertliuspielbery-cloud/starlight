const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1}),v2:{s3pw:1,gateTour:1,parkTour:1}});
 const ev=s=>page.evaluate(x=>__ev(x),s);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 console.log(await ev(`['cat49','peacock45','chameleon45','bearcop47'].map(k=>k+':'+(animal(k).includes('M38 52 Q28.6')?'round':'OLD')).join(' ')`));
 for(const [c,l,n] of [[44,1,'ch45'],[46,0,'ch47'],[48,1,'ch49']]){
  await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null;setCh(${c});S.prog=10;S.diff='mid';startLevel(${l})})()`);
  for(let k=0;k<40;k++){if(await ev(`!!(S.screen==='stage'&&document.querySelector('.stage .play'))`).catch(()=>false))break;await page.waitForTimeout(100)}await page.waitForTimeout(1200);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
  const r=await ev(`[...document.querySelectorAll('svg[data-an]')].map(s=>s.getAttribute('data-an')).join(',')`);console.log(n,r);
  await page.screenshot({path:`${__dirname}/lv27_${n}.jpg`,type:'jpeg',quality:75})}
 console.log(errs.filter(e=>!/promo|TUNNEL/.test(e)).slice(0,5));await b.close()})();
