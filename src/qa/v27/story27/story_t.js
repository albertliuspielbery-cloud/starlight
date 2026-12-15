const L=require('../../s7/lib.js');
const E=(page,fn,arg)=>page.evaluate(s=>__ev(s),`(${fn.toString()})(${JSON.stringify(arg)})`);
const hero=process.argv[2]||'princess';const CH=(process.argv[3]||'25,44').split(',').map(Number);const SHOT=process.argv[4]||'';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero,errs,save:L.save40(hero,{chDone:45,progs:Array(45).fill(10).concat(Array(10).fill(0))})});
 await page.addInitScript(()=>{});
 await page.evaluate(()=>{window.__tts=0;try{speechSynthesis.speak=function(){window.__tts++}}catch(e){}});
 for(const c of CH){
  await E(page,c=>{S.ch=c;show('story19',{mode:'full',c})},c);await page.waitForTimeout(600);
  const NEW=await E(page,c=>window.ST27.NEW[c],c);let n=0,seen=[];
  for(let k=0;k<20;k++){const t=await page.evaluate(()=>{const e=document.querySelector(".st19text");return e?e.textContent:""});
   const j=NEW.findIndex(x=>t.includes(x.slice(0,8)));
   if(j>=0){const info=await page.evaluate(()=>{const sc=document.querySelector('.st19stage .scene');if(!sc)return {noscene:1};return {fr:!!sc.querySelector('.st27fr svg'),prop:!!sc.querySelector('.st27prop svg'),av:(document.querySelector('.st19say .st19av svg')||{}).outerHTML?1:0}});
    seen.push(j+':'+JSON.stringify(info));if(SHOT&&(j===0||j===3)){await page.waitForTimeout(1600);await page.evaluate(()=>{const s=document.querySelector('.st19say:not(.st19sp)');if(s)s.classList.add('on')});await page.waitForTimeout(300);await page.screenshot({path:`${__dirname}/st27_${hero}_ch${c+1}_${j}.jpg`,type:'jpeg',quality:80})}}
   const nx=await page.$('#next');if(!nx)break;await page.evaluate(()=>{const s=document.querySelector('.st19say:not(.st19sp)');if(s)s.classList.add('on');const n=document.querySelector('#next');n.disabled=false;n.click()});await page.waitForTimeout(350);
   if(await E(page,()=>S.screen)!=="story19")break}
  console.log('ch',c+1,seen.join(' | '))}
 // 季末結局頁 + 破關小劇場那句
 console.log('T93', await E(page,()=>[25,26,44].map(c=>c+':'+((TH93.T93[c]||{}).line||'-')).join(' / ')));
 await E(page,()=>{S.ch=44;show('chend')});await page.waitForTimeout(700);
 console.log('chend45 ->', await E(page,()=>S.screen+" "+((document.querySelector(".st19text")||{}).textContent||"")));
 if(SHOT)await page.screenshot({path:`${__dirname}/st27_${hero}_ch45_seasonend.jpg`,type:'jpeg',quality:80});
 await page.evaluate(()=>{const n=document.querySelector('#next');if(n){n.disabled=false;n.click()}});await page.waitForTimeout(700);
 console.log("after ->", await E(page,()=>S.screen));
 console.log('tts',await page.evaluate(()=>window.__tts),'errs',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,5));
 await b.close()})();
