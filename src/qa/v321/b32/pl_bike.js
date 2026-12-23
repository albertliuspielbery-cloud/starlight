// 腳踏車小路新事件（小鴨過馬路、球滾到路邊按鈴）：VP=phone 用 iPhone 尺寸
const L=require('../../s7/lib.js');const {chromium}=require('playwright');
const PH=process.env.VP==='phone';const VP=PH?{width:390,height:844}:{width:1180,height:820};const SUF=PH?'_ph':'';const DIFF=process.env.DIFF||'mid';
(async()=>{const b=await chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:VP,v2:{s3pw:1,gateTour:1},save:L.save40('princess',{chDone:60,ch:59,progs:Array(60).fill(10),wallet:500,tutWard:1})});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 console.log('hooked:',await ev(`!!(window.__BK30&&__BK30.hooked)`));
 await ev(`(()=>{S.rest=0;try{TM.since=0;TM.restUntil=0;V2.dayLimit=0}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());go('bike8')})()`);
 await page.waitForSelector('#bk8start',{timeout:15000});await page.waitForTimeout(800);
 await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove());document.querySelector('#bk8diffs .ch5opt[data-v="${DIFF}"]').click();document.querySelector('#bk8start').click()`);
 for(let i=0;i<4;i++){await page.waitForTimeout(900);const r=await ev(`(()=>{const t=document.querySelector('#bk8tap');if(!t)return null;const b=t.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]})()`);if(!r)break;await page.mouse.click(r[0],r[1])}
 await page.waitForFunction(()=>window.__BK8&&__BK8.G&&__BK8.G().G&&document.querySelector('#bk8peds'),null,{timeout:15000});await page.waitForTimeout(2500);
 console.log('plan:',await ev(`JSON.stringify(__BK8.G().G.ev30)`));
 const draw=async()=>{const pts=await ev(`(()=>{const o=__BK8.G();const G=o.G;const svg=document.querySelector('#bk8map');const m=svg.getScreenCTM();const i=G.route.indexOf(G.pos);return G.route.slice(Math.max(0,i)).map(n=>{const p=o.XY(n);const q=svg.createSVGPoint();q.x=p[0];q.y=p[1];const r=q.matrixTransform(m);return [r.x,r.y]})})()`);
  if(pts.length<2)return false;await page.mouse.move(pts[0][0],pts[0][1]);await page.mouse.down();
  for(let i=1;i<pts.length;i++){const a=pts[i-1],c=pts[i];for(let k=1;k<=10;k++)await page.mouse.move(a[0]+(c[0]-a[0])*k/10,a[1]+(c[1]-a[1])*k/10)}
  await page.mouse.up();return true};
 await draw();const seen={};let shots=0;
 for(let t=0;t<160;t++){await page.waitForTimeout(500);
  const s=await ev(`(()=>{const o=__BK8.G();const G=o.G;const e=document.querySelector('#bk30ev');return {done:G.done,busy:G.busy,ev:e?e.children.length:0,bell:!!document.querySelector('.bk30bell'),ok:!document.querySelector('#bk8ok').hidden,bub:document.querySelector('#bk8bub').textContent,ev30:(G.ev30||[]).map(x=>x.kind+':'+x.done).join(','),n:G.ev30n}})()`);
  if(s.ev&&/小鴨要過/.test(s.bub)&&!seen.dm){seen.dm=1;await page.waitForTimeout(1800);await page.screenshot({path:`shots/bk30_duckmid${SUF}.jpg`,type:'jpeg',quality:75})}
  if(s.ev&&!seen[s.bub]){seen[s.bub]=1;console.log(t,'event:',s.bub,'ev30',s.ev30,'n',s.n);if(shots<4){shots++;await page.screenshot({path:`shots/bk30_${shots}${SUF}.jpg`,type:'jpeg',quality:75})}}
  if(s.done){console.log('done',s.ev30);break}
  if(s.bell){await page.waitForTimeout(600);await ev(`(()=>{const b=document.querySelector('.bk30bell');if(b)b.click()})()`);console.log(t,'rang bell')}
  else if(s.ok){await ev(`(()=>{const b=document.querySelector('#bk8ok');if(b&&!b.hidden)b.click()})()`)}
  else if(!s.busy&&t%6===5){await draw()}}
 await page.screenshot({path:`shots/bk30_end${SUF}.jpg`,type:'jpeg',quality:70});
 console.log('ERRS',errs.filter(e=>!/promo|Failed to load/.test(e)));await b.close()})();
