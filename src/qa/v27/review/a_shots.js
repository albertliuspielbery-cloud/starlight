// ART27 題目畫面截圖（2026-12-04 星光工作室）node shots.js 1,2,3 [前綴] [hero]
const L=require('../../s7/lib');
const CH=(process.argv[2]||'1').split(',').map(Number),PFX=process.argv[3]||'st',HERO=process.argv[4]||'princess';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40(HERO,{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const VP=(process.env.VP||'1180x820').split('x').map(Number);const {page}=await L.open(b,{ver:'app',hero:HERO,owned:['full'],errs,save:sv,v2:{s3pw:1,gateTour:1},vp:{width:VP[0],height:VP[1]}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 if(process.env.OFF)await ev(`window.A27.off=1`);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 for(const c of CH){
  await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.stage').forEach(x=>x.dataset.old=1);document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null;setCh(${c-1});S.prog=10;S.diff='mid';startLevel(0)})()`);
  for(let k=0;k<50;k++){if(await ev(`!!(S.screen==='stage'&&document.querySelector('.stage:not([data-old]) .play'))`).catch(()=>false))break;await page.waitForTimeout(100)}
  await page.waitForTimeout(700);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
  const qi=await ev(`Math.max(0,S.qs.findIndex(t=>/^quiz/.test(t)))`);
  await ev(`(()=>{try{hush()}catch(e){}S.q=${qi};renderQ(false)})()`);await page.waitForTimeout(1200);
  const info=await ev(`(()=>{const d=document.querySelector('.stage>.rd40sbg');return d?d.className+' n='+d.querySelectorAll('*').length:'none'})()`);
  console.log(c,info);
  await page.screenshot({path:__dirname+`/${PFX}_${String(c).padStart(2,'0')}.jpg`,type:'jpeg',quality:80});
 }
 console.log('errs',errs.filter(e=>!/promo|Failed to load/.test(e)));await b.close()})();
