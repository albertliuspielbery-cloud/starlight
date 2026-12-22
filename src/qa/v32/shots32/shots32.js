// M31：3.1 商店截圖原始畫面（從 shots30.js 抄來，加 lvl、petbee）。iPhone 440x956@3、iPad 1032x1376@2。存 raw/<dev>-<key>.png（PREV=1 存小 jpeg 預覽）
// DEVS=iphone,ipad ONLY=pin,write,help,report,focus,time,room HERO=princess  2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');const OUT=__dirname+'/raw/';
const DEVS=(process.env.DEVS||'iphone,ipad').split(','),ONLY=process.env.ONLY?process.env.ONLY.split(','):null;const want=k=>!ONLY||ONLY.includes(k);
const PREV=!!process.env.PREV;const E=process.env;
// 學習報告的示範資料（只在這個瀏覽器裡，不是真的孩子資料）
const SEED=`(()=>{const dk=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();const ago=n=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()-n)};
 const mins=[18,22,0,25,20,15,19];V2.wkDays=V2.wkDays||{};TM.days=TM.days||{};
 mins.forEach((m,i)=>{const k=dk(ago(6-i));TM.days[k]=m*60000;if(m)V2.wkDays[k]={n:m*2,f:Math.round(m*1.6),l:Math.round(m/5),g:i%2,ab:{zy:[m,Math.round(m*.8)],en:[Math.round(m*.6),Math.round(m*.55)],ma:[Math.round(m*.5),Math.round(m*.45)],life:[Math.round(m*.3),Math.round(m*.3)]}}});
 const now=Date.now(),D=n=>dk(ago(n));
 const ZY='ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄧㄨㄩㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦ';
 const NEWZ='ㄠㄡㄢ',WEAKZ='ㄓㄗㄣㄥ',MIDZ='ㄤ',NO='ㄦ';
 ZY.split('').forEach((x,i)=>{if(NO.includes(x))return;if(WEAKZ.includes(x)){BAG.g[x]={s:5,o:2,w:3,d:[D(2)],lt:now-864e5};return}
  if(MIDZ.includes(x)){BAG.g[x]={s:2,o:1,w:0,d:[D(1)],lt:now-864e5};return}
  BAG.g[x]={s:8,o:7,w:1,d:[D(5),D(1)],lt:now-864e5,fk:NEWZ.includes(x)?D(1):'old'}});
 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(x=>{if('XYZ'.includes(x))return;if('BDP'.includes(x)){BAG.g[x]={s:4,o:1,w:3,d:[D(3)],lt:now-864e5};return}
  BAG.g[x]={s:8,o:7,w:1,d:[D(4),D(1)],lt:now-864e5,fk:'RS'.includes(x)?D(2):'old'}});
 for(let n=0;n<=20;n++){if(n===19||n===20)continue;BAG.n[n]={s:6,o:5,w:1,d:[D(4),D(1)],lt:now-864e5,fk:n===18?D(1):'old'}}
 const WC='ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄧㄨㄩㄚㄛㄜㄝㄞㄟㄠㄡABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijk';BAG.w=BAG.w||{};
 WC.split('').forEach((c,i)=>{const t=i%9===8;BAG.w[c]={n:4,best:3,d:[D(3),D(1)],rev:0,ord:0,off:0,asst:0,st:{1:1,2:1,3:1},d3:t?{[D(1)]:3}:{[D(3)]:3,[D(1)]:3},back:false,last:{stage:3,asst:t?1:0}}});
 try{saveBag()}catch(e){}try{save2()}catch(e){}})()`;
(async()=>{const b=await L.chromium.launch();
for(const dev of DEVS){
 const hero=E.HERO||'princess';
 const p=await L.open(b,{dev,hero,scale:PREV?1:undefined,v2:{gateTour:1,parkTour:1,festAutoOff:true,parkSeen:{puzzle9:3,bath24:3,vine6:3,chef5:3,photo8:3}},
  save:L.save55(hero,{chDone:70,ch:69,progs:Array(70).fill(10),name:E.KIDNAME||'',room:{wall:'blue',bed:'canopy',rug:'rainbow'},liteUser:true,lite:false})});
 const w=t=>p.waitForTimeout(t);
 const scrub=()=>p.evaluate(()=>{document.querySelectorAll('#toast,.toast,.coach,.coachmark,[class*="coach"]').forEach(o=>o.remove())});
 const shot=async k=>{await w(300);await scrub();const f=`${OUT}${dev}-${k}${hero==='prince'?'-b':''}.${PREV?'jpg':'png'}`;await p.screenshot(PREV?{path:f,type:'jpeg',quality:60}:{path:f});console.log(dev,k,'->',f)};
 const level=async(ch,lv,t)=>{await L.clean(p);await L.ev(p,`(()=>{S.pmode=null;setCh(${ch-1});S.prog=10;startLevel(${lv});S.qs[0]=${JSON.stringify(t)}})()`);await w(1300);
  await p.evaluate(()=>{const o=document.querySelector('.overlay');if(o){const x=o.querySelector('button');if(x)x.click()}})};
 const prompt=()=>p.evaluate(()=>{const e=document.querySelector('.prompt');return e?e.innerText.replace(/\s+/g,' '):''});
 if(want('pin')){await level(+(E.PINCH||5),0,E.PINQ||'pin');await w(2800);await L.ev(p,'hush()');console.log(' q',await prompt());
  if(E.PINOK){{const a=await L.ev(p,'String(S.ans)');await p.evaluate(a=>{const e=document.querySelector('#screen [data-v="'+a+'"]');e&&e.click()},a)}await w(+(E.PINOK))}
  await shot('pin')}
 if(want('write')){await level(+(E.WCH||30),0,'write:'+(E.WC||'ㄊ')+':1');await w(+(E.WT||5200));await shot('write');await L.ev(p,'hush()')}
 if(want('help')){await level(+(E.HCH||18),0,E.HQ||'letter');await w(2800);await L.ev(p,'hush()');console.log(' q',await prompt(),'ans',await L.ev(p,'String(S.ans)'));
  if(E.HELP0)await shot('help0');
  {const a=await L.ev(p,'String(S.ans)');await p.evaluate(a=>{const e=[...document.querySelectorAll('#screen [data-v]')].find(x=>x.dataset.v!==a);e&&e.click()},a)}await w(+(E.HW1||2200));
  const pb=await p.evaluate(()=>{const e=document.querySelector('#pet');if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});console.log(' pet',pb);
  if(pb)await p.mouse.click(pb.x,pb.y);await w(+(E.HW2||2600));await shot('help')}
 if(want('report')){await L.clean(p);await L.ev(p,SEED);await L.ev(p,'__lrReport()');await w(1800);
  if(E.RSC)await p.evaluate(y=>{const o=[...document.querySelectorAll('.overlay')].pop();const c=o&&(o.querySelector('.card')||o);[o,c].forEach(e=>{if(e)e.scrollTop=y})},+E.RSC);await w(600);await shot('report')}
 if(want('focus')){await L.clean(p);await L.ev(p,SEED);await L.ev(p,'__FOCUS.setup()');await w(1500);
  for(const c of (E.FC||'ㄓ,ㄗ,ㄣ,ㄥ,B').split(',')){await p.evaluate(c=>{const o=[...document.querySelectorAll('.overlay')].pop();const e=[...o.querySelectorAll('button')].find(x=>x.textContent.trim()===c);if(e)e.click();else console.log('no',c)},c);await w(250)}
  await w(800);await shot('focus')}
 if(want('time')){await L.clean(p);await L.ev(p,'(()=>{S.rest=20;V2.dayLimit=30;try{save2()}catch(e){}})()');await L.ev(p,'parentPanel()');await w(1200);
  await p.evaluate(()=>{const o=[...document.querySelectorAll('.overlay')].pop();const e=[...o.querySelectorAll('*')].filter(x=>x.children.length<6&&/^時間/.test((x.innerText||'').trim())).pop();let el=e;while(el&&el!==o&&!(el.onclick||el.tagName==='BUTTON'))el=el.parentElement;(el||e).click()});await w(1500);await shot('time')}
 if(want('room')){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('room')})()`);await w(2000);for(let i=0;i<3;i++){await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await w(600)}await w(2500);await L.ev(p,'hush()');
  await p.evaluate(rx=>{[...document.querySelectorAll('#screen *')].filter(e=>e.scrollWidth>e.clientWidth+20&&getComputedStyle(e).overflowX!=='visible').forEach(e=>{e.scrollLeft=(e.scrollWidth-e.clientWidth)*rx})},+(E.RX||0.55));
  await p.evaluate(()=>{[...document.querySelectorAll('#screen *')].filter(e=>e.children.length<4&&/^[\s‹›]*$/.test(e.textContent)&&/‹|›/.test(e.textContent)).forEach(e=>e.style.visibility='hidden')});
  if(E.ROOMCLK){const c=await p.evaluate(()=>{const e=document.querySelector('.clk30')||document.querySelector('[class*="rtclock"],#rtclock');if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});if(c){await p.mouse.click(c.x,c.y);await w(+(E.ROOMCLK))}}
  await shot('room')}
 const clickTxt=async(sel,re)=>p.evaluate(([sel,re])=>{const e=[...document.querySelectorAll(sel)].find(x=>new RegExp(re).test(x.innerText.replace(/\s+/g,'')));if(e){e.click();return true}return false},[sel,re]);
 if(want('clk')){await level(5,0,'clock');await w(2600);await L.ev(p,'hush()');await shot('clk')}
 if(want('zyb')){await level(5,0,'zhuyin');await w(2600);await L.ev(p,'hush()');await shot('zyb')}
 if(want('story')){await L.clean(p);await L.ev(p,`(()=>{setCh(${+(E.STCH||51)-1});S.from='park';go('story')})()`);await w(3200);await L.ev(p,'hush()');await shot('story')}
 if(want('vine')){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('vine6')})()`);await w(2000);await clickTxt('#screen button','十個十個');await w(+(E.VW||4500));await L.ev(p,'hush()');await shot('vine')}
 if(want('chef')){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('chef5')})()`);await w(2000);await clickTxt('#screen button',E.CHEF||'水果剉冰');await w(300);await clickTxt('#screen button','開始做');await w(4000);await L.ev(p,'hush()');await shot('chef')}
 if(want('photo')){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('photo8')})()`);await w(2000);await clickTxt('#screen button','出發');await w(4500);await L.ev(p,'hush()');await shot('photo')}
 if(want('pet')){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('pethouse')})()`);await w(2500);for(let i=0;i<3;i++){await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await w(500)}await w(1500);await L.ev(p,'hush()');await shot('pet')}
 const pass=async(stopAt)=>{await L.clean(p);await L.ev(p,`(()=>{try{S.chDone=Math.max(S.chDone||0,60)}catch(e){}S.from='park';go('pass30')})()`);await w(2200);
   const C=E.PCONT||'as';await p.evaluate(C=>{const b=document.querySelector('.ps30cc[data-c="'+C+'"]')||document.querySelector('.ps30cc:not(.lockd)');b&&b.click()},C);await w(+(E.PFLY||2600));await L.ev(p,'hush()');
   if(stopAt==='hi')return;
   await p.evaluate(()=>{const b=document.querySelector('.ps30heart');b&&b.click()});
   await L.ev(p,'(()=>{window.__r30=Math.random;Math.random=()=>0.999})()');await w(1400);await L.ev(p,'(()=>{if(window.__r30)Math.random=window.__r30})()');
   if(stopAt==='q')return;
   await p.evaluate(()=>{const b=document.querySelector('.ps30o[data-i="0"]');b&&b.click()});await w(+(E.PQW||1800));
   if(stopAt==='ok')return;
   await p.evaluate(()=>{const b=document.querySelector('.ps30stp')||document.querySelector('.ps30gs');b&&b.click()});await w(+(E.PSW||900))};
 if(want('passport')){await pass(E.PSTOP||'stamp');await L.ev(p,'hush()');await shot('passport')}
 if(want('passhi')){await pass('hi');await shot('passhi')}
 if(want('hello59')){await level(59,0,'hello30');await w(2800);await L.ev(p,'hush()');await shot('hello59')}
 if(want('book')){await L.clean(p);await L.ev(p,`(()=>{try{Object.keys(window.__s10data.COUNTRY).slice(0,+(${JSON.stringify(E.NSTAMP||'14')})).forEach(k=>PASS30.add(k))}catch(e){}S.from='park';go('pass30')})()`);await w(2000);
  await p.evaluate(()=>{const b=document.querySelector('#ps30book');b&&b.click()});await w(1500);await L.ev(p,'hush()');await shot('book')}
 if(want('room2')){await L.clean(p);
  await L.ev(p,`(()=>{const SH=${JSON.stringify((E.SHELF||'rm26_penguin,rm25_starmobile,rm26_rainbowjar,rm26_moonpillow,rm25_cloudlamp').split(','))};SH.forEach(id=>{try{G25.give(id,{quiet:1})}catch(e){}});V2.shelf25={on:SH,k:{},seed:1};
   try{S.room=Object.assign(S.room||{},{world30:'world30both'});save()}catch(e){}
   try{if(window.CLOCK30){CLOCK30.ids.forEach(i=>CLOCK30.own(i));CLOCK30.set(${JSON.stringify(E.CLK||'cuckoo')})}}catch(e){}
   try{window.H30&&H30.addTrophy&&H30.addTrophy('zy60')}catch(e){}
   try{save2()}catch(e){}S.from='park';go('room')})()`);
  await w(2000);for(let i=0;i<3;i++){await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await w(600)}await w(2500);await L.ev(p,'hush()');
  await p.evaluate(rx=>{[...document.querySelectorAll('#screen *')].filter(e=>e.scrollWidth>e.clientWidth+20&&getComputedStyle(e).overflowX!=='visible').forEach(e=>{e.scrollLeft=(e.scrollWidth-e.clientWidth)*rx})},+(E.RX||0.3));
  await w(600);await L.ev(p,'hush()');await shot('room2')}
 if(want('home')){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('home29')})()`);await w(2500);for(let i=0;i<3;i++){await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await w(500)}await w(1800);await L.ev(p,'hush()');await shot('home')}
 // 3.1：任一章任一關任一題（LCH 章、LLV 關 0 起、LQ 題型、LKEY 檔名、LW 等待毫秒、LANS=1 先答對）
 if(want('lvl')){await level(+(E.LCH||61),+(E.LLV||0),E.LQ||'quiz:樂器教室');await w(+(E.LW||2800));await L.ev(p,'hush()');console.log(' q',await prompt());
  if(E.LANS){const a=await L.ev(p,'String(S.ans)');await p.evaluate(a=>{const e=document.querySelector('#screen [data-v="'+a+'"]');e&&e.click()},a);await w(+(E.LANS))}
  await shot(E.LKEY||'lvl')}
 // 3.1：寵物小屋，主角帶蜜蜂嗡嗡、朋友小倉鼠豆豆和獨角獸
 if(want('petbee')){await L.clean(p);await L.ev(p,`(()=>{const add=['bee31','hamster31','koala32'];S.owned=Array.from(new Set((S.owned||[]).concat(add)));S.look=Object.assign(S.look||{},{pet:${JSON.stringify(E.PET||'bee31')}});V2.pals30=${JSON.stringify((E.PALS||'hamster31,unicorn').split(','))};try{save();save2()}catch(e){}S.from='park';go('pethouse')})()`);
  await w(2500);for(let i=0;i<3;i++){await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await w(500)}await w(+(E.PW||4500));await L.ev(p,'hush()');await shot('petbee')}

 // 3.2：小牙醫刷牙近景（隨機到指定病人才截）
 if(want('dent')){for(let z=0;z<6;z++){await L.clean(p);await L.ev(p,`(()=>{try{S.chDone=Math.max(S.chDone||0,70)}catch(e){}S.from='park';go('dent32')})()`);await w(1600);
   await L.ev(p,`(()=>{const o=document.querySelector('.gc9opt[data-v="brush"]');if(o)o.click();const g=document.querySelector('#gc9go');if(g)g.click()})()`);let ok=false;
   for(let k=0;k<30;k++){await w(500);if(await L.ev(p,`!!document.querySelector('.dt32cu')&&document.querySelectorAll('.dt32gm:not(.pop)').length>2`)){ok=true;break}await L.ev(p,`(()=>{if(!document.querySelector('.dt32cu'))window.__dt32auto&&__dt32auto()})()`)}
   if(ok)break}
  await w(900);await L.ev(p,'hush()');await shot('dent')}
 // 3.2：去旅行拍照（TRIP＝第幾章）
 if(want('trip')){await L.clean(p);await L.ev(p,`(()=>{try{S.chDone=Math.max(S.chDone||0,70)}catch(e){}V2.cam32=Object.assign(V2.cam32||{},{o:Object.assign({},(V2.cam32||{}).o,{[${+(E.TRIP||3)}]:1})});S.from='park';go('cam32')})()`);await w(1500);
  await p.evaluate(c=>__cam32.go(c-1),+(E.TRIP||3));await p.waitForFunction(()=>window.__cam32&&__cam32.G()&&__cam32.G().q,null,{timeout:20000}).catch(()=>console.log('trip?'));
  await w(+(E.TW||2500));await p.evaluate(()=>{try{const G=__cam32.G(),d=G.dbg;const t=d.targets();const x=t.reduce((a,j)=>a+G.F[j].x,0)/t.length;d.goTo(x,G.F[t[0]].y-110)}catch(e){console.log('aim',e.message)}});await w(900);await L.ev(p,'hush()');await shot('trip')}
 console.log(dev,'errs',p.errs);await p.ctx.close()}
await b.close()})();
