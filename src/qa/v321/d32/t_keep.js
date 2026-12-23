// 舊存檔裡已經存了整張圖的徽章：開起來要變成只存代號，收藏櫃照樣看得到；寶石照每日上限、家長關掉上限
const L=require('../../s7/lib.js');const path=require('path');
(async()=>{const b=await L.chromium.launch();const errs=[];const big='<svg viewBox="0 0 10 10">'+'x'.repeat(6500)+'</svg>';const mk=(p,ids)=>Object.fromEntries(ids.map(i=>[p+i,{n:'舊的',s:big,t:'2026-12-23',f:1}]));
 const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:70,progs:Array(70).fill(10),sound:true}),v2:{keep29:{stage:Object.assign(mk('bd33_',['bear','mouse']),{old1:{n:'別的',s:big,t:'2026-12-1'}}),float:mk('bt33_',['leaf','ev_rain']),english:mk('dc33_',['frog','everybody'])}},errs});const ev=s=>page.evaluate(s=>__ev(s),s);
 console.log('存檔裡每張圖的字數',await ev("JSON.stringify(Object.fromEntries(Object.entries(V2.keep29).map(([k,c])=>[k,Object.entries(c).map(([i,x])=>i+':'+x.s.length).join(' ')])))"));
 console.log('看得到圖',await ev("KEEP29.list().map(x=>x.id+(/^<svg[^]*<\\/svg>$/.test(x.svg)?'✓':'✗')).join(' ')"));
 // 收藏櫃真的打開
 await ev("S.from='park';go('home29')");await page.waitForTimeout(1800);console.log('畫面',await ev('S.screen'));
 await ev("(()=>{const d=document.querySelector('[data-k=\"cab\"]');if(d)d.dispatchEvent(new MouseEvent('click',{bubbles:true}))})()");await page.waitForTimeout(1500);await page.screenshot({path:path.join(__dirname,'keep_cab.jpg'),type:'jpeg',quality:82});
 // 寶石：第 1 次 3 顆；今天已經玩過 3 個小遊戲 → 1 顆；家長把上限關掉 → 3 顆
 const enter=async pre=>{await ev(pre);const w0=await ev('S.wallet');await ev("SCREENS.park&&go('park')");await page.waitForTimeout(900);await ev("S.from='park';go('dice33')");await page.waitForFunction(()=>window.__DC33&&__DC33.G()&&__DC33.G().st==='pull',null,{timeout:15000});const k=await ev("V2.dc33Day===today()?'今天記過了':'還沒記'");const n=await ev("__P5.gems('dc33Day')");return k+'，得到 '+n+' 顆'};
 const T="V2.dc33Day='';V2.danceDay='';V2.fsDay='';V2.idolDay='';V2.cashDay='';V2.gcap=null;";
 console.log('寶石 第一次：',await enter(T+"V2.gemCap=true"));console.log('寶石 同一天第二次：',await enter("0"));
 console.log('寶石 今天已經玩過 3 個別的：',await enter(T+"V2.gemCap=true;V2.danceDay=V2.fsDay=V2.cashDay=today()"));console.log('寶石 同樣情形、家長關掉上限：',await enter(T+"V2.gemCap=false;V2.danceDay=V2.fsDay=V2.cashDay=today()"));
 console.log('errs',errs.filter(e=>!/promo|TUNNEL/.test(String(e))).slice(0,4));await b.close()})().catch(e=>{console.error('FAIL',String(e.stack||e).split('\n').slice(0,2).join(' '));process.exit(1)});
