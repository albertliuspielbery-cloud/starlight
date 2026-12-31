// 3.5（2027-01-01）從 rec34.js 抄來，加換裝間（ward）、塗色本（color）；全部用白天。
// 3.3（2026-12-25）從 rec30.js 抄來，加迷宮、積木塔、心情題、寵物遊戲室、大地圖。
// M30：App 預覽影片的真實畫面錄影（CDP screencast，jpeg 92），存 vid/<scene>/f_<序號>.jpg 和 times.json。
// SCENES=pin,write,help,report,title  HERO=princess  2026-12-08 星光工作室 Starlight Studio
const L=require('../shots35/lib');const fs=require('fs');const E=process.env;
const SCENES=(E.SCENES||'pin,write,help,report,title').split(',');
const SEED=fs.readFileSync(__dirname+'/../shots35/shots33.js','utf8').match(/const SEED=`([\s\S]*?)`;/)[1];
(async()=>{const b=await L.chromium.launch();
 const hero=E.HERO||'princess';
 // 畫質：App 用 iPhone 大小（443x960）跑在 iframe 裡，外面放大 2 倍，錄 886x1920（screencast 只給 CSS 像素，所以這樣放大才清楚）
 const VS=+(E.VS||2);const ctx=await b.newContext({viewport:{width:Math.round(443*VS),height:Math.round(960*VS)},deviceScaleFactor:1,isMobile:false,hasTouch:true,serviceWorkers:'block'});
 const top=await ctx.newPage();top.errs=[];
 await top.route(/promo\.json/,r=>r.fulfill({status:404,body:''}));
 await top.route('**/__wrap30.html',r=>r.fulfill({status:200,contentType:'text/html',body:'<!DOCTYPE html><html><body style="margin:0;background:#000;overflow:hidden"><iframe id="app" src="/index.html" style="width:443px;height:960px;border:0;transform:scale('+VS+');transform-origin:0 0"></iframe></body></html>'}));
 const sv=L.save55(hero,{chDone:75,ch:74,progs:Array(75).fill(10),stars:Object.fromEntries(Array.from({length:750},(_,i)=>[(i/10|0)+'-'+i%10,(i*7)%5?3:2])),room:{wall:'blue',bed:'canopy',rug:'rainbow'},liteUser:true,lite:false});const v2={listenFirst:false,s3pw:1,seenWorld:1,tutDone:1,parkTour:1,onb:1,gateTour:1,festAutoOff:true,mz36:{lv:13,d:[2,1,1,1,1,1,1,1,1,1,1,1],s:21},cast36:{m:{ruby:'12/27',mia:'12/28',leo:'12/29'},d:''},parkSeen:{puzzle9:3,bath24:3,vine6:3,chef5:3,photo8:3}};
 await top.addInitScript(([hero,sv,v2])=>{try{if(window.top===window)return;const S=Storage.prototype.setItem;if(!sessionStorage.getItem('__init')){sessionStorage.setItem('__init','1');localStorage.clear();
   S.call(localStorage,'pp4prof',JSON.stringify({cur:'c1',next:2,kids:[{id:'c1',hero,chosen:1}]}));S.call(localStorage,hero==='prince'?'pp4:prince':'pp4',JSON.stringify(sv));
   S.call(localStorage,'pp4v2',JSON.stringify(v2));S.call(localStorage,'__iapmock_owned','["full"]');S.call(localStorage,'pp4iap','["full"]');S.call(localStorage,'pp4promoCfg',JSON.stringify({start:'2026-01-01',days:30}))}}catch(e){}},[hero,sv,v2]);
 await top.addInitScript(t=>{window.__TOD36=t},E.TOD||'day');
 await top.addInitScript(fs.readFileSync(__dirname+'/../../iapmock.js','utf8'));
 const SLOW=+(E.SLOW||1);
 if(SLOW!==1)await top.addInitScript(K=>{if(window.top===window||window.__slow30)return;window.__slow30=K;
  const oST=window.setTimeout.bind(window),oSI=window.setInterval.bind(window),oPN=performance.now.bind(performance),oDN=Date.now,oRAF=window.requestAnimationFrame.bind(window);
  const p0=oPN(),d0=oDN();performance.now=()=>p0+(oPN()-p0)/K;Date.now=()=>d0+(oDN()-d0)/K;
  window.setTimeout=(f,d,...a)=>oST(f,(+d||0)*K,...a);window.setInterval=(f,d,...a)=>oSI(f,(+d||0)*K,...a);
  window.requestAnimationFrame=cb=>oRAF(()=>cb(performance.now()))},SLOW);
 top.on('pageerror',e=>top.errs.push('pageerror: '+e.message));
 await top.goto((E.APPBASE||'http://127.0.0.1:8982')+'/__wrap30.html');
 let fr=null;for(let i=0;i<200&&!fr;i++){await top.waitForTimeout(300);fr=top.frames().find(f=>/index\.html/.test(f.url()))}
 await fr.waitForFunction(()=>typeof window.__ev==='function'&&document.querySelector('#screen'),null,{timeout:90000});await top.waitForTimeout(3000);
 // p＝App 的 iframe（evaluate 都在裡面跑）；滑鼠座標要乘 2
 const p=fr;p.errs=top.errs;p.waitForTimeout=t=>top.waitForTimeout(t*SLOW);p.context=()=>ctx;p.mouse={click:(x,y)=>top.mouse.click(x*VS,y*VS),move:(x,y,o)=>top.mouse.move(x*VS,y*VS,o),down:()=>top.mouse.down(),up:()=>top.mouse.up()};
 const cdp=await ctx.newCDPSession(top);const w=t=>top.waitForTimeout(t*SLOW);
 if(SLOW!==1){await cdp.send('Animation.enable');await cdp.send('Animation.setPlaybackRate',{playbackRate:1/SLOW})}
 let frames=[],dir='';
 cdp.on('Page.screencastFrame',async f=>{try{const i=frames.length;fs.writeFileSync(`${dir}/f_${String(i).padStart(5,'0')}.jpg`,Buffer.from(f.data,'base64'));frames.push(f.metadata.timestamp)}catch(e){}try{await cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId})}catch(e){}});
 const start=async k=>{dir=`${__dirname}/vid/${k}${hero==='prince'?'-b':''}`;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});frames=[];
  await cdp.send('Page.startScreencast',{format:'jpeg',quality:92,maxWidth:Math.round(443*VS),maxHeight:Math.round(960*VS),everyNthFrame:1})};
 const stop=async k=>{await cdp.send('Page.stopScreencast');await w(300);fs.writeFileSync(dir+'/times.json',JSON.stringify({slow:SLOW,t:frames}));
  const d=frames.length?(frames[frames.length-1]-frames[0])/SLOW:0;console.log(k,'frames',frames.length,'app sec',d.toFixed(2),'fps',(frames.length/Math.max(d,0.01)).toFixed(1))};
 const level=async(ch,lv,t)=>{await L.clean(p);await L.ev(p,`(()=>{S.pmode=null;setCh(${ch-1});S.prog=10;startLevel(${lv});S.qs[0]=${JSON.stringify(t)}})()`);await w(1300);
  await p.evaluate(()=>{const o=document.querySelector('.overlay');if(o){const x=o.querySelector('button');if(x)x.click()}})};
 const ans=()=>L.ev(p,'String(S.ans)');
 const scrub=()=>p.evaluate(()=>{document.querySelectorAll('#toast,.toast,.coach,.coachmark,[class*="coach"]').forEach(o=>o.remove())});
 for(const k of SCENES){
  if(k==='pin'){await level(5,0,'pin');await w(2600);await L.ev(p,'hush()');await scrub();await start(k);await w(1300);
   const a=await ans();await p.evaluate(a=>{const e=document.querySelector('#screen [data-v="'+a+'"]');e&&e.click()},a);await w(3400);await stop(k)}
  if(/^zy\d*$/.test(k)||k==='catch'){await level(+(E.ZCH||5),0,k!=='catch'?'zhuyin':'catch');await w(2400);await L.ev(p,'hush()');await scrub();await start(k);await w(1000);
   const a=await ans();console.log(' ans',a,await p.evaluate(()=>[...document.querySelectorAll('#screen [data-v]')].map(e=>e.dataset.v).join(',')));
   await p.evaluate(a=>{const e=document.querySelector('#screen [data-v="'+a+'"]');e&&e.click()},a);await w(3200);await stop(k)}
  if(k==='write'){await level(30,0,'write:ㄊ:1');await w(700);await start(k);await w(5600);await stop(k);await L.ev(p,'hush()')}
  if(k==='help'){await level(18,0,'letter');await w(2600);await L.ev(p,'hush()');await scrub();await start(k);await w(700);
   const a=await ans();await p.evaluate(a=>{const e=[...document.querySelectorAll('#screen [data-v]')].find(x=>x.dataset.v!==a);e&&e.click()},a);await w(1500);
   const pb=await p.evaluate(()=>{const e=document.querySelector('#pet');if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});if(pb)await p.mouse.click(pb.x,pb.y);await w(3800);await stop(k)}
  if(k==='report'){await L.clean(p);await L.ev(p,SEED);await L.ev(p,'__lrReport()');await w(1500);await start(k);await w(900);
   // 往下捲：從 node 一步一步設 scrollTop（不用頁面的計時器）
   const to=+(E.RSC||230),N=40;for(let n=0;n<=N;n++){const q=n/N,e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;
    await p.evaluate(y=>{const o=[...document.querySelectorAll('.overlay')].pop();const el=[o,...o.querySelectorAll('*')].find(e=>e.scrollHeight>e.clientHeight+40&&/(auto|scroll)/.test(getComputedStyle(e).overflowY));if(el)el.scrollTop=y},Math.round(to*e));await w(50)}
   await w(900);await stop(k)}
  if(k==='room'){await L.clean(p);await L.ev(p,`(()=>{try{if(window.CLOCK30){CLOCK30.ids.forEach(i=>CLOCK30.own(i));CLOCK30.set(${JSON.stringify(E.CLK||'cuckoo')})}}catch(e){}S.from='park';go('room')})()`);await w(1800);
   for(let i=0;i<3;i++){await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await w(500)}await w(1500);await L.ev(p,'hush()');await scrub();
   await p.evaluate(rx=>{[...document.querySelectorAll('#screen *')].filter(e=>e.scrollWidth>e.clientWidth+20&&getComputedStyle(e).overflowX!=='visible').forEach(e=>{e.scrollLeft=(e.scrollWidth-e.clientWidth)*rx})},+(E.RX||0.3));await w(400);
   await start(k);await w(900);
   const c=await p.evaluate(()=>{const e=document.querySelector('.clk30')||document.querySelector('[class*="rtclock"],#rtclock');if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});console.log(' clock',c);
   if(c&&!E.NOCLK)await p.mouse.click(c.x,c.y);await w(+(E.RW||3200));await stop(k)}
  if(k==='world'){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('puzzle9')})()`);await w(1500);await scrub();
   await p.evaluate(()=>{const o=document.querySelector('#pz9diffs .ch5opt[data-v="easy"]');o&&o.click()});await w(300);await p.evaluate(()=>{const b=document.querySelector('#pz9start');b&&b.click()});await w(1500);await L.ev(p,'hush()');
   await start(k);await w(500);await p.evaluate(()=>window.__PZ9&&window.__PZ9.auto());await w(+(E.WW||4500));await stop(k)}
  if(k==='vine'){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('vine6')})()`);await w(2000);
   await p.evaluate(()=>{const e=[...document.querySelectorAll('#screen button')].find(x=>/十個十個/.test(x.innerText.replace(/\s+/g,'')));e&&e.click()});await w(2200);await L.ev(p,'hush()');await scrub();
   const vs=await p.evaluate(()=>[...document.querySelectorAll('#screen [data-v],#screen button')].map(e=>(e.dataset.v||'')+'/'+e.innerText.replace(/\s+/g,'').slice(0,6)+'/'+e.className.slice(0,20)).join(' | '));console.log(' vine els',vs);
   await start(k);await w(800);
   for(const n of ['10','20','30']){let ok=false;for(let t=0;t<12&&!ok;t++){ok=await p.evaluate(n=>{const e=[...document.querySelectorAll('#screen .vn29vine')].find(x=>x.dataset.v===n);if(e){e.click();return true}return false},n);if(!ok)await w(200)}console.log('  tap',n,ok);await w(1500)}
   await w(600);await stop(k)}
  if(k==='passport'){await L.clean(p);await L.ev(p,`(()=>{try{S.chDone=Math.max(S.chDone||0,60)}catch(e){}S.from='park';go('pass30')})()`);await w(2200);
   const C=E.PCONT||'as';await p.evaluate(C=>{const b=document.querySelector('.ps30cc[data-c="'+C+'"]')||document.querySelector('.ps30cc:not(.lockd)');b&&b.click()},C);await w(+(E.PFLY||2600));await L.ev(p,'hush()');await scrub();
   await start(k);await w(900);
   await p.evaluate(()=>{const b=document.querySelector('.ps30heart');b&&b.click()});
   await L.ev(p,'(()=>{window.__r30=Math.random;Math.random=()=>0.999})()');await w(1400);await L.ev(p,'(()=>{if(window.__r30)Math.random=window.__r30})()');
   await w(300);await p.evaluate(()=>{const b=document.querySelector('.ps30o[data-i="0"]');b&&b.click()});await w(+(E.PQW||1800));
   await p.evaluate(()=>{const b=document.querySelector('.ps30stp')||document.querySelector('.ps30gs');b&&b.click()});await w(1600);await stop(k)}
  if(k==='hello59'){await level(59,0,'hello30');await w(2800);await L.ev(p,'hush()');await scrub();
   const a=await ans();console.log(' hello ans',a,await p.evaluate(()=>[...document.querySelectorAll('#screen [data-v]')].map(e=>e.dataset.v).join(',')));
   await start(k);await w(900);await p.evaluate(a=>{const e=document.querySelector('#screen [data-v="'+a+'"]');e&&e.click()},a);await w(2400);await stop(k)}
  if(k==='stamp'){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('pass30')})()`);await w(2200);
   await p.evaluate(()=>{const b=document.querySelector('.ps30cc[data-c="as"]')||document.querySelector('.ps30cc:not(.lockd)');b&&b.click()});await w(2600);await L.ev(p,'hush()');
   await p.evaluate(()=>{const b=document.querySelector('.ps30heart');b&&b.click()});
   await L.ev(p,'(()=>{window.__r30=Math.random;Math.random=()=>0.999})()');await w(1400);await L.ev(p,'(()=>{if(window.__r30)Math.random=window.__r30})()');
   await p.evaluate(()=>{const b=document.querySelector('.ps30o[data-i="0"]');b&&b.click()});await w(1900);await L.ev(p,'hush()');await scrub();
   await start(k);await w(500);await p.evaluate(()=>{const b=document.querySelector('.ps30stp')||document.querySelector('.ps30gs');b&&b.click()});await w(2200);await stop(k)}
  if(k==='pet'){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('pethouse')})()`);await w(2500);for(let i=0;i<3;i++){await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await w(500)}await w(1200);await L.ev(p,'hush()');await scrub();
   await start(k);await w(500);
   const b=await p.evaluate(()=>{const e=[...document.querySelectorAll('#screen button')].find(x=>/玩|抱|跳/.test(x.getAttribute('aria-label')||x.title||''))||document.querySelectorAll('#screen .pact,#screen [class*="act"] button')[0];if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,t:(e.getAttribute('aria-label')||e.className)}});console.log(' petbtn',b);
   if(b)await p.mouse.click(b.x,b.y);await w(+(E.PW||3000));await stop(k)}
  if(k==='home'){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('home29')})()`);await w(2500);for(let i=0;i<3;i++){await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await w(500)}await w(1500);await L.ev(p,'hush()');await scrub();
   await start(k);await w(+(E.HW||4200));await stop(k)}
  // ---------- 3.3 ----------
  if(k==='maze'){await L.clean(p);await L.ev(p,`(()=>{hush();going=false;S.from='park';show('maze33')})()`);await w(900);await L.ev(p,`SCREENS.maze33({place:'${E.MZP||'forest'}'})`);await w(3600);await L.ev(p,'hush()');
   const cel=c=>p.evaluate(c=>{const g=__MZ33.G(),a=g.api,r=document.querySelector('#mzsc').getBoundingClientRect();return [r.left+a.px(a.CX(c)),r.top+a.py(a.CY(c))]},c);
   await start(k);await w(300);const t0=Date.now();
   while(Date.now()-t0<+(E.MZS||9000)*SLOW){const s=await p.evaluate(()=>{const g=__MZ33.G();return {st:g.state,mv:!!(g.air||g.h&&(g.h.ride||g.h.warp||g.h.hop)),o:g.state==='play'?g.api.objective():[]}});if(s.st!=='play'||s.mv||s.o.length<2){await w(120);continue}
    let [x,y]=await cel(s.o[0]);await p.mouse.move(x,y);await p.mouse.down();for(const c of s.o.slice(1,9)){const [a,b]=await cel(c);await p.mouse.move(a,b,{steps:5});await w(150);if(await p.evaluate(()=>{const g=__MZ33.G();return g.state!=='play'||g.air||g.h.ride||g.h.warp}))break}await p.mouse.up();await w(120)}
   await stop(k)}
  if(k==='tower'){await L.clean(p);await L.ev(p,`(()=>{hush();going=false;S.from='park';go('tower33')})()`);await w(2400);await p.evaluate(()=>document.querySelector('.m34c[data-c=high]').click());await w(2200);
   const one=async(a,t)=>{for(let z=0;z<60;z++){const s=await p.evaluate(()=>{const g=window.__tw33G&&__tw33G();return g?[g.state,!!(g.hold&&!g.hold.fly)]:[]});if(s[0]==='mine'&&s[1])break;await w(120)}await p.evaluate(a=>{__tw33auto(a)},a);await w(t)};
   for(let i=0;i<+(E.TWN||5);i++)await one((i%2?1:-1)*.05,1300);await L.ev(p,'hush()');await scrub();await start(k);await w(250);
   for(let i=0;i<4;i++)await one((i%2?1:-1)*.06,500);await w(900);await stop(k)}
  if(k==='heart'){await level(71,0,'friend33:71');await w(2600);await L.ev(p,'hush()');await scrub();await start(k);await w(700);
   await p.evaluate(()=>{const c=HTMLElement.prototype.click;HTMLElement.prototype.click=function(){if(this.classList.contains('s13fa'))setTimeout(()=>c.call(this),900);else c.call(this)}});await L.ev(p,'S.__auto()');await w(5200);await L.ev(p,'hush()');await stop(k)}
  if(k==='play33'){await L.clean(p);await L.ev(p,`(()=>{const P=${JSON.stringify((E.PRP||'kitty,puppy,dino,redpanda44,hamster31').split(','))};S.owned=S.owned.filter(x=>!P.includes(x));window.__pr33={own:1,pets:P};hush();going=false;S.from='park';go('play33')})()`);await w(+(E.PRW||7000));await L.ev(p,'hush()');await scrub();await start(k);await w(+(E.PRL||9000));await stop(k)}
  if(k==='map'){await L.clean(p);await L.ev(p,"(()=>{const g=G22.st();for(let c=0;c<80;c++)for(const l of [3,6,9]){g.got[c+'-'+l]=g.got[c+'-'+l]||'x'}try{save2()}catch(e){}})()");await L.ev(p,`(()=>{hush();going=false;S.from='park';go('world')})()`);await w(3000);for(let z=0,q=0;z<60&&q<5;z++){const had=await p.evaluate(()=>{const o=[...document.querySelectorAll('.overlay')].pop();const x=o&&[...o.querySelectorAll('button')].find(b=>/好棒/.test(b.textContent));x&&x.click();return !!x});q=had?0:q+1;await w(500)}
   await L.ev(p,'hush()');await scrub();const y0=await L.ev(p,`(()=>{const b=document.querySelector('.wbody'),x=b.querySelector('.arc[data-a="${E.ARC||3}"]');b.scrollTop+=x.getBoundingClientRect().top-b.getBoundingClientRect().top;return b.scrollTop})()`);await w(900);await start(k);await w(200);
   const N=Math.round(80*Math.max(1,SLOW/2));for(let n=0;n<=N;n++){await p.evaluate(y=>{document.querySelector('.wbody').scrollTop=y},y0+(E.MDY?+E.MDY:360)*n/N);await w(3600/N)}await w(400);await stop(k)}
  if(k==='title'){await p.evaluate(()=>{window.__TOD36='day'});await L.clean(p);await L.ev(p,`go('title')`).catch(e=>console.log('go',e.message));await w(2800);await L.ev(p,'hush()');await scrub();await start(k);await w(3600);await stop(k)}
  // ---------- 3.4 ----------
  if(k==='wish'){await p.evaluate(()=>{window.__TOD36='night'});await L.ev(p,`(()=>{const o=V2.wish36=V2.wish36||{};o.l=['b'].map((c,i)=>[c,'12/'+(16+i)]);o.n=1;o.c={};o.q=[];o.k=0;hush();going=false;S.from='park';go('room')})()`);await w(2500);for(let i=0;i<8;i++){await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await w(500)}await L.ev(p,`(()=>{going=false;go('park')})()`);await w(1800);await L.ev(p,`WISH36.give('y');WISH36.give('p')`);
   await L.clean(p);await L.ev(p,`(()=>{hush();going=false;S.from='park';go('room')})()`);for(let i=0;i<80;i++){await w(30);await p.evaluate(x=>{const e=document.querySelector('.rmscroll');if(e&&e.scrollLeft!==x)e.scrollLeft=x},+(E.SX||544));if(await p.evaluate(()=>!!document.querySelector('.w36fly')))break}console.log('掛的位置',await p.evaluate(()=>{const f=document.querySelector('.w36fly');const sc=[...document.querySelectorAll('#screen *')].filter(e=>e.scrollWidth>e.clientWidth+20&&getComputedStyle(e).overflowX!=='visible').map(e=>[e.className,e.scrollLeft,e.scrollWidth,e.clientWidth]);return JSON.stringify([f&&f.style.cssText,sc,[...document.querySelectorAll('.w36l [data-c]')].map(e=>[e.dataset.c,Math.round(e.getBoundingClientRect().left)])])}));await start(k);await w(+(E.WW||7000));await stop(k)}
  // ---------- 3.5 ----------
  if(k==='ward'){const D=(E.DR||'dress28,snowqueen,fest30,dress34').split(',');await L.clean(p);await L.ev(p,`(()=>{S.tutWard=1;S.newPrize=null;S.owned=[...new Set(S.owned.concat(${JSON.stringify(D)}))];S.look.dress='basic';hush();going=false;S.from='park';go('wardrobe')})()`);await w(2600);await L.ev(p,'hush()');await scrub();await start(k);await w(500);
   for(const d of D){const r=await p.evaluate(d=>{const e=document.querySelector('#screen [data-id="'+d+'"]');if(!e)return null;e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},d);console.log(d,r);if(r)await p.mouse.click(r[0],r[1]);await w(+(E.DW||650))}await w(700);await stop(k)}
  if(k==='color'){await L.clean(p);await L.ev(p,"(()=>{hush();going=false;S.from='park';go('coloring')})()");await w(1200);await L.ev(p,'colorPic(COLOR5.IDX.kitten)');await w(2000);await L.ev(p,'hush()');await scrub();
   const B=await p.evaluate(()=>{const r=document.querySelector('.cpaint').getBoundingClientRect();return [r.left,r.top,r.width,r.height]});const at=(x,y)=>[B[0]+(x-12)/1008*B[2],B[1]+(y-72)/1008*B[3]];
   const run=async(L_,g)=>{for(const [c,sh,...q] of L_){await p.evaluate(k=>document.querySelector(`.c43dot[data-k="${k}"]`).click(),c);await w(g*.6);if(sh!=null)await p.evaluate(i=>{const q=document.querySelector(`.c89sd[data-k="${i}"]`);q&&q.click()},sh);await w(g*.5);for(const [x,y] of q){await p.mouse.click(...at(x,y));await w(g)}}};
   await run([[3,0,[60,300]],[5,1,[740,240],[740,360],[860,400],[835,200]],[2,0,[60,1040],[60,860]],[7,0,[80,965],[620,960],[650,960]],[2,null,[868,242]]],200);await w(600);await start(k);await w(300);
   await run([[1,1,[415,520],[242,430],[588,430],[270,880],[560,880],[725,790]],[8,1,[278,478],[552,478],[350,722],[480,722]],[0,null,[152,280]],[2,null,[152,535]]],+(E.CG||110));await w(900);await stop(k)}
  if(k==='mzbig'){await p.evaluate(()=>{window.__TOD36='day'});await L.clean(p);await L.ev(p,`(()=>{hush();going=false;S.from='park';show('maze33')})()`);await w(900);await L.ev(p,require('../shots35/bot'));await L.ev(p,`(()=>{going=false;SCREENS.maze33({adv:${E.ADV||15},seed:${E.SEED||12}})})()`);await w(3600);await L.ev(p,'hush()');
   await L.ev(p,`__botGo({dt:${E.DT||170},stop:g=>g.walked.length>${E.WALK||10}})`);await p.waitForFunction(()=>!__bot.on,null,{timeout:90000}).catch(()=>{});await start(k);await L.ev(p,`__botGo({dt:${E.DT||170},stop:g=>g.walked.length>200})`);await w(+(E.MW||7000));await stop(k)}
 }
 console.log('errs',p.errs);await b.close()})();
