// R1：第 66～70 章大冒險每一步的題目、選項、念的話；另外截圖要看的畫面
const L=require('../../../s7/lib.js');const fs=require('fs');
module.exports=async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:69,ch:65,progs:Array(69).fill(10).concat([0]),diff:'mid',sound:false,liteUser:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const out=[];
const enter=async(ch,code,diff)=>{await ev(`hush();clearEnd&&clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${ch-1});S.level=${/quest/.test(code)?9:1};S.prog=${/quest/.test(code)?9:1};S.q=0;S.diff='${diff||'mid'}';S.qs=[${JSON.stringify(code)},'quiz:五種感覺'];go('stage')`);await W(1100);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1300)};
await ev(`(()=>{const _s=say;window.__SD=[];say=function(p){try{window.__SD.push(JSON.stringify(p))}catch(e){}return _s.apply(this,arguments)}})()`);
const snap=()=>ev(`JSON.stringify({p:(document.querySelector('.prompt')||{}).textContent,b:[...document.querySelectorAll('.play button')].map(x=>(x.getAttribute('aria-label')||'')+'«'+x.textContent.trim().slice(0,24)+'»'),said:window.__SD.splice(0)})`);
const t0=Date.now();console.log('stage?');
for(const [ch,code,diff,nm] of [[67,'hand32:cmp','hard','cmp_hard'],[70,'order31:sleep70','mid','sleep70'],[67,'zpic31:骨頭','mid','bone'],[66,'zpic31:眼睛','mid','eye']]){await enter(ch,code,diff);console.log(nm,await ev(`S.screen+'|'+!!document.querySelector('.play')`));await page.screenshot({path:__dirname+`/${nm}.jpg`,type:'jpeg',quality:70});out.push([nm,JSON.parse(await snap())])}
for(const ch of [70,66]){await enter(ch,'quest32:'+ch);
 for(let i=0;i<5;i++){await W(500);const s=JSON.parse(await snap());out.push(['q'+ch+'-'+(i+1),s]);if((ch===70&&(i===1||i===3))||(ch===66&&i===3))await page.screenshot({path:__dirname+`/quest${ch}_${i+1}.jpg`,type:'jpeg',quality:70});
  const p0=s.p;await ev(`(async()=>{const S0=S;const play=document.querySelector('.play');})()`);
  await ev(`window.__st0=(document.querySelector('.prompt')||{}).textContent;S.hint&&0;S.__step&&S.__step()`);
  for(let k=0;k<40;k++){await W(250);const p=await ev(`(document.querySelector('.prompt')||{}).textContent`);if(p!==p0)break}
  out.push(['after'+ch+'-'+(i+1),JSON.parse(await ev(`JSON.stringify(window.__SD.splice(0))`))])}}
// 第 66 章大冒險第 4 題重複進 14 次，看 c、k 會不會同時出現
let both=0,n=0;for(let r=0;r<8;r++){await enter(66,'quest32:66');for(let i=0;i<3;i++){const p0=await ev(`(document.querySelector('.prompt')||{}).textContent`);await ev(`S.__step&&S.__step()`);for(let k=0;k<24;k++){await W(250);if(await ev(`(document.querySelector('.prompt')||{}).textContent`)!==p0)break}}
 await W(300);const s=JSON.parse(await ev(`JSON.stringify({o:[...document.querySelectorAll('.play .q9o')].map(x=>x.textContent.trim()),said:window.__SD.splice(0).slice(-2)})`));n++;const bo=s.o.includes('c')&&s.o.includes('k');if(bo){both++;if(both===1)await page.screenshot({path:__dirname+'/quest66_ck.jpg',type:'jpeg',quality:70})}out.push(['ck'+r,s])}
console.log('大冒險 66 第4題',n,'次，c k 同時出現',both);
fs.writeFileSync(__dirname+'/quest.json',JSON.stringify(out,null,1));console.log('done',out.length,(Date.now()-t0)/1000,errs.slice(0,3));await b.close()};
