// 第十一季場景升級：整張（sbg 800×400 畫滿畫面）＋闖關畫面（借第 56 章的題目畫面，背景換成這一張）；TAG=before|after|lite；VP=phone；KS=…
const L=require('../../s7/lib.js');const fs=require('fs');
const ALL=['class61','music61','bands61','concert61','rehearsal62','stomp62','rest62','garden63','studio63','chalk63','theater64','backstage64','seats64','warmup65','stage65','bow65'];
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone';const VP=VPH?{width:390,height:844}:{width:1180,height:820};
const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:60,ch:59,progs:Array(60).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const TAG=process.env.TAG||'after';const O=__dirname+'/shots/scn/';fs.mkdirSync(O,{recursive:true});
if(TAG==='lite')await ev(`document.body.classList.add('lite');S.lite=true`);
if(TAG==='before')await ev(`if(window.SCN31){SCN31.on=false;SCN31.clear()}`);
const KS=(process.env.KS||ALL.join(',')).split(',');const STG=process.env.STAGE!=='0';
for(const k of KS){
 const m=JSON.parse(await ev(`(()=>{try{SCN31.clear()}catch(e){}const t0=performance.now();const s=sbg('${k}');const t1=performance.now();const t2=performance.now();sbg('${k}');const t3=performance.now();
   return JSON.stringify({first:+(t1-t0).toFixed(1),again:+(t3-t2).toFixed(1),kb:+(s.length/1024).toFixed(0),idx:window.__b31scn?__b31scn.IDX['${k}']:null})})()`));
 console.log(TAG,k,JSON.stringify(Object.assign({},m,{idx:m.idx?{kids:m.idx.kids,objs:m.idx.objs}:null})));if(m.idx)fs.writeFileSync(O+`idx_${k}${VPH?'_ph':''}.json`,JSON.stringify(m.idx));
 await ev(`(()=>{const d=document.createElement('div');d.id='scfull';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#000';d.innerHTML='<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%;display:block">'+sbg('${k}')+'</svg>';document.body.appendChild(d)})()`);
 await W(400);await page.screenshot({path:O+`${k}_${TAG}${VPH?'_ph':''}.jpg`,type:'jpeg',quality:80});await ev(`document.getElementById('scfull').remove()`);
 if(STG){await ev(`(()=>{hush();RD40BG['${k}']=(W,H)=>CHBG['${k}'](W,H);setCh(55);CHAPTERS[55].bg='${k}';S.level=0;S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')})()`);await W(1400);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1400);
  await page.screenshot({path:O+`${k}_${TAG}_stage${VPH?'_ph':''}.jpg`,type:'jpeg',quality:80});await ev(`hush();go('title')`);await W(700)}}
console.log('ERRS',JSON.stringify(errs.filter(e=>!/promo.json|ERR_TUNNEL|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
