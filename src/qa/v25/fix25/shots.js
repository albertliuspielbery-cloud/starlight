// FIX25 前後對照截圖（2026-12-03 星光工作室 Starlight Studio）：node shots.js before|after [parts]
const L=require('../../s7/lib');const fs=require('fs');
const OUT=__dirname+'/'+(process.argv[2]||'after')+'/';const parts=(process.argv[3]||'stage,map,park,ans').split(',');
const VP=process.argv[4]==='phone'?{width:390,height:844}:{width:1180,height:820};const SUF=process.argv[4]==='phone'?'_ph':'';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,vp:VP,v2:{s3pw:1,gateTour:1,parkTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 const clean=()=>ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null})()`).catch(()=>{});
 const start=async(c,l)=>{await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.stage').forEach(x=>x.dataset.old=1);document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null;setCh(${c});S.prog=10;S.diff='mid';startLevel(${l})})()`);
  for(let k=0;k<40;k++){if(await ev(`!!(S.screen==='stage'&&document.querySelector('.stage:not([data-old]) .play'))`).catch(()=>false))break;await page.waitForTimeout(100)}
  await page.waitForTimeout(800);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`)};
 const STG=(process.env.CH||'2,21,33,41').split(',').map(Number);
 if(parts.includes('stage'))for(const c of STG){await start(c-1,0);
  const qi=await ev(`Math.max(0,S.qs.findIndex(t=>/^quiz/.test(t)))`);await ev(`(()=>{try{hush()}catch(e){}S.q=${qi};renderQ(false)})()`);await page.waitForTimeout(1200);
  await page.screenshot({path:OUT+`stage_${String(c).padStart(2,'0')}${SUF}.jpg`,type:'jpeg',quality:80})}
 if(parts.includes('map'))for(const c of (process.env.MAP||'22').split(',').map(Number)){await clean();await ev(`(()=>{setCh(${c-1});S.prog=10;go('map')})()`);await page.waitForTimeout(1600);await clean();await page.waitForTimeout(300);
  await page.screenshot({path:OUT+`map_${c}${SUF}.jpg`,type:'jpeg',quality:80})}
 if(parts.includes('park'))for(const g of (process.env.GAMES||'chef5,fossil26,piggy5,puzzle9,eact,craft23').split(',')){await clean();await ev(`(()=>{S.from='park';go('${g}')})()`);await page.waitForTimeout(2500);
  if(process.env.PLAY&&/chef5|fossil26/.test(g)){await page.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(b=>/開始|出發/.test(b.textContent)&&b.offsetParent);if(b)b.click()});await page.waitForTimeout(2500);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`)}
  await page.screenshot({path:OUT+`park_${g}${SUF}.jpg`,type:'jpeg',quality:80})}
 if(parts.includes('ans')){// 排隊、分餅乾、紅綠燈：找題目
  for(const [nm,re] of [['queue',/queue/],['share',/share/],['traffic',/traffic/]]){
   const f=await ev(`(()=>{for(let c=0;c<CHAPTERS.length;c++){const L=CHAPTERS[c].levels||[];for(let l=0;l<L.length;l++){const q=(L[l].qs||[]);const a=Array.isArray(q)?q:[];const i=a.findIndex(t=>typeof t==='string'&&${re}.test(t));if(i>=0)return [c,l,i,a[i]]}}return null})()`).catch(e=>String(e));
   console.log(nm,JSON.stringify(f));
   if(Array.isArray(f)){await start(f[0],f[1]);await ev(`(()=>{try{hush()}catch(e){}S.q=S.qs.findIndex(t=>${re}.test(t));if(S.q<0)S.q=0;renderQ(false)})()`);await page.waitForTimeout(1300);await page.screenshot({path:OUT+`ans_${nm}${SUF}.jpg`,type:'jpeg',quality:80})}}}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)).slice(0,10));
 await b.close()})();
