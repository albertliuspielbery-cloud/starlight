// 第 65 章結局頁 iPhone 橫：提示框出現後連拍，找畫面亮起來、提示還在的那一格
const L=require('../../../s7/lib.js');const O=__dirname+'/shots/';
const E=(page,fn,arg)=>page.evaluate(s=>__ev(s),`(${fn.toString()})(${JSON.stringify(arg)})`);
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{vp:{width:844,height:390},ver:'app',errs,owned:['full'],save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
 await E(page,c=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());S.ch=c;show('story19',{mode:'st31end',c})},64);
 const t0=Date.now();const info=[];
 for(const ms of [300,800,1500,2500,4000]){await page.waitForTimeout(Math.max(0,ms-(Date.now()-t0)));
  const m=await page.evaluate(()=>{const t=document.querySelector('.st19tip');const say=document.querySelector('.st19say');const bub=document.querySelector('.st19bub');
   const f=e=>e?{cls:e.className.slice(0,50),op:getComputedStyle(e).opacity,flt:getComputedStyle(e).filter,bg:getComputedStyle(e).backgroundColor}:null;
   const ov=[...document.querySelectorAll('body *')].filter(e=>{const cs=getComputedStyle(e);const r=e.getBoundingClientRect();return (cs.position==='fixed'||cs.position==='absolute')&&r.width>=innerWidth*.9&&r.height>=innerHeight*.9&&cs.backgroundColor!=='rgba(0, 0, 0, 0)'&&cs.display!=='none'&&+cs.opacity>0}).map(e=>e.className.toString().slice(0,30)+'|'+getComputedStyle(e).backgroundColor+'|'+getComputedStyle(e).opacity+'|z'+getComputedStyle(e).zIndex);
   return {tip:f(t),say:f(say),bub:f(bub),ov:ov.slice(-4)}});
  info.push({ms,m});await page.screenshot({path:O+`tipseq_${ms}.jpg`,type:'jpeg',quality:78})}
 console.log(JSON.stringify(info,null,0).slice(0,3000));console.log('errs',errs);await b.close()})();
