// 第 1～55 章每章進題目畫面、每題 render 一次，看有沒有錯（不截圖）
const L=require('../../s7/lib');const VP=process.argv[2]==='phone'?{width:390,height:844}:{width:1180,height:820};
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:VP,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1}),v2:{s3pw:1,gateTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 const out=[];
 for(let c=0;c<55;c++){const n0=errs.length;const lv=c%10;
  await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.stage').forEach(x=>x.dataset.old=1);document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null;setCh(${c});S.prog=10;S.diff='mid';startLevel(${lv})})()`);
  for(let k=0;k<30;k++){if(await ev(`!!(S.screen==='stage'&&document.querySelector('.stage:not([data-old]) .play'))`).catch(()=>false))break;await page.waitForTimeout(100)}
  await page.waitForTimeout(400);
  const nq=await ev(`S.qs.length`);
  for(let q=0;q<nq;q++){await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());S.lock=false;S.q=${q};renderQ(false)})()`).catch(e=>errs.push('render '+c+'/'+q+' '+String(e).slice(0,120)));await page.waitForTimeout(250)}
  const cls=await ev(`(()=>{const d=document.querySelector('.stage>.rd40sbg');return d?d.className:'-'})()`);
  out.push((c+1)+':'+cls.replace('rd40sbg','').trim()+(errs.length>n0?' ERR':''))}
 console.log(out.join(' | '));
 console.log('errs',errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).slice(0,20));await b.close()})();
