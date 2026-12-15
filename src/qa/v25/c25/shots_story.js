// C25：第 1～20 章原本故事每一頁的畫面截圖（挑明信片用圖）
const L=require('../../s7/lib');
const hero=process.argv[2]||'princess';const from=+(process.argv[3]||1),to=+(process.argv[4]||20);
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40(hero,{chDone:40,ch:20,tutWard:1,name:''});
 const {page,ctx}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:sv});
 const ev=s=>page.evaluate(x=>__ev(x),s);
 const out={};
 for(let c=from-1;c<to;c++){
  await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());window.__c25={say,go,sfx,pm:S.pmode,ch:S.ch};say=()=>Promise.resolve();go=()=>{};sfx=()=>{};S.pmode='c25';S.ch=${c};S.screen='story';SCREENS.story()})()`);
  await page.waitForTimeout(700);
  const pages=[];
  for(let k=0;k<10;k++){
   const has=await ev(`!!document.querySelector('.story .scard')`);if(!has)break;
   const t=await ev(`(()=>{const sc=document.querySelector('.story .scard');const tx=sc.querySelector('.stext,.scroll');return tx?tx.textContent.trim().slice(0,60):''})()`);
   const el=await page.$('.story .scard .scene');
   const fn=`${hero[0]}_c${String(c+1).padStart(2,'0')}_p${k}.png`;
   if(el){await page.waitForTimeout(300);await el.screenshot({path:'shots/'+fn})}
   pages.push({k,t,img:el?fn:null});
   const nx=await ev(`(()=>{const n=document.querySelector('.story .scard #next');if(!n)return false;n.disabled=false;n.click();return true})()`);
   if(!nx)break;await page.waitForTimeout(500);
  }
  await ev(`(()=>{const o=window.__c25;say=o.say;go=o.go;sfx=o.sfx;S.pmode=o.pm;S.ch=o.ch})()`);
  out[c+1]=pages;
 }
 console.log(JSON.stringify(out));
 console.error('errs',JSON.stringify(errs.filter(e=>!/promo.json/.test(e)).slice(0,10)));
 await ctx.close();await b.close()})();
