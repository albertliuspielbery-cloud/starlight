// C32：第 1～50 章 地圖→闖關沒有錯誤；闖關畫面換背景花的時間（沒先做好／地圖畫面先做好）（照 A31 scmap.js）。CHS、VP=phone
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone';
const {page}=await L.open(b,{vp:VPH?{width:390,height:844}:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),liteUser:true,lite:false})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
await ev(`(()=>{const R=RD40BG;const f=R.stageBackdrop;R.stageBackdrop=function(){const t0=performance.now();const r=f.apply(this,arguments);window.__sbT=performance.now()-t0;return r}})()`);
const nav=async(js,scr)=>{for(let i=0;i<8;i++){await L.closeOverlays(page);await ev(js);await W(700);if(await ev(`S.screen`)===scr)return true;await W(400)}return false};
if(process.env.BASE==='1')await ev('SCN31.on=false');await nav(`hush();setCh(1);S.level=0;S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`,'stage');await W(600);await nav(`hush();go('title')`,'title');
const out=[];for(const c of (process.env.CHS||'1,28,43').split(',').map(Number)){
 await ev(`SCN31.clear()`);await nav(`hush();setCh(${c-1});go('stage')`,'stage');const cold=await ev(`window.__sbT`);await W(500);
 await nav(`hush();go('map')`,'map');await W(1800);const m=await ev(`JSON.stringify({scr:S.screen,ch:S.ch})`);
 await nav(`hush();S.level=0;S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`,'stage');const warm=await ev(`window.__sbT`);
 const v=await ev(`(document.querySelector('.stage>.rd40sbg')||{}).className`);out.push(`${c} map=${m} 沒先做好=${cold.toFixed(1)}ms 地圖先做好=${warm.toFixed(1)}ms class=${v}`);await W(400);await nav(`hush();go('title')`,'title')}
console.log(out.join('\n'));console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
