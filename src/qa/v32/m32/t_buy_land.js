// 兌換卡片在手機橫放：「換！」「再想想」都要看得到；房間換到直接放、價錢寫大寶石；塗色送的大寶石一天一次
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();let bad=0;
 for(const [n,w,h] of [['land',844,390],['se',667,375],['phone',390,844],['ipad',1180,820]]){const errs=[];
  const {page:p}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:w,height:h},save:Object.assign(L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),name:'小美'}),{liteUser:true,wallet:500})});
  await p.waitForTimeout(2500);
  await p.evaluate(()=>__ev(`BIG31.add(40,'t');go('room')`));await p.waitForTimeout(1200);
  await p.evaluate(()=>__ev(`SCREENS.room('h32')`));await p.waitForTimeout(900);
  const pr=await p.evaluate(()=>[...document.querySelectorAll('.ropt[data-v]')].map(x=>x.dataset.v+':'+x.textContent.trim()+':'+(x.getAttribute('aria-label')||'')));console.log(n,'價錢',pr);
  await p.screenshot({path:`qa/v32/m32/room_${n}.jpg`,type:'jpeg',quality:60});
  await p.evaluate(()=>document.querySelector('.ropt[data-v="pillow32"]').click());await p.waitForTimeout(700);
  const r=await p.evaluate(()=>[...document.querySelectorAll('.b31yes,.b31no')].map(x=>{const r=x.getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(r.height)]}));
  if(!r.length||r.some(x=>x[1]>h||x[0]<0||x[2]<44)){bad++;console.log(n,'按鈕掉出')}console.log(n,'按鈕',JSON.stringify(r));
  await p.screenshot({path:`qa/v32/m32/buy_${n}.jpg`,type:'jpeg',quality:60});
  await p.evaluate(()=>document.querySelector('.b31yes').click());await p.waitForTimeout(500);
  const o=await p.evaluate(()=>{const x=document.querySelector('.b31ok');const r=x&&x.getBoundingClientRect();return r&&[Math.round(r.top),Math.round(r.bottom)]});if(!o||o[1]>h){bad++;console.log(n,'好棒掉出',o)}
  await p.evaluate(()=>document.querySelector('.b31ok').click());await p.waitForTimeout(500);
  const rm=await p.evaluate(()=>__ev(`S.room.h32+'|'+S.roomOwned.filter(x=>/^h32/.test(x))`));console.log(n,'放好',rm);if(!/^pillow32/.test(rm))bad++;
  console.log('errs',errs.filter(e=>!/promo|403|net::/.test(e)));await p.close()}
 console.log(bad?'FAIL '+bad:'OK');await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e);process.exit(1)});
