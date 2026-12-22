// 身體拼圖的臉在真的題目裡：開始（虛線影子）和放好 → shots/p4_face_<DIFF>_<VP>_<a|b>.jpg
const L=require('../../../s7/lib.js');const VPS={pad:[1180,820],phone:[390,844],phoneL:[844,390]};
(async()=>{const b=await L.chromium.launch();const errs=[];
 for(const c of (process.env.CASES||'easy:pad,mid:pad,hard:pad,hard:phone,easy:phoneL').split(',')){const [diff,vp]=c.split(':');const [w,h]=VPS[vp];
  const {page,ctx}=await L.open(b,{vp:{width:w,height:h},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:69,ch:65,progs:Array(69).fill(10).concat([0]),diff,sound:true})});const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
  await ev(`hush();clearEnd&&clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(65);S.level=1;S.prog=1;S.q=0;S.qs=['body32:face','quiz:五種感覺'];go('stage')`);await W(1200);
  await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1900);
  const st=()=>page.evaluate(()=>{const q=s=>[...document.querySelectorAll('.s12fbox '+s)].filter(x=>getComputedStyle(x).display!=='none').map(x=>x.getAttribute('class').split(' ')[1].replace('a32x',''));return JSON.stringify({slots:document.querySelectorAll('.s12fslot').length,done:document.querySelectorAll('.s12fslot.done').length,ghost:q('.a32xgh'),real:q('.a32xrl')})});
  console.log(c,'開始',await st());await page.screenshot({path:__dirname+`/../shots/p4_face_${diff}_${vp}_a.jpg`,type:'jpeg',quality:85});
  await ev(`S.__auto&&S.__auto()`);await W(diff==='hard'?1750:950);console.log(c,'放好',await st());await page.screenshot({path:__dirname+`/../shots/p4_face_${diff}_${vp}_b.jpg`,type:'jpeg',quality:85});await ctx.close()}
 console.log('errs',errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4));await b.close()})();
