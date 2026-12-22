// C32：每章闖關畫面升級前／後（VP=phone 直放 390x844；TAGS=before,after；CHS=1,28,43）
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone',VPL=process.env.VP==='land';const VP=VPH?{width:390,height:844}:VPL?{width:844,height:390}:{width:1180,height:820};
const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),liteUser:true,lite:false})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const OUT=process.env.OUT||'shots';fs.mkdirSync(OUT,{recursive:true});
const CHS=(process.env.CHS||'1,28,43').split(',').map(Number);const res={};
for(const tag of (process.env.TAGS||'before,after').split(',')){await ev(`SCN31.on=${tag!=='before'};SCN31.veil=${tag!=='before'};SCN31.clear()`);
 for(const c of CHS){const sfx=VPH?'_ph':VPL?'_land':'';
  await L.closeOverlays(page);await ev(`hush();setCh(${c-1});S.level=0;S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`);await W(1500);
  for(let t=0;t<3&&await ev('S.screen')!=='stage';t++){await L.closeOverlays(page);await ev(`hush();setCh(${c-1});S.level=0;S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`);await W(1500)}
  await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1800);
  res[c+tag]=await ev(`JSON.stringify({scr:S.screen,cls:(document.querySelector('.stage>.rd40sbg')||{}).className,vb:(document.querySelector('.stage>.rd40sbg svg')||{getAttribute:()=>0}).getAttribute('viewBox'),len:(document.querySelector('.stage>.rd40sbg svg')||{}).innerHTML?.length||0})`);
  await page.screenshot({path:`${OUT}/c${c}_${tag}${sfx}.jpg`,type:'jpeg',quality:80});await ev(`hush();go('title')`);await W(700)}}
console.log(JSON.stringify(res));console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
