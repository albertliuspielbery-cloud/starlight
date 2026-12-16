// 完整故事：第 33 章（媽媽）、第 44 章（阿森）新小段截圖＋檢查畫面上有沒有朋友全身、頭像
const L=require('../../s7/lib.js');
const E=(page,fn,arg)=>page.evaluate(s=>__ev(s),`(${fn.toString()})(${JSON.stringify(arg)})`);
const vp=process.env.VP==='phone'?{width:390,height:844}:{width:1180,height:820};const tag=process.env.VP||'ipad';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',errs,vp,save:L.save40('princess',{chDone:45,progs:Array(45).fill(10).concat(Array(10).fill(0))})});
 for(const c of [32]){
  await E(page,c=>{S.ch=c;show('story19',{mode:'full',c})},c);await page.waitForTimeout(600);
  const NEW=await E(page,c=>window.ST27.NEW[c],c);const seen=[];let shot=false;
  for(let k=0;k<24;k++){const t=await page.evaluate(()=>{const e=document.querySelector(".st19text");return e?e.textContent:""});
   const j=NEW.findIndex(x=>t.includes(x.slice(0,8)));
   if(j>=0){const info=await page.evaluate(()=>{const sc=document.querySelector('.st19stage .scene');if(!sc)return {noscene:1};const fr=sc.querySelector('.st27fr svg'),hr=sc.querySelector('.actors > :first-child');return {fr:fr?(fr.classList.contains('w29mom')?'mom':'body'):0,h:fr?Math.round(fr.getBoundingClientRect().height)+'/'+Math.round((hr.querySelector('svg')||hr).getBoundingClientRect().height):'',av:document.querySelector('.st19say .st19av svg')?1:0}});
    seen.push(j+':'+JSON.stringify(info));if(!shot&&j===0){shot=true;await page.waitForTimeout(1400);await page.evaluate(()=>{const s=document.querySelector('.st19say:not(.st19sp)');if(s)s.classList.add('on')});await page.waitForTimeout(300);await page.screenshot({path:__dirname+`/shots/story_ch${c+1}_${tag}.jpg`,type:'jpeg',quality:80})}}
   const nx=await page.$('#next');if(!nx)break;await page.evaluate(()=>{const s=document.querySelector('.st19say:not(.st19sp)');if(s)s.classList.add('on');const n=document.querySelector('#next');n.disabled=false;n.click()});await page.waitForTimeout(350);
   if(await E(page,()=>S.screen)!=="story19")break}
  console.log('ch',c+1,seen.join(' | '))}
 console.log('errs',errs.filter(e=>!/promo|TUNNEL/.test(e)));await b.close()})();
