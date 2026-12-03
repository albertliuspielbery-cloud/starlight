// App 2.7 商店截圖原始畫面（照 store24/shots24.js）。iPhone 440x956@3、iPad 1032x1376@2。存 raw/<dev>-<key>.png
// DEVS=iphone,ipad ONLY=card,room,craft,color  START=小客人章-1  2026-12-04 星光工作室 Starlight Studio
const L=require('./lib');const OUT=__dirname+'/raw/';
const DEVS=(process.env.DEVS||'iphone,ipad').split(','),ONLY=process.env.ONLY?process.env.ONLY.split(','):null;const want=k=>!ONLY||ONLY.includes(k);
const START=+(process.env.START||44);
const SHELF=(process.env.SHELF||'rm26_penguin,rm25_starmobile,rm26_rainbowjar,rm26_moonpillow,rm25_cloudlamp').split(',');
(async()=>{const b=await L.chromium.launch();
for(const dev of DEVS){
 const p=await L.open(b,{dev,v2:{gateTour:1,parkTour:1,parkSeen:{puzzle9:3,bath24:3},g25:{got:{},fresh:{},visit:{ch:START,day:'2000-1-1',round:1},box:[]}},
  save:L.save55('princess',{room:{wall:'blue',bed:'canopy',rug:'rainbow'}})});
 const w=t=>p.waitForTimeout(t);
 const scrub=()=>p.evaluate(()=>{document.querySelectorAll('#toast,.toast,.coach,.coachmark,[class*="coach"]').forEach(o=>o.remove())});
 const shot=async k=>{await w(500);await scrub();await L.ev(p,'(()=>{try{hush()}catch(e){}})()');await p.screenshot({path:`${OUT}${dev}-${k}.png`});console.log(dev,k,await L.ev(p,'S.screen'))};
 if(want('card')){await L.clean(p);await L.ev(p,`go('park')`);await w(2600);await L.clean(p);
  await p.evaluate(()=>{const t=document.querySelector('.gzt[data-z="home"]');t&&t.click()});await w(1300);
  await p.evaluate(()=>{const c=document.querySelector('.pcard[data-k="visit25"]');c&&c.click()});await w(3500);await shot('card')}
 if(want('room')){await L.clean(p);
  await L.ev(p,`(()=>{${JSON.stringify(SHELF)}.forEach(id=>{try{G25.give(id,{quiet:1})}catch(e){}});V2.shelf25={on:${JSON.stringify(SHELF)},k:{},seed:1};try{save2()}catch(e){}S.from='park';go('room')})()`);
  await w(2000);for(let i=0;i<3;i++){await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await w(700)}await w(3500);
  await p.evaluate(rx=>{window.__RX=rx},+(process.env.RX||0.25));await p.evaluate(()=>{[...document.querySelectorAll('#screen *')].filter(e=>e.scrollWidth>e.clientWidth+20&&getComputedStyle(e).overflowX!=='visible').forEach(e=>{e.scrollLeft=(e.scrollWidth-e.clientWidth)*(+(window.__RX||0.25))});document.querySelectorAll('[class*="hint"],[class*="pan"]').forEach(e=>{if(/[‹›☝]/.test(e.textContent)||e.querySelector('svg'))e.style.display='none'});[...document.querySelectorAll('#screen *')].filter(e=>e.children.length<4&&/^[\s‹›]*$/.test(e.textContent)&&/‹|›/.test(e.textContent)).forEach(e=>e.style.visibility='hidden');const pr=[...document.querySelectorAll('#screen *')].find(e=>/‹/.test(e.textContent)&&e.textContent.trim().length<6);console.log(pr&&pr.className)});
  await shot('room')}
 if(want('hair')){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('bath24')})()`);await w(1800);await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});
  await p.click('.g27o');await p.click('#bt24go');await w(1500);
  await p.evaluate(()=>{__G27H_T.s3();setTimeout(()=>{const b=document.querySelector('.g27sty[data-s="twin"]');b&&b.click()},100)});await w(900);
  await p.evaluate(()=>{const b=document.querySelector('.g27tie[data-i="1"]');b&&b.click()});await w(900);await shot('hair')}
 if(want('craft')){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('craft23')})()`);await w(2500);await shot('craft');
  if(process.env.CRSTART){await p.evaluate(()=>{const c=[...document.querySelectorAll('.overlay button, .overlay [class*=card]')];const a=c.find(x=>/紙燈籠|${''}/.test(x.textContent));a&&a.click()});await w(400);
   await p.evaluate(()=>{const c=[...document.querySelectorAll('.overlay button')].find(x=>/開始做/.test(x.textContent));c&&c.click()});await w(3000);await shot('craft2')}}
 if(want('color')){await L.clean(p);await L.ev(p,`(()=>{const ids=Object.keys(G25.ITEMS?{}:{});try{G25.give('${process.env.COL||'col26_32'}',{quiet:1})}catch(e){}G25SEE.color('${process.env.COL||'col26_32'}')})()`);await w(2500);await shot('color')}
 console.log(dev,'errs',p.errs);await p.ctx.close()}
await b.close()})();
