// C33：主場景闖關（VP；CHS；OUT；OFF＝把 n33c 的圖層拿掉）
const L=require('/home/claude/w/s7_c32/qa/s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const V=process.env.VP||'ipad';const vp={ipad:{width:1180,height:820},phone:{width:390,height:844},land:{width:844,height:390}}[V];const OUT=process.env.OUT||'stage';fs.mkdirSync(OUT,{recursive:true});
const {page}=await L.open(b,{vp,hero:process.env.HERO||'princess',ver:'app',owned:['full'],errs,save:L.save40(process.env.HERO||'princess',{chDone:70,ch:69,progs:Array(70).fill(10),liteUser:true,lite:false})});const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
for(const off of (process.env.OFF==='1'?[1]:process.env.BOTH==='1'?[1,0]:[0]))for(const c of process.env.CHS.split(',').map(Number)){await ev(`window.__c33off=${off};SCN31.clear()`);for(let t=0;t<4;t++){await L.closeOverlays(page);await ev(`hush();setCh(${c-1});S.level=0;S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`);await W(1600);if(await ev('S.screen')==='stage')break}
 await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1700);await page.screenshot({path:`${OUT}/c${c}_${V}${off?'_b':''}.jpg`,type:'jpeg',quality:82});await ev(`hush();go('title')`);await W(500)}
console.log(V,'ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,4)));await b.close()})();
