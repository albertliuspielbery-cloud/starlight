const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54,lite:false,liteUser:true})});
 for(const m of ['sand','fruit','ice','rice','cake']){for(const d of ['mid','hard']){
  await page.evaluate(()=>__ev(`go('chef5')`));await page.waitForTimeout(1200);
  await page.evaluate(([m,d])=>{document.querySelector(`#ch5modes .ch5opt[data-v="${m}"]`).click();document.querySelector(`#ch5diffs .ch5opt[data-v="${d}"]`).click();document.querySelector('#ch5go').click()},[m,d]);await page.waitForTimeout(1500);
  const r=await page.evaluate(async()=>{const API=(window.__CH26&&__CH26.state&&__CH26.state()&&__CH26.state().mode&&__CH26.state().mode!=='sand'&&__CH26.state().mode!=='fruit')?__CH26:__CH5;const st=API.state();if(!st)return 'nostate';
    for(let i=0;i<40;i++){const s=API.state();if(!s||s.phase!=='make')break;const k=s.seq[s.put.length];if(k==null)break;API.place(k);await new Promise(r=>setTimeout(r,150))}
    const sv=document.querySelector('#ch5sv');const bb=sv.getBBox();const br=document.querySelector('#ch5board').getBoundingClientRect();return {mode:st.mode,bb:[bb.x,bb.y,bb.width,bb.height].map(Math.round),board:[br.width,br.height].map(Math.round)}});
  console.log(m,d,JSON.stringify(r))}}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
