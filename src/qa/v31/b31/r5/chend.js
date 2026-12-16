// 第 61～65 章破關頁（chend；第 65 章是季完結）：iPad、iPhone 直、iPhone 橫
const L=require('../../../s7/lib.js');const fs=require('fs');const O=__dirname+'/shots/';
const VPS={L:{width:1180,height:820},ph:{width:390,height:844},phL:{width:844,height:390}};
(async()=>{const b=await L.chromium.launch();const errs=[];const TAG=process.env.TAG||'before';const res=[];
 for(const vk of (process.env.VPS||'L,ph,phL').split(',')){
  const {page}=await L.open(b,{vp:VPS[vk],ver:'app',errs,owned:['full'],save:L.save40(process.env.HERO||'princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
  const ev=s=>page.evaluate(s=>__ev(s),s);
  for(const c of [60,61,62,63,64]){
   await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());hush();S.ch=${c};S.prog=10;S.calm=true;show(${c===64?"'story19',{mode:'st31end',c:64}":"'chend'"})})()`);
   if(c===64){for(let k=0;k<6;k++){await page.waitForTimeout(400);const nx=await page.$('#next');if(!nx)break;await page.evaluate(()=>{const n=document.querySelector('#next');n.disabled=false;n.click()})}}
   for(const [t,nm] of [[2600,'a'],[6000,'b']]){await page.waitForTimeout(t);
    const m=await page.evaluate(()=>{const r=[];document.querySelectorAll('#screen *').forEach(e=>{if(!e.children.length&&e.textContent.trim()&&getComputedStyle(e).visibility!=='hidden'){const b=e.getBoundingClientRect();if(!b.width)return;const p=e.closest('.card,.fin11,.end,.chend,.endcard,[class*="fin"],[class*="end"]');const pb=p&&p.getBoundingClientRect();
      if(b.right>innerWidth+1||b.bottom>innerHeight+1||b.left<-1||(pb&&(b.right>pb.right+1||b.left<pb.left-1)))r.push((e.className||e.tagName)+':'+e.textContent.slice(0,12)+':'+[b.left,b.right,b.top,b.bottom].map(Math.round).join(','))}});
      const t=[...document.querySelectorAll('#screen p,#screen .stext,#screen h2')].filter(e=>e.textContent.trim()).map(e=>{const cs=getComputedStyle(e);const b=e.getBoundingClientRect();return e.className+'|pad '+cs.paddingLeft+'/'+cs.paddingRight+'|'+Math.round(b.left)+'-'+Math.round(b.right)+'|'+e.textContent.slice(0,10)});return {S:__ev('S.screen'),bad:r.slice(0,5),t:t.slice(0,6)}});
    res.push({vk,c:c+1,nm,m});await page.screenshot({path:O+`chend${c+1}_${vk}_${nm}_${TAG}.jpg`,type:'jpeg',quality:78})}}
  await page.context().close()}
 fs.writeFileSync(O+`chend_${TAG}.json`,JSON.stringify(res,null,1));res.forEach(r=>console.log(r.vk,r.c,r.nm,r.m.S,'bad',JSON.stringify(r.m.bad)));
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource|ERR_TUNNEL/.test(e)).slice(0,5)));await b.close()})();
