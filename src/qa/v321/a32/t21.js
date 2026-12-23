// 故事接得起來：玩到一半的舊存檔要補播、新存檔只閃小圖。node t21.js [寬x高]
const L=require('/home/claude/w/s7_a31/qa/s7/lib.js');const out='/tmp/a33/rc';require('fs').mkdirSync(out,{recursive:true});
(async()=>{const [w,h]=(process.argv[2]||'1180x820').split('x').map(Number);const b=await L.chromium.launch();const errs=[];
const progs=(k,p)=>Array.from({length:70},(_,i)=>i<k?10:i===k?p:0);
const run=async(name,hero,c,prog,seen,steps,o={})=>{const {page,ctx}=await L.open(b,{vp:{width:w,height:h},ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:c-1,ch:c-1,progs:progs(c-1,prog)}),v2:seen?{['st19'+(hero==='prince'?'b':'p')]:Object.assign({c:c-1,seen},o.ev?{ev:o.ev}:{})}:{}});
 page.on('console',m=>{const t=m.text();if(/st33|n33|st19|st26|st27/.test(t))errs.push('log '+t)});const ev=s=>page.evaluate(s=>__ev(s),s);await page.waitForTimeout(1200);await ev(`S.lite=${!!o.lite};document.body.classList.toggle('lite',${!!o.lite});0`);
 const cap=()=>ev(`S.screen+' | '+((document.querySelector('.st19text')||{}).textContent||'').slice(0,22)+' | '+((document.querySelector('.st19 #next')||{}).textContent||'')`);
 for(const p of steps){await page.waitForTimeout(1300);if(p==='hook'){await ev(`S.prog=0;go('story');0`);await page.waitForTimeout(900);console.log(name,'開場',await cap(),await ev(`JSON.stringify(V2.st19p||V2.st19b)`));continue}
  if(p==='end'){await ev(`S.prog=10;S.progs[${c-1}]=10;S.chDone=${c};save();go(S.ch===4||S.ch===9?'finale':'chend');0`);await page.waitForTimeout(1500);}
  else{await ev(`S.ch=${c-1};S.prog=${p};S.progs[${c-1}]=${p};save();S.walkFrom=${p-1};S.screen='stage';go('map');0`);}
  // 抓小圖
  let seenRc=0,t0=Date.now(),t1=0;while(Date.now()-t0<900){if(await ev(`!!document.querySelector('.st33rc')`)){seenRc=1;break}await page.waitForTimeout(30)}
  if(seenRc){const a=Date.now();await page.waitForTimeout(330);await page.screenshot({path:`${out}/${w}_${name}_${p}_rc.jpg`,type:'jpeg',quality:82});if(o.tap){await page.mouse.click(w*.3,h*.4)}while(Date.now()-a<6000&&await ev(`!!document.querySelector('.st33rc')`))await page.waitForTimeout(40);t1=Date.now()-a}
  await page.waitForTimeout(700);let t=await cap();console.log(`${name} 第${p}關後 ${seenRc?'閃小圖 '+t1+'ms ':''}→ ${t}`);
  for(let k=0;k<7&&/^story19/.test(t);k++){await page.waitForFunction(()=>document.querySelector('.st19fing.on'),null,{timeout:4000}).catch(()=>0);if(p!==1)await page.screenshot({path:`${out}/${w}_${name}_${p}_${k}.jpg`,type:'jpeg',quality:80});const star=await ev(`document.querySelectorAll('.st19slot.got').length+'顆 手指'+!!document.querySelector('.st19fing.on')`);await ev(`(()=>{const n=document.querySelector('.st19 #next');if(n){n.disabled=false;n.click()}})();0`);await page.waitForTimeout(600);t=await cap();console.log('      ',star,'下一頁→',t,await ev(`!!document.querySelector('.st33rc')`)?'（又閃小圖）':'')}
  console.log('      紀錄',await ev(`JSON.stringify(V2.st19p||V2.st19b)`))}
 await ctx.close()};
const only=(process.argv[3]||'').split(',').filter(Boolean);const R=(n,...a)=>!only.length||only.includes(n)?run(n,...a).catch(e=>console.log(n,'FAIL',String(e.message).slice(0,200))):0;
await R('新玩的','princess',1,0,null,['hook',3,6,9]);
await R('舊檔破到5','princess',1,5,[3],[6,9]);
await R('舊檔破到7','prince',3,7,[3,6],[9]);
await R('舊檔破到9','princess',7,9,[3,6,9],['end']);
await R('季末舊檔5','princess',5,9,[3,6,9],['end']);
await R('季末舊檔15','prince',15,9,[3,6,9],['end']);
await R('季末新檔15','prince',15,9,[3,6,9],['end'],{ev:[0,1,2]});
await R('舊章破到5','princess',18,5,[1,3],[6,9]);
await R('舊章少看','prince',57,8,[],[9]);
await R('點掉','princess',47,4,[3],[6],{ev:[0],tap:1});
await R('省電','princess',2,4,[3],[6],{ev:[0],lite:1});
console.log('errors',JSON.stringify([...new Set(errs)].filter(e=>!/promo\.json/.test(e)).slice(0,12)));await b.close()})();
