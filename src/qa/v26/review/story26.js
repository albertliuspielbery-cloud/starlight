// 2.6 故事審查：拆段資料（55 章）、繪本方塊身體掃描、UI 走第 6／16／25／35 章（公主）或第 26 章（王子）
// HERO=princess|prince  CHS=6,16,25,35  SCAN=1
const {L,ok,res,mk}=require('./h.js');
const hero=process.env.HERO||'princess';const CHS=(process.env.CHS||'').split(',').filter(Boolean).map(Number);
const BIPED='V91 Q40 94 44 94',CRIT='rx="40" ry="7" fill="#2A2050" opacity=".14"';
(async()=>{const b=await L.chromium.launch();const errs=[];
 // 1. 資料：每章 plan
 {const {page,ctx}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:55,ch:54,progs:Array(55).fill(10),room:{wall:'blue',bed:'canopy',rug:'rainbow'}})});
  const {ev}=mk(page);
  const r=JSON.parse(await ev(`JSON.stringify((()=>{const out=[];for(let c=0;c<55;c++){try{const sv=ST26.plan;ST26.plan=null;const r0=__st19.plan(c,__st19.capture(c));ST26.plan=sv;const P=__st19.capture(c);const r=__st19.plan(c,P);const segs=(r.segs||[]).map(s=>({at:s.at,t:s.pages.map(p=>(p.part||'')+'|'+(p.t||''))}));
   out.push({c,nP:P.length,first:r.first?r.first.length:null,keys:Object.keys(r),segs,orig:(r0.segs||[]).flatMap(s=>s.pages.map(p=>p.t||''))})}catch(e){out.push({c,err:e.message})}}return out})())`));
  let bad=[];
  r.forEach(x=>{if(x.err){bad.push(x.c+1+':err '+x.err);return}
   const all=x.segs.flatMap(s=>s.t);const old=all.filter(t=>!/^(st26|pet26|end26)\|/.test(t));
   const atsOld=x.segs.filter(s=>s.t.some(t=>!/^(st26|pet26|end26)\|/.test(t))).map(s=>s.at);
   if(atsOld.some(a=>a>3))bad.push((x.c+1)+':舊小段在第'+atsOld.join(',')+'關後');
   const nw=x.segs.filter(s=>s.t.some(t=>/^st26\|/.test(t))).map(s=>s.at);
   if(x.c>=15&&x.c<=24&&nw.join()!=='3,6,9')bad.push((x.c+1)+':新小段位置 '+nw.join());
   if((x.c<15||x.c>24)&&nw.length)bad.push((x.c+1)+':不該有新小段');
   const pets=all.filter(t=>/^pet26\|/.test(t));
   if(hero==='princess'&&x.c>=25&&x.c!==26&&x.c!==28&&pets.length!==1)bad.push((x.c+1)+':寵物頁 '+pets.length);
   if(hero==='prince'&&pets.length)bad.push((x.c+1)+':王子版不該有寵物頁');
   if(hero==='princess'&&x.c>=26&&all.some(t=>/\|王子/.test(t)))bad.push((x.c+1)+':還有「王子」開頭頁 '+all.filter(t=>/\|王子/.test(t))[0]);
   // 原本的頁有沒有掉（除了被換掉的王子頁）
   const lost=x.orig.filter(t=>t&&!all.some(a=>a.endsWith('|'+t))&&!(hero==='princess'&&/^王子/.test(t)));
   if(lost.length)bad.push((x.c+1)+':掉了 '+lost.length+' 頁 '+lost[0].slice(0,20))});
  ok(!bad.length,hero+' 55 章拆段資料 '+JSON.stringify(bad.slice(0,12)));
  [5,15,24,25,34].forEach(c=>{const x=r[c];if(x)console.log(`  第${c+1}章 頁數${x.nP} keys=${x.keys}`,JSON.stringify(x.segs.map(s=>s.at+':'+s.t.map(t=>t.slice(0,14)).join(' / '))).slice(0,700))});
  if(process.env.SCAN){
   const sc=JSON.parse(await ev(`JSON.stringify((()=>{const o={pages:0,empty:[],crit:[],biped:[],books:0};Object.keys(ART99.books).forEach(bk=>{o.books++;const A=ART99.books[bk];Object.keys(A).forEach(p=>{o.pages++;const s=ART99.page(bk,+p);if(!s)o.empty.push(bk+'/'+p);if(s.indexOf('${CRIT}')>=0)o.crit.push(bk+'/'+p);if(s.indexOf('${BIPED}')>=0)o.biped.push(bk+'/'+p)})});return o})())`));
   ok(!sc.crit.length&&!sc.biped.length&&!sc.empty.length,`繪本插畫 ${sc.books} 本 ${sc.pages} 頁：方塊身體 crit=${JSON.stringify(sc.crit.slice(0,8))} fullBody=${JSON.stringify(sc.biped.slice(0,8))} 空白=${JSON.stringify(sc.empty.slice(0,8))}`);
   const s9=JSON.parse(await ev(`JSON.stringify(STORYBOOK.map((B,i)=>({i,t:B.t,id:B.id||'',n:B.p.length,art:B.p.map((_,p)=>!!(B.id&&ART99.has(B.id,p))).filter(Boolean).length})).slice(-6))`));console.log('  最後幾本書',JSON.stringify(s9));
  }
  await ctx.close()}
 // 2. UI 走
 for(const ch of CHS){const c=ch-1;const n0=errs.length;
  const progs=Array(55).fill(10);for(let k=c;k<55;k++)progs[k]=0;
  const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,hero,save:L.save40(hero,{chDone:c,ch:c,progs,wallet:500,tutWard:1,room:{wall:'blue',bed:'canopy',rug:'rainbow'}}),voice:true});
  const {ev,w}=mk(page);const scr=()=>ev('S.screen');
  const txt=()=>ev(`(()=>{const p=document.querySelector('.st19 .st19text');return p?p.textContent:''})()`);
  const log=[];
  const finishSeg=async(tag)=>{let n=0;while((await scr())==='story19'&&n<10){await w(900);const t=await txt();const sc=await page.evaluate(()=>{const s=document.querySelector('.st19 .scene');return s?{pet:!!s.querySelector('.st26pet'),nm:(document.querySelector('.st19 .st19who,.st19 .who')||{}).textContent||''}:null});
    log.push(`${tag}.${n+1}${sc&&sc.pet?'[寵物]':''}：${t}`);
    if(sc&&sc.pet&&process.env.SHOT)await page.screenshot({path:__dirname+`/story_${hero}_${ch}_pet.jpg`,type:'jpeg',quality:70});
    await page.evaluate(()=>{const b=document.querySelector('#next');if(b)b.click()});n++;await w(700)}};
  const play=async i=>{await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());S.walkFrom=null;S.prog=${i};go('map','quiet')})()`);await w(1000);
   await ev(`startLevel(${i})`);await w(1800);
   await ev(`(()=>{REWARD.__t=(card,finish)=>finish();pickReward=()=>'__t';if(${i}===9)REWARD.chapter=(card,finish)=>finish();levelDone()})()`);
   for(let k=0;k<12;k++){await w(800);if((await scr())!=='stage')break}
   await w(2200);return scr()};
  await ev(`(()=>{setCh(${c});S.prog=0;S.walkFrom=null;go('story')})()`);await w(2200);
  log.push('開場：'+(await scr())+' '+(await txt()));
  await finishSeg('open');
  const lvls=ch===6?[0,1,2,3]:ch===16?[0,2,5,8,9]:ch===25?[8,9]:ch===35||ch===26?[0,1,2]:[0];
  for(const i of lvls){const s=await play(i);
   const cap=await ev(`(()=>{const c=document.querySelector('.th93cap');return c?c.textContent:''})()`);
   log.push(`第${i+1}關後→${s}${cap?' 小劇場：'+cap:''}`);
   if(s==='story19')await finishSeg('L'+(i+1));
   if(i===9)log.push('之後→'+(await scr()))}
  const V=await L.voiceDump(page);const realT=V.tts.filter(x=>!/speakOne/.test(x.w));
  console.log(`== 第${ch}章 ${hero}`);log.forEach(x=>console.log('  '+x));
  ok(!realT.length&&errs.length===n0,`第${ch}章 ${hero} speechSynthesis ${realT.length} 次、錯誤 ${JSON.stringify(errs.slice(n0,n0+4))}`);
  await ctx.close()}
 const e=errs.filter(e=>!/promo\.json|ERR_TUNNEL|favicon/.test(e));ok(!e.length,'沒有錯誤 '+JSON.stringify(e.slice(0,6)));
 console.log('SUMMARY story',res.filter(x=>x[0]).length+'/'+res.length);
 await b.close()})();
