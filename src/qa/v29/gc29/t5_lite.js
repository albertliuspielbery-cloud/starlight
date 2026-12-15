const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const ph=process.env.PH==='1';const {page,errs}=await L.open(b,{ver:'app',vp:ph?{width:390,height:844}:{width:1180,height:820},owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10)})});
await page.evaluate(()=>__ev("(S.lite=true,document.body.classList.add('lite'),1)"));
page.on('console',m=>{const t=m.text();if(/gc29|n29d/i.test(t))console.log('LOG',t)});
const W=ms=>page.waitForTimeout(ms);const has=s=>page.evaluate(s=>!!document.querySelector(s),s);
const endB=()=>page.evaluate(()=>[...document.querySelectorAll('button')].some(b=>/^\s*再(玩|跳)一次/.test(b.textContent)&&b.offsetParent));
const which=process.argv[2]||'pp,dc,fs,ts';
if(which.includes('pp')){await page.evaluate(()=>__ev(`S.from='park';go('postgame')`));await W(800);await page.click('.gc9opt[data-v=rain]');await page.click('#gc9go');
 let wetSeen=0,mbSeen=0;
 for(let r=0;r<90;r++){await W(1500);if(await endB())break;
  if(await has('.gc9wet')){wetSeen=1;if(!(await has('.gc9wet.half')))await page.screenshot({path:__dirname+'/e_pp_wet.jpg',type:'jpeg',quality:70});await page.click('#ppletter');await W(300);continue}
  if(await has('.gc9mbox')){mbSeen=1;await page.screenshot({path:__dirname+'/e_pp_mbox.jpg',type:'jpeg',quality:70});await page.click('.gc9mbox');continue}
  await page.evaluate(()=>{const L=document.getElementById('ppletter');const h=document.querySelector(`.pph[data-k="${L.dataset.k}"]`);if(h&&!h.disabled)h.click()})}
 console.log('pp end',await endB(),'wet',wetSeen,'mbox',mbSeen)}
if(which.includes('dc')){await page.evaluate(()=>__ev(`S.from='park';go('dance')`));await W(800);await page.click('#gc9go');let st=0;
 for(let r=0;r<40;r++){await W(900);if(await endB())break;
  if(await has('.gc9step')){st=1;await page.screenshot({path:__dirname+'/e_dc_step'+(ph?'_ph':'')+'.jpg',type:'jpeg',quality:70});await page.click('.gc9step button');continue}
  await page.evaluate(()=>{const t=__ev('window.__dq');const b=[...document.querySelectorAll('.dbub')].find(x=>x.dataset.v===t);if(b)b.click()})}
 console.log('dc end',await endB(),'step',st)}
if(which.includes('fs')){await page.evaluate(()=>__ev(`S.from='park';go('fossil26')`));await W(800);await page.click('#f26go');await W(2500);
 const r=await page.evaluate(()=>{const b=document.getElementById('f26board').getBoundingClientRect();return [b.left,b.top,b.width,b.height]});
 for(const fx of [[.08,.25],[.75,.92]])for(const fy of [.72,.78,.84,.9]){await page.mouse.move(r[0]+r[2]*fx[0],r[1]+r[3]*fy);await page.mouse.down();for(let i=1;i<=8;i++){await page.mouse.move(r[0]+r[2]*(fx[0]+(fx[1]-fx[0])*i/8),r[1]+r[3]*fy);await W(25)}await page.mouse.up()}
 await W(1500);await page.screenshot({path:__dirname+'/e_fs_junk.jpg',type:'jpeg',quality:70});
 console.log('junk on',await page.evaluate(()=>document.querySelectorAll('.gc9junk.on').length),'junk',await page.evaluate(()=>document.querySelectorAll('.gc9junk').length));
 await page.evaluate(()=>{const b=document.querySelector('.gc9junk.on');if(b)b.click()});await W(500);console.log('gone',await page.evaluate(()=>document.querySelectorAll('.gc9jk.gone').length))}
if(which.includes('ts')){await page.evaluate(()=>__ev(`S.from='park';go('eact')`));await W(1000);await page.screenshot({path:__dirname+'/e_ea_menu.jpg',type:'jpeg',quality:70});await page.click('.gc9tscard');await W(1500);
 for(let r=0;r<20;r++){await W(1200);if(await endB())break;if(r===4)await page.screenshot({path:__dirname+'/e_ts'+(ph?'_ph':'')+'.jpg',type:'jpeg',quality:70});
  await page.evaluate(()=>{const ts=!!document.querySelector('#gc9tsb .ts');const b=document.getElementById(ts?'gc9do':'gc9no');if(b&&b.onclick)b.click()})}
 await W(1000);await page.screenshot({path:__dirname+'/e_ts_end.jpg',type:'jpeg',quality:70});console.log('ts end',await endB(),await page.evaluate(()=>JSON.stringify(KEEP29.list('english').map(x=>x.id))))}
if(which.includes('is')){await page.evaluate(()=>__ev(`S.from='park';go('idolstage')`));await W(800);await page.click('#gc9go');
 try{await page.waitForSelector('.gc9lshow',{timeout:45000});await page.screenshot({path:__dirname+'/e_is_light.jpg',type:'jpeg',quality:70});for(let i=0;i<3;i++){await page.click(`.gc9lshow button:nth-of-type(${i+1})`);await W(200)}console.log('ls ok',!(await has('.gc9lshow button:not(.on)')))}catch(e){console.log('ls fail',e.message.split('\n')[0])}}
console.log(errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).join('\n'));try{require('fs').writeFileSync(__dirname+'/../review/keep_'+require('path').basename(__filename,'.js')+(process.env.TAG||'')+'.json',JSON.stringify(await page.evaluate(()=>window.KEEP29&&KEEP29.list?KEEP29.list():null)))}catch(e){console.log('dump',e.message)}
await b.close()})();
