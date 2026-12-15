const L=require('../../s7/lib.js');
const VP=process.env.VP==='ip'?{width:390,height:844}:process.env.VP==='land'?{width:844,height:390}:process.env.VP==='se'?{width:375,height:667}:{width:1180,height:820};const tag=process.env.VP||'ipad';
(async()=>{const b=await L.chromium.launch();const errs=[];const lite=process.env.LITE==='1';
 const {page}=await L.open(b,{ver:'app',hero:process.env.HERO||'princess',owned:['full'],errs,vp:VP,save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54,lite,liteUser:true})});
 await page.evaluate(()=>{if(!window.KEEP29){const M={};window.KEEP29={add(c,i,o){M[c]=M[c]||{};const n=!M[c][i];M[c][i]=o;return n?'new':'have'},has(c,i){return !!(M[c]&&M[c][i])},list(c){return Object.entries(M[c]||{}).map(([id,o])=>({cat:c,id,...o}))}}}});
 for(const m of (process.env.M||'sand,ice').split(',')){
  await page.evaluate(()=>__ev(`go('chef5')`));await page.waitForTimeout(1500);
  if(m==='sand')await page.screenshot({path:`c2_menu_${tag}.jpg`,type:'jpeg',quality:75});
  await page.evaluate(m=>{document.querySelector(`#ch5modes .ch5opt[data-v="${m}"]`).click();document.querySelector('#ch5go').click()},m);
  for(let g=0;g<3;g++){await page.waitForTimeout(2200);
   await page.evaluate(async()=>{const S26=window.__CH26&&__CH26.state&&__CH26.state();const API=(S26&&S26.mode&&!['sand','fruit'].includes(S26.mode))?__CH26:__CH5;
    for(let i=0;i<40;i++){const s=API.state();if(!s||s.phase!=='make')break;const k=s.seq[s.put.length];if(k==null)break;API.place(k);await new Promise(r=>setTimeout(r,200))}});
   if(g===0){await page.waitForTimeout(400);await page.screenshot({path:`c2_${m}_${tag}.jpg`,type:'jpeg',quality:75})}
   // answer whatever question buttons
   for(let t=0;t<12;t++){await page.waitForTimeout(700);const done=await page.evaluate(()=>{const S26=window.__CH26&&__CH26.state&&__CH26.state();const st=(S26&&S26.phase)?S26:__CH5.state();if(!st||st.phase==='make'&&st.put.length===0)return 1;
     const bs=[...document.querySelectorAll('.ch5num,#ch5nums button')];if(!bs.length)return 0;const n=st.seq?st.seq.length:0;let b2=bs.find(x=>+x.dataset.v===n)||bs.find(x=>!x.classList.contains('dim'));if(b2)b2.click();return 0});if(done)break}
  }
  await page.waitForFunction(()=>document.querySelector('.ch5ov'),null,{timeout:20000}).catch(()=>console.log('no end',m));await page.waitForTimeout(800);
  await page.screenshot({path:`c2_end_${m}_${tag}.jpg`,type:'jpeg',quality:75});
  await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()))}
 console.log('recipes',await page.evaluate(()=>JSON.stringify(KEEP29.list('recipe').map(x=>x.id+'='+x.name))));
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
