// 結合韻直式兩格：照筆順寫上格、再寫下格，看有沒有自動換格、最後念「你會寫ㄧㄠ了！」
const L=require('../../s7/lib.js');const {chromium}=require('playwright');
const VP=process.env.VP==='phone'?{width:390,height:844}:{width:1180,height:820};const STG=process.env.STG||'3';
(async()=>{const b=await chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:VP,save:L.save40('princess',{chDone:60,ch:58,progs:Array(60).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`setCh(58);startLevel(0)`);await page.waitForTimeout(800);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);
for(const c of (process.argv[2]||'ㄧㄠ,ㄨㄛ,ㄩㄝ').split(',')){await ev(`hush();S.lock=false;S.qs=['write:${c}:${STG}','quiz:非洲草原'];S.q=0;renderQ()`);
 const parts=await ev(`JSON.stringify(__WR10.combo['${c}'])`);const P=JSON.parse(parts);
 for(let pi=0;pi<2;pi++){for(let k=0;k<80;k++){const s=await ev(`JSON.stringify(__WR.state()||{})`);const st=JSON.parse(s);if(st.ch===P[pi]&&st.phase==='write')break;await page.waitForTimeout(250)}
  await page.waitForTimeout(700);const pts=JSON.parse(await ev(`JSON.stringify(__WR.CH['${'${'}P[pi]}'].forms[0].map(E=>E.points))`.replace('${P[pi]}',P[pi])));
  const box=await page.$eval('.wr99 .wrbox',e=>{const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}});
  console.log(c,P[pi],'box',Math.round(box.x),Math.round(box.y),Math.round(box.w));
  for(const st of pts){const q=a=>[box.x+a[0]/100*box.w,box.y+a[1]/100*box.h];const p0=q(st[0]);await page.mouse.move(p0[0],p0[1]);await page.mouse.down();
   for(let i=1;i<st.length;i++){const a=st[i-1],bb=st[i];const n=Math.max(2,Math.round(Math.hypot(bb[0]-a[0],bb[1]-a[1])/2));for(let k=1;k<=n;k++){const r=q([a[0]+(bb[0]-a[0])*k/n,a[1]+(bb[1]-a[1])*k/n]);await page.mouse.move(r[0],r[1])}}
   await page.mouse.up();await page.waitForTimeout(450)}
  if(pi===0){await page.waitForTimeout(1500);await page.screenshot({path:`shots/cb_${c}_mid${process.env.VP==='phone'?'_ph':''}.jpg`,type:'jpeg',quality:75})}}
 let ok=false;for(let k=0;k<20&&!ok;k++){ok=await ev('S.lock');await page.waitForTimeout(200)}
 console.log(c,ok?'兩格寫完 OK':'沒寫完',await ev(`(document.querySelector('.stage .prompt')||{}).textContent||''`));await page.waitForTimeout(2500)}
console.log('ERRS',errs.filter(e=>!/promo.json/.test(e)).slice(0,5));await b.close()})();
