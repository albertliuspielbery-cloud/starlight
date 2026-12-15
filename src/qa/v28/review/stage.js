const L=require('../../s7/lib.js');const Q=require('../../s7/qtest.js');const HERO=process.env.HERO||'prince';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero:HERO,owned:['full'],errs,vp:process.env.VP==='iphone'?{width:390,height:844}:{width:1180,height:820},save:L.save40(HERO,{chDone:30,ch:30,progs:Array(30).fill(10).concat(Array(25).fill(0)),tutWard:1})});
const E=s=>page.evaluate(s=>__ev(s),s);const w=ms=>page.waitForTimeout(ms);
await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await E(`(setCh(30),going=false,go('map'),1)`);await w(1000);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
await E(`(going=false,startLevel(0),1)`);await w(1500);console.log('qs',await E('JSON.stringify(S.qs)'));
for(let k=0;k<30;k++){const s=await E('S.screen');if(s!=='stage'){console.log('left stage →',s);break}
 const ov=await page.evaluate(()=>{const o=document.querySelector('.stage .overlay');return o?o.textContent.trim().slice(0,40)+' btns:'+[...o.querySelectorAll('button')].map(b=>b.textContent.trim().slice(0,8)).join('/'):''});
 if(ov){console.log(k,'overlay',ov);await page.evaluate(()=>{const b=document.querySelector('.stage .overlay button');b&&b.click()});await w(1200);continue}
 const st=await E('JSON.stringify({q:S.q,code:S.qs[S.q],lock:S.lock,ans:S.ans,auto:typeof S.__auto})');if(JSON.parse(st).lock){console.log(k,'lock',st);await w(800);continue}
 const r=await Q.answer(page);console.log(k,st,'→',r);await w(500)}
await page.screenshot({path:__dirname+'/stage_debug_'+HERO+'.jpg',type:'jpeg',quality:60});console.log('end',await E('JSON.stringify({scr:S.screen,q:S.q,p:S.progs[30]})'),errs.filter(e=>!/promo|TUNNEL/.test(e)));await b.close()})();
