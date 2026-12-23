// 流程：第 3/6/9 關後的小段、破到一半的舊存檔、季末結局頁→大結局、小劇場、第 11 章取名字
const L=require('/home/claude/w/s7_a31/qa/s7/lib.js');const out='/tmp/a33/f';require('fs').mkdirSync(out,{recursive:true});
(async()=>{const b=await L.chromium.launch();const errs=[];
const run=async(name,hero,save,v2,fn,vp)=>{const {page,ctx}=await L.open(b,{vp:vp||{width:1180,height:820},ver:'app',hero,owned:['full'],errs,save:L.save40(hero,save),v2:v2||{}});
 const ev=s=>page.evaluate(s=>__ev(s),s);await page.waitForTimeout(1200);await ev(`S.lite=false;document.body.classList.remove('lite');0`);
 const st=()=>ev(`S.screen+' | '+((document.querySelector('.st19text')||document.querySelector('.th93cap')||{}).textContent||'')+' | '+((document.querySelector('.st19 #next')||{}).textContent||'')`);
 try{await fn(page,ev,st,name)}catch(e){console.log(name,'FAIL',e.message.slice(0,300))}await ctx.close()};
const nx=(ev)=>ev(`(()=>{const n=document.querySelector('.st19 #next');if(n){n.disabled=false;n.click()}})();0`);
const progs=(k,p)=>Array.from({length:70},(_,i)=>i<k?10:i===k?p:0);
// 1. 計畫：每章的小段在 3/6/9
await run('plan','princess',{chDone:70,ch:0,progs:Array(70).fill(10)},{},async(page,ev)=>{
 console.log('plan',await ev(`(()=>{const o=[];Object.keys(ST33.NEW).forEach(c=>{c=+c;const P=__st19.capture(c),q=__st19.plan(c,P);const N=ST33.NEW[c];const at=N.slice(0,3).map(t=>{const s=q.segs.find(s=>s.pages.some(p=>p.t===t));return s?s.at:'X'});o.push((c+1)+':'+at.join('/')+' n'+q.segs.reduce((a,s)=>a+s.pages.length,0)+(q.opening.some(p=>p.names)?' 取名字頁':''))});return o.join('  ')})()`))});
// 2. 破關第 3 關後出現小段；破到一半（已經看過的不重播）
await run('seg','princess',{chDone:0,ch:0,progs:progs(0,3)},{},async(page,ev,st)=>{
 const at=async p=>{await ev(`S.ch=0;S.prog=${p};S.progs[0]=${p};save();S.walkFrom=${p}-1;S.screen='stage';go('map');0`);await page.waitForTimeout(1200);return st()};
 for(const p of [3,3,4,5,6,9,9]){let t=await at(p);console.log('seg ch1 prog'+p+':',t);for(let k=0;k<4&&/^story19/.test(await st());k++){await nx(ev);await page.waitForTimeout(700);t=await st();if(/^story19/.test(t))console.log('     ',t)}}});
// 2b. 破到一半的舊存檔：已經看過第 1～5 關後的小段（seen），新的第 3 關那段不補播，第 6 關後照常
await run('mid','prince',{chDone:46,ch:46,progs:progs(46,5)},{},async(page,ev,st)=>{
 await ev(`(()=>{V2.st19=V2.st19||{};})();0`);const at=async p=>{await ev(`S.ch=46;S.prog=${p};S.progs[46]=${p};save();S.walkFrom=${p}-1;S.screen='stage';go('map');0`);await page.waitForTimeout(1200);return st()};
 for(const p of [5,6,7,9]){let t=await at(p);console.log('mid ch47 prog'+p+':',t);for(let k=0;k<4&&/^story19/.test(await st());k++){await nx(ev);await page.waitForTimeout(700);t=await st();if(/^story19/.test(t))console.log('     ',t)}}});
// 11 章取名字
await run('name','princess',{chDone:10,ch:10,progs:progs(10,0)},{starName:''},async(page,ev,st)=>{await ev(`S.ch=10;S.prog=0;go('story');0`);await page.waitForTimeout(1200);
 for(let k=0;k<8;k++){const t=await st();const nm=await ev(`!!document.querySelector('.snames')+' '+(document.querySelector('.st19 #next')||{}).disabled`);console.log('name',t,nm);if(/true/.test(nm.split(' ')[0])){await page.screenshot({path:out+'/name11.jpg',type:'jpeg',quality:80});await ev(`(()=>{const b=document.querySelector('.snames button');b&&b.click()})();0`);await page.waitForTimeout(900);console.log('  after pick',await ev(`V2.starName+' '+(document.querySelector('.st19 #next')||{}).disabled`))}
  if(!/^story19/.test(t))break;await ev(`(()=>{const n=document.querySelector('.st19 #next');n&&n.click()})();0`);await page.waitForTimeout(900)}});
if(process.argv[2]==='seg'){console.log('errors',JSON.stringify([...new Set(errs)].filter(e=>!/promo\.json/.test(e)).slice(0,12)));await b.close();return}
// 3. 季末
for(const c of [5,10,15,50,55])await run('end'+c,c===10||c===55?'prince':'princess',{chDone:c-1,ch:c-1,progs:progs(c-1,9)},{},async(page,ev,st)=>{
 await ev(`S.prog=10;S.progs[${c-1}]=10;S.chDone=${c};save();go(S.ch===4||S.ch===9?'finale':'chend');0`);await page.waitForTimeout(1500);console.log('end',c,await st());await page.screenshot({path:out+'/end'+c+'.jpg',type:'jpeg',quality:80});
 await nx(ev);await page.waitForTimeout(2500);console.log('   next:',await st());await page.screenshot({path:out+'/end'+c+'b.jpg',type:'jpeg',quality:80});
 if(c===15){await page.waitForTimeout(1500);await ev(`(()=>{const b=document.querySelector('#th93skip');b&&b.click()})();0`);await page.waitForTimeout(2000);console.log('   after theater:',await st())}});
// 4. 小劇場
await run('theater','princess',{chDone:70,ch:69,progs:Array(70).fill(10)},{},async(page,ev,st)=>{
 for(const c of [1,2,3,4,6,7,8,9,11,12,13,14,46,47,48,49,51,52,53,54]){await ev(`go('theater93',{ch:${c-1},mode:'replay'});0`);await page.waitForTimeout(5200);await page.screenshot({path:out+'/th'+c+'.jpg',type:'jpeg',quality:80});if(c===1||c===54)console.log('theater',c,await st())}
 // 完整故事走完
 await ev(`go('story19',{mode:'full',c:4});0`);await page.waitForTimeout(800);for(let k=0;k<14&&/story19/.test(await st());k++){await nx(ev);await page.waitForTimeout(500)}await page.waitForTimeout(1500);console.log('full5 end:',await st())
 await ev(`go('storyhouse');0`)});
console.log('errors',JSON.stringify([...new Set(errs)].filter(e=>!/promo\.json/.test(e)).slice(0,12)));await b.close()})();
