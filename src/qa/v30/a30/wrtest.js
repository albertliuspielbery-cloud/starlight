// 寫字實測：每個新字出 write:<字>:3（自己寫），用滑鼠照路線寫（加一點手抖），看有沒有寫完（.wrwin）
const L=require('../../s7/lib.js');const {chromium}=require('playwright');const fs=require('fs');
const D=JSON.parse(fs.readFileSync('wr/dump10.json','utf8'));const ST=process.env.STG||'3';
(async()=>{const b=await chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:60,ch:55,progs:Array(60).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`setCh(55);startLevel(0)`);await page.waitForTimeout(800);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);
const ONLY=process.argv.slice(2);for(const c of Object.keys(D).filter(c=>!ONLY.length||ONLY.includes(c))){await ev(`hush();S.lock=false;S.qs=['write:${c}:${ST}','quiz:亞洲鄰居'];S.q=0;renderQ()`);
 // 等示範結束、輪到寫
 for(let k=0;k<60;k++){const ph=await ev(`(()=>{const s=window.__WR&&__WR.state&&__WR.state();return s?s.phase:''})()`);if(ph==='write')break;await page.waitForTimeout(250)}await page.waitForTimeout(600);
 const box=await page.$eval('.wr99 svg.wrb',e=>{const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}});
 const P=(a)=>[box.x+a[0]/100*box.w+(Math.random()-.5)*1.5,box.y+a[1]/100*box.h+(Math.random()-.5)*1.5];
 for(const st of D[c].f[0]){const p0=P(st[0]);await page.mouse.move(p0[0],p0[1]);await page.mouse.down();
  for(let i=1;i<st.length;i++){const a=st[i-1],bb=st[i];const n=Math.max(2,Math.round(Math.hypot(bb[0]-a[0],bb[1]-a[1])/2));for(let k=1;k<=n;k++){const q=P([a[0]+(bb[0]-a[0])*k/n,a[1]+(bb[1]-a[1])*k/n]);await page.mouse.move(q[0],q[1])}}
  await page.mouse.up();await page.waitForTimeout(500)}
 let ok=false;for(let k=0;k<20&&!ok;k++){ok=await page.$('.wr99 .wrwin')!==null||await ev('S.lock');await page.waitForTimeout(200)}
 const s=await ev(`JSON.stringify((window.__WR&&__WR.state&&__WR.state())||{})`);
 console.log(c,ok?'寫完 OK':'沒寫完',s.slice(0,120));
 await page.waitForTimeout(2600)}
console.log('ERRS',errs.filter(e=>!/promo.json/.test(e)).slice(0,5));await b.close()})();
