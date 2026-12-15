// 第 1～55 章題目畫面背景＋人物比例（2026-12-03 星光工作室）
const L=require('../../s7/lib');const fs=require('fs');
const OUT=__dirname+'/work/';
const C0=+(process.argv[2]||1),C1=+(process.argv[3]||55);
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2:{s3pw:1,gateTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 const info=[];
 const bb=`(sel=>{const e=document.querySelector(sel);if(!e)return null;const s=e.querySelector('svg')||e;const r=s.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]})`;
 const start=async(c,l,off)=>{await ev(`(()=>{try{hush()}catch(e){}if(window.__art24&&__art24.scene)__art24.scene.off=${off?'true':'false'};document.querySelectorAll('.stage').forEach(x=>x.dataset.old=1);document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null;setCh(${c});S.prog=10;S.diff='hard';startLevel(${l})})()`);
  for(let k=0;k<40;k++){if(await ev(`!!(S.screen==='stage'&&document.querySelector('.stage:not([data-old]) .play'))`).catch(()=>false))break;await page.waitForTimeout(100)}
  await page.waitForTimeout(900)};
 for(let c=C0-1;c<C1;c++){
  const o={c:c+1};
  await start(c,0,false);
  o.introHelper=await ev(`${bb}('.stage .overlay .face')`);
  await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
  const qi=await ev(`Math.max(0,S.qs.findIndex(t=>/^quiz/.test(t)))`);
  await ev(`(()=>{try{hush()}catch(e){}S.q=${qi};renderQ(false)})()`);await page.waitForTimeout(1300);
  Object.assign(o,await ev(`(()=>{const st=document.querySelector('.stage');const d=st&&st.querySelector(':scope>.rd40sbg');const sv=d&&d.querySelector('svg');
   const veil=sv?[...sv.querySelectorAll('rect')].filter(r=>/^#F/i.test(r.getAttribute('fill')||'')&&+r.getAttribute('opacity')>0&&(+r.getAttribute('width')||0)>=st.clientWidth*.9&&(+r.getAttribute('height')||0)>=st.clientHeight*.5).map(r=>r.getAttribute('opacity')):[];
   const dk=d&&d.querySelector('i');const dec=st&&st.querySelector(':scope>.decor');
   return {bg:CHAPTERS[S.ch].bg,rd40:!!d,cls:d?d.className:'',nodes:sv?sv.querySelectorAll('*').length:0,veil,dark:dk?getComputedStyle(dk).backgroundImage.slice(0,90)+' op='+getComputedStyle(dk).opacity:'',decor:dec?(getComputedStyle(dec).display!=='none'):false,
    decorNodes:dec?dec.querySelectorAll('*').length:0,pr:${bb}('.stage .team .pr')||${bb}('.stage .team svg:last-child'),pet:${bb}('.stage #pet'),helper:${bb}('.stage #helper'),q:S.qs[S.q]}})()`));
  await page.screenshot({path:OUT+`st_${String(c+1).padStart(2,'0')}.png`});
  await page.addStyleTag({content:'.stage .play,.stage .talk,.stage .cast,.stage .qdots{visibility:hidden!important}'}).catch(()=>{});
  await page.waitForTimeout(150);await page.screenshot({path:OUT+`bare_${String(c+1).padStart(2,'0')}.png`});
  await ev(`document.querySelectorAll('style').forEach(s=>{if(/visibility:hidden!important/.test(s.textContent)&&/\\.stage \\.play/.test(s.textContent))s.remove()})`);
  if(c<11){await start(c,0,true);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
   o.offNodes=await ev(`(()=>{const sv=document.querySelector('.stage>.rd40sbg svg');return sv?sv.querySelectorAll('*').length:0})()`);
   await page.addStyleTag({content:'.stage .play,.stage .talk,.stage .cast,.stage .qdots{visibility:hidden!important}'});await page.waitForTimeout(300);
   await page.screenshot({path:OUT+`bareoff_${String(c+1).padStart(2,'0')}.png`});
   await ev(`document.querySelectorAll('style').forEach(s=>{if(/visibility:hidden!important/.test(s.textContent)&&/\\.stage \\.play/.test(s.textContent))s.remove()})`);
   await ev(`__art24.scene.off=false`)}
  info.push(o);console.log(JSON.stringify(o).slice(0,400));
  fs.writeFileSync(OUT+`stage_${C0}_${C1}.json`,JSON.stringify(info,null,0))}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)).slice(0,10));
 await b.close()})();
