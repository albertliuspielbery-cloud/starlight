// 家長區、購買、過關卡、時間到、第一次打開、闖關幾種題型（手機）  星光工作室
const L=require('../../s7/lib.js');const fs=require('fs');const OUT=__dirname+'/aud2/pz_';
const VP={width:402,height:874};
(async()=>{const b=await L.chromium.launch();const errs=[];const log=[];
 const mk=async(o)=>{const r=await L.open(b,Object.assign({ver:'app',errs,vp:VP},o));const s=await r.ctx.newCDPSession(r.page);await s.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:62,topMax:62,bottom:34,bottomMax:34}});const page=r.page;
  const ev=x=>page.evaluate(x=>{try{return __ev(x)}catch(e){return 'ERR '+e.message}},x),w=t=>page.waitForTimeout(t),clr=()=>page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
  const shot=async n=>{await page.screenshot({path:OUT+n+'.jpg',type:'jpeg',quality:60});log.push(n)};
  const txt=re=>page.evaluate(re=>{const R=new RegExp(re);const vis=e=>{const r=e.getBoundingClientRect();return r.width>10&&r.height>10};const e=[...document.querySelectorAll('.overlay button,.overlay [onclick],#screen button')].filter(vis).find(x=>R.test((x.innerText||'').replace(/\s+/g,'')));if(e){e.click();return true}return false},re);
  return {page,ev,w,clr,shot,txt,ctx:r.ctx}};
 const only=(process.env.P||'parent,level,new,free').split(',');
 if(only.includes('parent')){const p=await mk({owned:['full'],save:L.save40('princess',{chDone:75,ch:74,progs:Array(75).fill(10),wallet:300,liteUser:true})});await p.w(700);await p.clr();
  await p.ev('parentPanel()');await p.w(1300);await p.shot('parent0');
  const tabs=await p.page.evaluate(()=>{const o=[...document.querySelectorAll('.overlay')].pop();return [...o.querySelectorAll('button')].map(x=>x.innerText.replace(/\s+/g,'').slice(0,12)).slice(0,40)});log.push('tabs '+tabs.join('|'));
  let i=1;for(const t of tabs.slice(0,16)){if(/^(關|×|✕|好|回)/.test(t)||!t)continue;await p.clr();await p.ev('parentPanel()');await p.w(700);const ok=await p.txt('^'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));await p.w(1300);await p.shot('parent'+(i++)+'_'+t.replace(/[^\u4e00-\u9fffA-Za-z0-9]/g,'').slice(0,8))}
  await p.clr();await p.ev('__lrReport()');await p.w(1500);await p.shot('report');await p.clr();await p.ev('__FOCUS.setup()');await p.w(1200);await p.shot('focus');await p.clr();
  await p.ev('startRest()');await p.w(1800);await p.shot('rest');await p.ev("(()=>{TM.restUntil=0;going=false;show('limit')})()");await p.w(1500);await p.shot('limit');await p.ctx.close()}
 if(only.includes('level')){const p=await mk({owned:['full'],save:L.save40('princess',{chDone:74,ch:74,progs:Array(74).fill(10).concat([2]),wallet:300,liteUser:true})});await p.w(700);await p.clr();
  await p.ev('(()=>{S.pmode=null;setCh(74);S.prog=2;startLevel(2)})()');await p.w(1500);await p.shot('lv_open');await p.clr();await p.w(600);
  await p.ev('levelDone()');await p.w(2600);await p.shot('lv_done');await p.w(2500);await p.shot('lv_done2');await p.clr();await p.w(500);
  await p.ev("(()=>{going=false;show('chend')})()");await p.w(2500);await p.shot('chend');
  await p.ev('(()=>{S.pmode=null;setCh(74);S.prog=10;try{openChest(3)}catch(e){try{openChest()}catch(_){}}})()');await p.w(2500);await p.shot('chest');await p.clr();
  await p.ctx.close()}
 if(only.includes('free')){const p=await mk({owned:[],save:L.save40('princess',{chDone:5,ch:5,progs:Array(5).fill(10).concat([0]),wallet:30,liteUser:true})});await p.w(900);await p.shot('free_title');await p.clr();
  await p.ev("(()=>{going=false;show('world')})()");await p.w(1500);await p.shot('free_world');await p.page.evaluate(()=>{const e=[...document.querySelectorAll('.wnode')].find(x=>/lock/.test(x.className));e&&e.click()});await p.w(1500);await p.shot('free_lock');await p.clr();
  await p.ev("(()=>{going=false;S.from='park';show('park')})()");await p.w(1500);await p.shot('free_park');await p.txt('小遊戲');await p.w(1500);await p.shot('free_zone');
  const f=await p.page.evaluate(()=>Object.keys(window).filter(k=>/iap|pay|full|buy/i.test(k)).join(' '));log.push('fn '+f);await p.ctx.close()}
 if(only.includes('new')){const ctx=await b.newContext({viewport:VP,hasTouch:true});const page=await ctx.newPage();const s=await ctx.newCDPSession(page);await s.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:62,topMax:62,bottom:34,bottomMax:34}});
  await page.goto('http://127.0.0.1:8982/index.html');await page.waitForTimeout(5000);
  for(let i=0;i<9;i++){await page.screenshot({path:OUT+'new'+i+'.jpg',type:'jpeg',quality:60});const t=await page.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>40&&r.height>30&&r.top<innerHeight&&r.bottom>0};const R=[...document.querySelectorAll('.overlay')].pop()||document;const B=[...R.querySelectorAll('button')].filter(vis);const e=B.find(x=>/開始|下一|好|繼續|知道|確定|之後|出發/.test(x.innerText))||B[0];if(e){e.click();return e.innerText.replace(/\s+/g,'').slice(0,12)}return ''});log.push('new'+i+' -> '+t);await page.waitForTimeout(2200)}await ctx.close()}
 log.push('ERRS '+JSON.stringify(errs.filter(e=>!/promo|ERR_|Failed to load/.test(e)).slice(0,8)));fs.writeFileSync(OUT+'log.txt',log.join('\n'));await b.close()})().catch(e=>{fs.writeFileSync(OUT+'FAIL.txt',String(e.stack));process.exit(1)});
