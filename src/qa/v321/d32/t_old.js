// 原本的玩法還能進去：浮沉小水盆（猜一猜、讓它浮起來）、星光舞台（出發）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:70,progs:Array(70).fill(10),sound:true}),errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const go=async(k,sel)=>{for(let i=0;i<8;i++){await ev(`S.from='park';go('${k}')`);await W(1200);if(await page.$(sel))return true}return false};
 for(const k of ['guess','lift']){console.log(k,await go('floatsink','.gb9menu'));await page.click(`.gb9card[data-k="${k}"]`);await page.click('.gb9go');await W(2500);console.log(' 進去了',await page.evaluate(()=>!!document.querySelector('#fitem')+' 大卡還在 '+!!document.querySelector('.bt33card')));await ev("go('park')");await W(700)}
 console.log('stage',await go('idolstage','#gc9menu'));await page.click('#gc9go');await W(2500);console.log(' 進去了',await page.evaluate(()=>!!document.querySelector('#iscene')+' 大卡還在 '+!!document.querySelector('.bd33card')));
 console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))).slice(0,6));await b.close()})().catch(e=>{console.error('FAIL',e.message.split('\n')[0]);process.exit(1)});
