// 2.8 效能：iPhone 390×844，換裝間（寵物頁，很多寵物）、房間；lite 關掉；10 秒 rAF 間隔、長任務
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const out=[];
 for(const H of ['princess']){const errs=[];
  const {page}=await L.open(b,{ver:'app',hero:H,owned:['full'],errs,vp:{width:390,height:844},save:L.save40(H,{tutWard:1,chDone:56,ch:54,progs:Array(55).fill(10),look:{dress:'royal',head:'crown',prop:'wand',back:'fairy',pet:'camel9',petacc:'pbow'}})});
  const E=s=>page.evaluate(s=>__ev(s),s);const w=ms=>page.waitForTimeout(ms);
  await page.evaluate(()=>{window.__lt=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push(e.duration)}).observe({type:'longtask',buffered:false})}catch(e){}});
  const meas=async(label)=>{await E(`(S.lite=false,document.body.classList.remove('lite'),1)`);await w(500);
   const r=await page.evaluate(()=>new Promise(res=>{window.__lt=[];const d=[];let last=performance.now();const t0=last;const f=t=>{d.push(t-last);last=t;if(t-t0<10000)requestAnimationFrame(f);else{d.sort((a,b)=>a-b);const avg=d.reduce((a,b)=>a+b,0)/d.length;
     res({frames:d.length,avg:+avg.toFixed(1),fps:+(1000/avg).toFixed(1),p95:+d[Math.floor(d.length*.95)].toFixed(1),max:+d[d.length-1].toFixed(1),over50:d.filter(x=>x>50).length,longtasks:window.__lt.length,ltMax:Math.round(Math.max(0,...window.__lt)),lite:document.body.classList.contains('lite'),pets:document.querySelectorAll('svg.p8r').length,petsAnim:document.querySelectorAll('svg.p8r.g7on,svg.p8r.p8w').length,fx:document.querySelectorAll('svg.fx8on').length})}};requestAnimationFrame(f)}));
   out.push(label+' '+JSON.stringify(r));console.log(label,JSON.stringify(r))};
  // 空白基準：首頁
  await E(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),going=false,go('title'),1)`);await w(1500);await L.closeOverlays(page);await meas('首頁');
  await E(`(typeof ITEMS!=='undefined'&&ITEMS.forEach(i=>S.owned.includes(i.id)||S.owned.push(i.id)),going=false,go('wardrobe'),1)`);await w(1500);await L.closeOverlays(page);
  await page.evaluate(()=>{const t=[...document.querySelectorAll('button.w90tab')].find(e=>e.dataset.t==='pets');t&&t.click()});await w(1200);await L.closeOverlays(page);
  await meas('換裝間寵物頁');
  await E(`(going=false,go('room'),1)`);await w(1500);await L.closeOverlays(page);await meas('房間');
  // 對照：同一台機器把 2.8 新動畫關掉（lite）
  await E(`(S.lite=true,document.body.classList.add('lite'),1)`);await w(400);
  const r=await page.evaluate(()=>new Promise(res=>{const d=[];let last=performance.now();const t0=last;const f=t=>{d.push(t-last);last=t;if(t-t0<5000)requestAnimationFrame(f);else{const avg=d.reduce((a,b)=>a+b,0)/d.length;res({avg:+avg.toFixed(1),fps:+(1000/avg).toFixed(1)})}};requestAnimationFrame(f)}));
  console.log('房間 lite 對照 5 秒',JSON.stringify(r));
  console.log('errs',errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).slice(0,5));await page.close()}
 await b.close()})();
