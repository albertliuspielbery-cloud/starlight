// 舞會小驚喜四種各看一張；量寵物、朋友有沒有站在地板上（A32 2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
await ev(`S.lite=false;document.body.classList.remove('lite');hush();go('dance')`);await W(1000);await ev(`(()=>{const g=document.querySelector('#gc9go');if(g)g.click()})()`);await W(1500);
for(const k of ['pet','friends']){await ev(`window.__dn32ev='${k}';__DN32.party(document.getElementById('dfloor'))`);await W(1500);
 console.log(k,await ev(`JSON.stringify([...document.querySelectorAll('.dn32pty span')].map(s=>{const c=getComputedStyle(s),r=s.getBoundingClientRect(),v=s.querySelector('svg'),q=v.getBoundingClientRect(),f=document.getElementById('dfloor').getBoundingClientRect(),cv=getComputedStyle(v);return {span:[r.top,r.bottom].map(Math.round),svg:[q.top,q.bottom].map(Math.round),floor:[f.top,f.bottom].map(Math.round),pos:c.position,bottom:c.bottom,top:c.top,vb:v.getAttribute('viewBox'),svpos:cv.position,tr:cv.transform,mar:cv.margin,cls:s.className+'/'+v.getAttribute('class')}}))`));
 await page.screenshot({path:`shots/dn32_party_${k}.jpg`,type:'jpeg',quality:74});await W(4200)}
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
