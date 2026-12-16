// 故事事件頁面截圖（完整故事 story19 模式，第 61～65 章）
const L=require('../../../s7/lib.js');const fs=require('fs');const O=__dirname+'/shots/';
const E=(page,fn,arg)=>page.evaluate(s=>__ev(s),`(${fn.toString()})(${JSON.stringify(arg)})`);
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',errs,owned:['full'],save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
 for(const c of [60,61,62,63,64]){
  await E(page,c=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());S.ch=c;show('story19',{mode:'full',c})},c);await page.waitForTimeout(700);
  const NEW=await E(page,c=>window.ST31.list()[c],c);const seen=[];
  for(let k=0;k<40;k++){const t=await page.evaluate(()=>{const e=document.querySelector(".st19text");return e?e.textContent:""});
   const j=NEW.findIndex(x=>t.includes(x.slice(0,10)));
   if(j>=0&&!seen.includes(j)){seen.push(j);await page.waitForTimeout(900);await page.evaluate(()=>{const s=document.querySelector('.st19say:not(.st19sp)');if(s)s.classList.add('on')});await page.waitForTimeout(250);await page.screenshot({path:O+`stev${c+1}_${j}_L.jpg`,type:'jpeg',quality:78})}
   const nx=await page.$('#next');if(!nx)break;await page.evaluate(()=>{const s=document.querySelector('.st19say:not(.st19sp)');if(s)s.classList.add('on');const n=document.querySelector('#next');n.disabled=false;n.click()});await page.waitForTimeout(300);
   if(await E(page,()=>S.screen)!=="story19")break}
  console.log('ch',c+1,'events seen',seen.join(','))}
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource|ERR_TUNNEL/.test(e))));await b.close()})();
