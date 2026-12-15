// M30：App 預覽影片的真實畫面錄影（CDP screencast，jpeg 92），存 vid/<scene>/f_<序號>.jpg 和 times.json。
// SCENES=pin,write,help,report,title  HERO=princess  2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');const fs=require('fs');const E=process.env;
const SCENES=(E.SCENES||'pin,write,help,report,title').split(',');
const SEED=fs.readFileSync(__dirname+'/shots30.js','utf8').match(/const SEED=`([\s\S]*?)`;/)[1];
(async()=>{const b=await L.chromium.launch();
 const hero=E.HERO||'princess';
 // 畫質：App 用 iPhone 大小（443x960）跑在 iframe 裡，外面放大 2 倍，錄 886x1920（screencast 只給 CSS 像素，所以這樣放大才清楚）
 const VS=+(E.VS||2);const ctx=await b.newContext({viewport:{width:Math.round(443*VS),height:Math.round(960*VS)},deviceScaleFactor:1,isMobile:false,hasTouch:true,serviceWorkers:'block'});
 const top=await ctx.newPage();top.errs=[];
 await top.route(/promo\.json/,r=>r.fulfill({status:404,body:''}));
 await top.route('**/__wrap30.html',r=>r.fulfill({status:200,contentType:'text/html',body:'<!DOCTYPE html><html><body style="margin:0;background:#000;overflow:hidden"><iframe id="app" src="/index.html" style="width:443px;height:960px;border:0;transform:scale('+VS+');transform-origin:0 0"></iframe></body></html>'}));
 const sv=L.save55(hero,{room:{wall:'blue',bed:'canopy',rug:'rainbow'},liteUser:true,lite:false});const v2={listenFirst:false,s3pw:1,seenWorld:1,tutDone:1,parkTour:1,onb:1,gateTour:1,festAutoOff:true,parkSeen:{puzzle9:3,bath24:3}};
 await top.addInitScript(([hero,sv,v2])=>{try{if(window.top===window)return;const S=Storage.prototype.setItem;if(!sessionStorage.getItem('__init')){sessionStorage.setItem('__init','1');localStorage.clear();
   S.call(localStorage,'pp4prof',JSON.stringify({cur:'c1',next:2,kids:[{id:'c1',hero,chosen:1}]}));S.call(localStorage,hero==='prince'?'pp4:prince':'pp4',JSON.stringify(sv));
   S.call(localStorage,'pp4v2',JSON.stringify(v2));S.call(localStorage,'__iapmock_owned','["full"]');S.call(localStorage,'pp4iap','["full"]');S.call(localStorage,'pp4promoCfg',JSON.stringify({start:'2026-01-01',days:30}))}}catch(e){}},[hero,sv,v2]);
 await top.addInitScript(fs.readFileSync(__dirname+'/../../iapmock.js','utf8'));
 const SLOW=+(E.SLOW||1);
 if(SLOW!==1)await top.addInitScript(K=>{if(window.top===window||window.__slow30)return;window.__slow30=K;
  const oST=window.setTimeout.bind(window),oSI=window.setInterval.bind(window),oPN=performance.now.bind(performance),oDN=Date.now,oRAF=window.requestAnimationFrame.bind(window);
  const p0=oPN(),d0=oDN();performance.now=()=>p0+(oPN()-p0)/K;Date.now=()=>d0+(oDN()-d0)/K;
  window.setTimeout=(f,d,...a)=>oST(f,(+d||0)*K,...a);window.setInterval=(f,d,...a)=>oSI(f,(+d||0)*K,...a);
  window.requestAnimationFrame=cb=>oRAF(()=>cb(performance.now()))},SLOW);
 top.on('pageerror',e=>top.errs.push('pageerror: '+e.message));
 await top.goto((E.APPBASE||'http://127.0.0.1:9632')+'/__wrap30.html');
 let fr=null;for(let i=0;i<200&&!fr;i++){await top.waitForTimeout(300);fr=top.frames().find(f=>/index\.html/.test(f.url()))}
 await fr.waitForFunction(()=>typeof window.__ev==='function'&&document.querySelector('#screen'),null,{timeout:90000});await top.waitForTimeout(3000);
 // p＝App 的 iframe（evaluate 都在裡面跑）；滑鼠座標要乘 2
 const p=fr;p.errs=top.errs;p.waitForTimeout=t=>top.waitForTimeout(t*SLOW);p.context=()=>ctx;p.mouse={click:(x,y)=>top.mouse.click(x*VS,y*VS)};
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
  if(k==='title'){await L.clean(p);await L.ev(p,`go(E_HOME)`.replace('E_HOME',JSON.stringify(E.HOME||'home'))).catch(e=>console.log('go',e.message));console.log(' screen',await L.ev(p,'S.screen'));await w(2500);await L.ev(p,'hush()');await scrub();await start(k);await w(3600);await stop(k)}
 }
 console.log('errs',p.errs);await b.close()})();
