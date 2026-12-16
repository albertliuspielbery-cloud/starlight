// 場景升級：每章一組升級前／後（整張 sbg、闖關畫面）（A31 2026-12-15）
// CHS=51,52…；VP=phone；OUT 資料夾（預設 shots/ch）；只拍闖關畫面 STAGEONLY=1
const L=require('../../s7/lib.js');const fs=require('fs');
const MAIN={51:'sky51',52:'map52',53:'river53',54:'biome54',55:'volcano55',56:'market56',57:'square57',58:'falls58',59:'savanna59',60:'beach60'};
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone';const VP=VPH?{width:390,height:844}:{width:1180,height:820};
const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const OUT=process.env.OUT||'shots/ch';fs.mkdirSync(OUT,{recursive:true});
const CHS=(process.env.CHS||'51,52,53,54,55,56,57,58,59,60').split(',').map(Number);const res={};
for(const tag of ['before','after']){await ev(`SCN31.on=${tag==='after'};SCN31.veil=${tag==='after'};SCN31.clear()`);
 for(const c of CHS){const k=MAIN[c];const sfx=VPH?'_ph':'';
  if(!VPH&&process.env.STAGEONLY!=='1'){await ev(`(()=>{const d=document.createElement('div');d.id='scfull';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#000';d.innerHTML='<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;display:block">'+sbg('${k}')+'</svg>';document.body.appendChild(d)})()`);
   await W(400);await page.screenshot({path:`${OUT}/c${c}_${tag}_full.jpg`,type:'jpeg',quality:80});await ev(`document.getElementById('scfull').remove()`)}
  await ev(`hush();setCh(${c-1});S.level=0;S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`);await W(1500);
  await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1500);
  res[c+tag]=await ev(`JSON.stringify({scr:S.screen,v:!!document.querySelector('.stage>.rd40sbg.scn31v'),bg:(document.querySelector('.stage>.rd40sbg svg')||{}).innerHTML?.length||0})`);
  await page.screenshot({path:`${OUT}/c${c}_${tag}_stage${sfx}.jpg`,type:'jpeg',quality:80});await ev(`hush();go('title')`);await W(800)}}
console.log(JSON.stringify(res));console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
