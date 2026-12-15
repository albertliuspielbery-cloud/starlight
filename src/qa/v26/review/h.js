// 2.5 整合審查共用（2026-12-03 星光工作室 Starlight Studio）
const L=require('../../s7/lib.js');
const res=[];const ok=(c,m)=>{res.push([!!c,m]);console.log((c?'PASS ':'FAIL ')+m)};
const mk=page=>{const ev=s=>page.evaluate(x=>__ev(x),s);const w=ms=>page.waitForTimeout(ms);
 const until=async(cond,ms=8000)=>{const t=Date.now();while(Date.now()-t<ms){try{if(await ev(cond))return true}catch(e){}await w(150)}return false};
 // 在 stage 自動作答，直到離開 stage 或到過關畫面
 const playStage=async(maxMs=60000,stopAt)=>{const t=Date.now();let lastQ=-1,stuck=0;
  while(Date.now()-t<maxMs){const st=await ev(`({scr:S.screen,q:S.q,lock:!!S.lock,ov:!!document.querySelector('.stage .overlay'),code:(S.qs||[])[S.q]})`).catch(()=>null);if(!st)break;
   if(st.scr!=='stage')return {left:st.scr};
   if(stopAt&&await ev(stopAt).catch(()=>false))return {stop:true};
   if(st.ov){await page.evaluate(()=>{const o=document.querySelector('.stage .overlay');const b=o&&o.querySelector('button');if(b)b.click()});await w(500);continue}
   if(!st.lock){const a=await ev(`(()=>{try{return window.__s6.autoAnswer()}catch(e){return 'err '+e.message}})()`);if(a!==true){stuck++;if(stuck>6&&/^(write|R:|W:|tr)/.test(String(st.code||''))){await ev(`right(document.querySelector('.stage .play')||document.body,[])`).catch(()=>{});stuck=0}else if(stuck>40)return {stuck:st.code}}}
   await w(400);try{await page.evaluate(()=>document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})))}catch(e){}await w(300)}
  return {timeout:true}};
 return {ev,w,until,playStage}};
module.exports={L,ok,res,mk};
