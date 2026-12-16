// 第 61～65 章結局頁（ST31 最後一段）：iPad、iPhone 直、iPhone 橫；量字有沒有超出框
const L=require('../../../s7/lib.js');const fs=require('fs');const O=__dirname+'/shots/';
const E=(page,fn,arg)=>page.evaluate(s=>__ev(s),`(${fn.toString()})(${JSON.stringify(arg)})`);
const VPS={L:{width:1180,height:820},ph:{width:390,height:844},phL:{width:844,height:390}};
(async()=>{const b=await L.chromium.launch();const errs=[];const TAG=process.env.TAG||'before';const out=[];
 for(const vk of (process.env.VPS||'L,ph,phL').split(',')){
  const {page}=await L.open(b,{vp:VPS[vk],ver:'app',errs,owned:['full'],save:L.save40(process.env.HERO||'princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
  for(const c of [60,61,62,63,64]){
   if(c===64)await E(page,c=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());S.ch=c;show('story19',{mode:'st31end',c})},c);
   else{await E(page,c=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());S.ch=c;show('story19',{mode:'full',c})},c);
    const last=await E(page,c=>window.ST31.list()[c][3],c);
    for(let k=0;k<60;k++){const t=await page.evaluate(()=>{const e=document.querySelector('.st19text');return e?e.textContent:''});if(t.includes(last.slice(0,10)))break;
     const nx=await page.$('#next');if(!nx)break;await page.evaluate(()=>{const s=document.querySelector('.st19say:not(.st19sp)');if(s)s.classList.add('on');const n=document.querySelector('#next');n.disabled=false;n.click()});await page.waitForTimeout(150)}}
   await page.waitForTimeout(500);await page.screenshot({path:O+`end${c+1}_${vk}_tip_${TAG}.jpg`,type:'jpeg',quality:78});
   const tipm=await page.evaluate(()=>{const t=document.querySelector('.st19say:not(.on) .st19tip');if(!t)return null;const cs=getComputedStyle(t);return {pad:cs.paddingLeft,align:cs.textAlign,op:cs.opacity}});
   await page.waitForTimeout(1100);await page.evaluate(()=>{document.querySelectorAll('.st19say').forEach(s=>s.classList.add('on'))});await page.waitForTimeout(400);
   const m=await page.evaluate(()=>{const r=[];document.querySelectorAll('.st19say,.st19text,.st19card,.st19box,[class*="st19"]').forEach(e=>{const cs=getComputedStyle(e);if(cs.display==='none'||!e.textContent.trim())return;const b=e.getBoundingClientRect();
     const over=e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2;const par=e.parentElement&&e.parentElement.getBoundingClientRect();const out=par&&(b.right>par.right+2||b.bottom>par.bottom+2||b.left<par.left-2);
     if(over||out||/say|text/.test(e.className))r.push({c:e.className.slice(0,40),w:Math.round(b.width),h:Math.round(b.height),pl:cs.paddingLeft,pr:cs.paddingRight,over,out,vis:b.right<=innerWidth&&b.bottom<=innerHeight})});return r});
   const nx=await page.evaluate(()=>{const n=document.querySelector('#next');if(!n)return 'none';const r=n.getBoundingClientRect();return Math.round(r.bottom)+'/'+innerHeight});out.push({vk,c:c+1,m,tipm,nx});await page.screenshot({path:O+`end${c+1}_${vk}_${TAG}.jpg`,type:'jpeg',quality:78})}
  await page.context().close()}
 fs.writeFileSync(O+`end_${TAG}.json`,JSON.stringify(out,null,1));out.forEach(o=>console.log(o.vk,o.c,'tip',JSON.stringify(o.tipm),'next',o.nx,'textOut',JSON.stringify(o.m.filter(x=>/say|text|bub/.test(x.c)&&(x.over||x.out)).map(x=>x.c))));
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource|ERR_TUNNEL/.test(e)).slice(0,5)));await b.close()})();
