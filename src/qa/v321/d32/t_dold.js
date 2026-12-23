// 英文動一動原本的玩法還能進去：第 1 級、老師說；離開動作轉盤的途中不會留下東西；沒聲音時有字可看
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:70,progs:Array(70).fill(10),sound:false}),errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const go=async(k,sel)=>{for(let i=0;i<8;i++){await ev(`S.from='park';go('${k}')`);await W(1200);if(await page.$(sel))return true}return false};
 console.log('eact',await go('eact','.eacard'),'卡片數',await page.evaluate(()=>document.querySelectorAll('.ealv>*').length+' 動作轉盤 '+document.querySelectorAll('.dc33card').length));
 await page.click('.eacard[data-lv="1"]');await W(2000);console.log('第 1 級',await page.evaluate(()=>!!document.querySelector('.eals .eabig')));
 await go('eact','.eacard');await page.click('.gc9tscard');await W(2500);console.log('老師說',await ev('S.screen'),await page.evaluate(()=>document.querySelector('#screen').textContent.slice(0,40)));
 await go('eact','.dc33card');await page.click('.dc33card');await page.waitForFunction(()=>window.__DC33&&__DC33.G()&&__DC33.G().st==='pull');await W(500);await page.evaluate(()=>__DC33.G().api.yank());await W(1500);await page.evaluate(()=>document.querySelector('#dcback').click());await W(1500);console.log('轉到一半離開',await ev('S.screen'),await page.evaluate(()=>!!document.querySelector('.dc33')));await W(4000);console.log(' 之後還在',await ev('S.screen'));
 // 關聲音：聽的題目要看得到字
 await go('eact','.dc33card');await page.click('.dc33card');await page.waitForFunction(()=>__DC33.G()&&__DC33.G().st==='pull');await page.evaluate(()=>{const g=__DC33.G();__ev('S.sound=false');g.R.L.splice(0,3);g.i=-1;g.api.next()});await page.waitForFunction(()=>__DC33.G().st==='set');console.log('關聲音的題目',await page.evaluate(()=>document.querySelector('#dcbn p').textContent));
 // 轉三次錯：會自己轉到對的
 for(let k=0;k<3;k++){await page.evaluate(()=>{const g=__DC33.G(),c=g.R.L[g.i].c;while(g.v[0]===c.w)g.api.step(0,1);g.api.yank()});await page.waitForFunction(()=>__DC33.G().st!=='set');await page.waitForFunction(()=>__DC33.G().st==='set',null,{timeout:40000})}
 console.log('錯三次後轉盤',await page.evaluate(()=>{const g=__DC33.G(),c=g.R.L[g.i].c;return g.v[0]===c.w&&g.v[1]===c.a&&(!c.t||g.v[2]===c.t)}));
 console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))).slice(0,6));await b.close()})().catch(e=>{console.error('FAIL',e.message.split('\n')[0]);process.exit(1)});
