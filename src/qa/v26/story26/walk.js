// 第二階段：各章走一次故事開場＋1～2 關（過關後播小段），記下畫面、字幕、裝置語音、console 錯誤
// 用法：VOICE=1 node walk.js <hero> <章(1起算),...> [vp=ipad|iphone]
const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const hero=process.argv[2]||'princess';const CHS=process.argv[3].split(',').map(Number);const vp=process.argv[4]==='iphone'?{width:390,height:844}:{width:1180,height:820};
 const b=await L.chromium.launch();const report=[];let allErr=[];
 for(const ch of CHS){const c=ch-1;const errs=[];
  const progs=Array(55).fill(10);progs[c]=0;for(let k=c+1;k<55;k++)progs[k]=0;
  const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,hero,vp,save:L.save40(hero,{chDone:c,ch:c,progs,wallet:500,tutWard:1,room:{wall:'blue',bed:'canopy',rug:'rainbow'}})});
  const ev=s=>page.evaluate(x=>__ev(x),s);const W=ms=>page.waitForTimeout(ms);
  const scr=()=>ev('S.screen');
  const txt=()=>ev(`(()=>{const p=document.querySelector('.st19 .st19text');return p?p.textContent:''})()`);
  const log=[];const shot=async nm=>{await page.screenshot({path:`w_${hero}_${ch}_${nm}${vp.width<500?'_ph':''}.jpg`,type:'jpeg',quality:70})};
  // 讀完小段：點角色、按下一頁直到離開
  const finishSeg=async(tag,snap)=>{let n=0;while((await scr())==='story19'&&n<8){await W(1200);const t=await txt();
    await page.evaluate(()=>{const a=document.querySelector('.st19tap');if(a)a.dispatchEvent(new MouseEvent('click',{bubbles:true}))});await W(900);
    log.push(`${tag} 頁${n+1}：${t}`);if(snap&&n===0)await shot(tag);
    await page.evaluate(()=>{const b=document.querySelector('#next');if(b)b.click()});n++;await W(900)}};
  const play=async(i,snap)=>{await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());S.walkFrom=null;go('map','quiet')})()`);await W(1200);
   await ev(`startLevel(${i})`);await W(2200);await page.evaluate(()=>{const o=document.querySelector('.stage .overlay .btn');if(o)o.click()});await W(800);
   if(snap)await shot('lv'+(i+1));
   await ev(`(()=>{REWARD.__t=(card,finish)=>finish();pickReward=()=>'__t';if(${i}===9)REWARD.chapter=(card,finish)=>finish();levelDone()})()`);
   for(let k=0;k<12;k++){await W(1000);const s=await scr();if(s!=='stage')break}
   await W(2500);return scr()};
  // 1. 開場
  await ev(`(()=>{setCh(${c});S.prog=0;S.walkFrom=null;go('story')})()`);await W(2500);
  log.push('開場：'+(await scr())+' '+(await ev(`(()=>{const p=document.querySelector('.st19 .st19text');return p?p.textContent:''})()`)));
  await page.evaluate(()=>{const b=document.querySelector('#next');if(b)b.click()});await W(1500);
  // 2. 第 1 關 → 第 1 段
  let s=await play(0,ch===41||ch===50);log.push('第1關後：'+s);if(s==='story19')await finishSeg('seg1',[16,35].includes(ch));
  // 3. 第 2 關（第 16～25 章改走第 3 關，看新小段）
  const lv2=ch>=16&&ch<=25?2:1;if(lv2===2)await ev(`S.prog=2`);
  s=await play(lv2,false);log.push(`第${lv2+1}關後：`+s);if(s==='story19')await finishSeg('seg'+(lv2+1),ch===16||ch===26);
  // 4. 第 16、20、25、41 章：直接打最後一關看結局（小劇場／結局頁）
  if([16,20,25,45].includes(ch)){await ev(`S.prog=9`);s=await play(9,false);await W(2500);log.push('最後一關後：'+s+' '+(await ev(`(()=>{const c=document.querySelector('.th93cap');return c?c.textContent:''})()`))+(await txt()));
   if(s==='story19'){await shot('end');await finishSeg('end',false);log.push('結局頁後：'+(await scr()))}else if(s==='theater93')await shot('end')}
  let V={tts:[]};if(process.env.VOICE==='1')V=await L.voiceDump(page);
  const e2=errs.filter(e=>!/promo\.json|favicon/.test(e));allErr=allErr.concat(e2);
  report.push({ch,hero,log,tts:V.tts.length,ttsList:V.tts.slice(0,5),errs:e2});
  await ctx.close()}
 fs.writeFileSync(`walk_${hero}${process.argv[4]==='iphone'?'_ph':''}_${CHS.join('-')}.json`,JSON.stringify(report,null,1));
 report.forEach(r=>{console.log(`== 第${r.ch}章 ${r.hero} 裝置語音 ${r.tts} 錯誤 ${r.errs.length}`);r.log.forEach(x=>console.log('  '+x));r.errs.forEach(x=>console.log('  ERR '+x));r.ttsList.forEach(x=>console.log('  TTS '+JSON.stringify(x)))});
 await b.close()})();
