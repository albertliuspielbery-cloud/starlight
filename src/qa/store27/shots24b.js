// App 2.4 商店截圖原始畫面（照 store20/shots20.js）。iPhone 440x956@3、iPad 1032x1376@2。存 raw/<dev>-<key>.png
// DEVS=iphone,ipad ONLY=key,...  SCALE=1（試拍）  2026-12-01 星光工作室 Starlight Studio
const L=require('./lib');const OUT=__dirname+'/raw/';
const DEVS=(process.env.DEVS||'iphone,ipad').split(','),ONLY=process.env.ONLY?process.env.ONLY.split(','):null;const want=k=>!ONLY||ONLY.includes(k);
const look={dress:'explorer9',head:'explorerhat9',pet:'camel9'};
(async()=>{const b=await L.chromium.launch();
for(const dev of DEVS){
 const p=await L.open(b,{dev,scale:process.env.SCALE?+process.env.SCALE:undefined,v2:{gateTour:1,parkTour:1,parkSeen:{puzzle9:3,bath24:3}},
  save:L.save55('princess',{look,owned:['explorer9','explorerhat9','camel9','coat9','earmuff9','puppy']})});
 const scrub=()=>p.evaluate(()=>{document.querySelectorAll('#toast,.toast,.coach,.coachmark,[class*="coach"]').forEach(o=>o.remove())});
 const shot=async k=>{await p.waitForTimeout(400);await scrub();await p.screenshot({path:`${OUT}${dev}-${k}.png`});
  console.log(dev,k,await L.ev(p,'S.screen'),'ov',await p.evaluate(()=>document.querySelectorAll('.overlay').length))};
 // 關卡題目：題目文字符合 re 為止
 const level=async(ch,lv,t,re,wait=1800)=>{let txt='';for(let i=0;i<10;i++){await L.clean(p);await L.ev(p,`(()=>{S.pmode=null;setCh(${ch-1});S.prog=10;startLevel(${lv});S.qs[0]=${JSON.stringify(t)}})()`);await p.waitForTimeout(1300);
   await p.evaluate(()=>{const o=document.querySelector('.overlay');if(o){const x=o.querySelector('button');if(x)x.click()}});await p.waitForTimeout(wait);
   txt=await p.evaluate(()=>{const e=document.querySelector('.stage .qtext,.stage .bubble,.qbox,.stage');return e?e.innerText.replace(/\s+/g,' ').slice(0,80):''});if(!re||re.test(txt))break}
  await L.ev(p,'hush()');await p.waitForTimeout(1500);await L.ev(p,`(()=>{try{hush()}catch(e){}document.querySelectorAll('#toast,.toast,.coach').forEach(o=>o.remove())})()`);console.log(' q:',txt.slice(0,60))};
 if(want('spin51'))  {await level(51,0,'spin9:tw_day',null);await shot('spin51')}
 if(want('find52'))  {await level(52,0,'find9:tw',null);await shot('find52')}
 if(want('pa52'))    {await level(52,3,'find9:pa',null);await shot('pa52')}
 if(want('land52'))  {await level(52,6,'land9:tw',null);await shot('land52')}
 if(want('q51'))     {await level(51,9,'quest9:51',null,3000);await shot('q51')}
 if(want('q52'))     {await level(52,9,'quest9:52',null,3000);await shot('q52')}
 if(want('q51b'))    {await level(51,9,'quest9:51',null,3000);await L.ev(p,'S.__step()');await p.waitForTimeout(+(process.env.QW||6000));await L.ev(p,'hush()');await p.waitForTimeout(1200);console.log(' q:',await p.evaluate(()=>{const e=document.querySelector('.stage .qtext,.stage .bubble,.qbox,.stage');return e?e.innerText.replace(/\s+/g,' ').slice(0,80):''}));await shot('q51b')}
 if(want('quiz51'))  {await level(51,1,'quiz:圓圓地球',null);await shot('quiz51')}
 if(want('quiz52'))  {await level(52,1,'quiz:七大洲',null);await shot('quiz52')}
 // 世界大拼圖：拼到一半
 if(want('pz')){const d=process.env.PZD||'easy',n=+(process.env.PZN||3);
  // 重開到順序好看為止：先拼的四塊有亞洲、大洋洲、沒有南極洲，手上拿的是非洲／南美洲／北美洲
  for(let tr=0;tr<30;tr++){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('puzzle9')})()`);await p.waitForTimeout(1500);await scrub();
   await p.evaluate(d=>{const o=document.querySelector('#pz9diffs .ch5opt[data-v="'+d+'"]');o&&o.click()},d);await p.waitForTimeout(300);
   await p.evaluate(()=>document.querySelector('#pz9start').click());await p.waitForTimeout(1500);await L.ev(p,'hush()');
   const td=await p.evaluate(()=>window.__PZ9.G().todo.slice());const f4=td.slice(0,n);
   if(!process.env.PZGOOD||(f4.includes('as')&&f4.includes('oc')&&!f4.includes('an')&&['af','sa','na'].includes(td[n]))){console.log(' try',tr,td.join(','));break}}
  const order=(process.env.PZK||'').split(',').filter(Boolean);
  const ks=order.length?order:await p.evaluate(n=>window.__PZ9.G().todo.slice(0,n),n);
  for(const k of ks){const q=await p.evaluate(k=>{const e=document.querySelector('.pz9pc[data-k="'+k+'"]');if(!e)return null;const b=e.getBoundingClientRect();return {bx:b.left+b.width/2,by:b.top+b.height/2}},k);
   if(!q){console.log(' no piece',k);continue}
   const t=await p.evaluate(k=>{const C={as:[95,50],eu:[18,52],af:[20,6],na:[-100,46],sa:[-60,-14],oc:[134,-25],an:[150,-74]};const sv=document.querySelector('#pz9map svg');const m=sv.getScreenCTM();const [lon,lat]=C[k];return {x:m.a*(lon<-26?lon+360+26:lon+26)+m.e,y:m.d*(84-lat)+m.f}},k);
   await p.mouse.move(q.bx,q.by);await p.mouse.down();await p.mouse.move(q.bx+20,q.by+20,{steps:3});await p.mouse.move(t.x,t.y,{steps:8});await p.mouse.up();await p.waitForTimeout(1400)}
  if(process.env.PZHOLD){const k=process.env.PZHOLD==='next'?await p.evaluate(n=>window.__PZ9.G().todo[n],n):process.env.PZHOLD;const q=await p.evaluate(k=>{const e=document.querySelector('.pz9pc[data-k="'+k+'"]');if(!e)return null;const b=e.getBoundingClientRect();return {bx:b.left+b.width/2,by:b.top+b.height/2}},k);
   const t=await p.evaluate(k=>{const C={as:[95,50],eu:[18,52],af:[20,6],na:[-100,46],sa:[-60,-14],oc:[134,-25],an:[150,-74]};const sv=document.querySelector('#pz9map svg');const m=sv.getScreenCTM();const [lon,lat]=C[k];return {x:m.a*(lon<-26?lon+360+26:lon+26)+m.e,y:m.d*(84-lat)+m.f}},k);
   const f=+(process.env.PZF||0.7);if(q){await p.mouse.move(q.bx,q.by);await p.mouse.down();await p.mouse.move(q.bx+10,q.by-10,{steps:3});await p.mouse.move(q.bx+(t.x-q.bx)*f,q.by+(t.y-q.by)*f+(+(process.env.PZDY||0)),{steps:10});p.__held=1}}
  console.log(' placed',await p.evaluate(()=>[...window.__PZ9.G().placed].join(',')),'todo',await p.evaluate(()=>window.__PZ9.G().todo.join(',')));
  await p.waitForTimeout(+(process.env.PZW||2500));await L.ev(p,'hush()');await shot('pz')}

 // 世界大拼圖：拼完捲成地球（轉一轉找台灣那一步）
 if(want('pzglobe')){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('puzzle9')})()`);await p.waitForTimeout(1500);await scrub();
  await p.evaluate(()=>{const o=document.querySelector('#pz9diffs .ch5opt[data-v="mid"]');o&&o.click()});await p.waitForTimeout(300);
  await p.evaluate(()=>document.querySelector('#pz9start').click());await p.waitForTimeout(1500);await L.ev(p,'hush()');
  await p.evaluate(()=>window.__PZ9.auto());for(let i=0;i<60;i++){await p.waitForTimeout(300);if(await p.evaluate(()=>window.__PZ9.G().phase==='globe'&&!!window.__PZ9.G().gl))break}
  await p.waitForTimeout(+(process.env.GW||4500));const lon=+(process.env.GLON||105);await p.evaluate(lon=>window.__PZ9.G().gl.set(lon),lon);await p.waitForTimeout(900);await L.ev(p,'hush()');
  console.log(' phase',await p.evaluate(()=>window.__PZ9.G().phase),await p.evaluate(()=>document.querySelector('#screen').innerText.replace(/\s+/g,' ').slice(0,120)));await shot('pzglobe')}
 // 刷牙：選牙刷→擠牙膏→刷牙
 if(want('paste')||want('brushing')){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('bath24')})()`);await p.waitForTimeout(1800);await scrub();
  await L.ev(p,`window.__BT24.G().start('brush')`);await p.waitForTimeout(2200);
  const c=await p.evaluate(()=>{const e=document.querySelector('.bt24cup[data-cup="kid"]');if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height*.3}});
  if(c)await p.mouse.click(c.x,c.y);else console.log(' no kid cup');await p.waitForTimeout(3200);
  const P=await p.evaluate(()=>window.__BT24.art.PASTE);console.log(' PASTE',JSON.stringify(P));
  const f=(P.LO+P.HI)/2;await p.evaluate(([P,f])=>{const h=window.__BT24.G().G.h;h.down({x:P.X0,y:150});for(let i=1;i<=10;i++)h.move({x:P.X0+(P.X1-P.X0)*f*i/10,y:150})},[P,f]);await p.waitForTimeout(500);
  if(want('paste')){await L.ev(p,'hush()');await shot('paste')}
  await p.evaluate(()=>{const h=window.__BT24.G().G.h;h.up({})});await p.waitForTimeout(4200);
  // 刷兩區，讓畫面有刷亮的牙齒
  const NZ=+(process.env.NZ||2);await p.evaluate(async NZ=>{const w=t=>new Promise(r=>setTimeout(r,t));const T=window.__BT24.art.TEETH;
   for(let z=0;z<NZ;z++){const t=T.T.find(q=>T.Z[z].includes(q.i));const cx=t.x+t.w/2,cy=t.y+t.h/2;const H=window.__BT24.G().G.h;H.down({x:cx,y:cy});for(let k=0;k<+(window.__NM||13);k++){H.move({x:cx+(k%2?6:-6),y:cy});await w(30)}H.up({x:cx,y:cy});await w(900)}},NZ);
  await p.waitForTimeout(1500);await L.ev(p,'hush()');console.log(' tip',await p.evaluate(()=>(document.querySelector('#bt24tip')||{}).textContent));await shot('brushing')}
 // 浴室
 if(want('brush')||want('pet')||want('bmenu')){
  for(const m of ['bmenu','brush','pet']){if(!want(m))continue;
   await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('bath24')})()`);await p.waitForTimeout(1800);await scrub();
   if(m!=='bmenu'){await L.ev(p,`window.__BT24.G().start('${m}')`);await p.waitForTimeout(2000)}
   if(m==='pet'&&process.env.PETSTEP){// 請大人→沖濕→擠洗毛精→搓泡泡
    await p.evaluate(()=>{const b=document.querySelector('#bt24adult');b&&b.click()});await p.waitForTimeout(4500);
    // 沖濕：拿蓮蓬頭在寵物身上繞
    await p.evaluate(async()=>{const H=()=>window.__BT24.G().G.h;const w=t=>new Promise(r=>setTimeout(r,t));H().down({x:250,y:205});for(let i=0;i<80;i++){const a=i/6;H()&&H().move&&H().move({x:250+60*Math.cos(a),y:200+40*Math.sin(a)});await w(40)}H()&&H().up&&H().up({x:250,y:205})});
    await p.waitForTimeout(2200);
    // 點洗毛精，再搓出幾顆泡泡（不要搓完）
    await p.evaluate(()=>{const h=window.__BT24.G().G.h;h&&h.down({x:440,y:116})});await p.waitForTimeout(700);
    const NB=+(process.env.NB||9);
    await p.evaluate(async NB=>{const H=()=>window.__BT24.G().G.h;const w=t=>new Promise(r=>setTimeout(r,t));const pts=[[250,205],[218,218],[282,218],[235,242],[265,242],[250,182],[205,238],[295,238],[250,258],[228,196],[272,196],[250,225]].slice(0,NB);
     let last=pts[0];H().down({x:last[0],y:last[1]});for(const [x,y] of pts){for(let s=1;s<=6;s++){H().move({x:last[0]+(x-last[0])*s/6,y:last[1]+(y-last[1])*s/6});await w(25)}last=[x,y];await w(60)}H().up({x:last[0],y:last[1]})},NB);
    await p.waitForTimeout(1600);
   }
   await L.ev(p,'hush()');await shot(m)}}
 console.log(dev,'errs',p.errs);await p.ctx.close()}
await b.close()})();
