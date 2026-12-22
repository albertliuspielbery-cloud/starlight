// 3.2 小小廚師彩虹蔬菜捲：上架、大寶石換、三種難度自動做完（A32 2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone';
const {page}=await L.open(b,{vp:VPH?{width:390,height:844}:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),wallet:60,sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const SH=new Set((process.env.SHOT||'').split(','));const shot=n=>page.screenshot({path:`shots/ck32_${n}${VPH?'_ph':''}.jpg`,type:'jpeg',quality:74});
console.log('init',await ev(`JSON.stringify({err:window.__shop31err||window.__ch31err||window.__mk31err||'',shop:Object.keys(BIG31.SHOP).length,total:Object.values(BIG31.SHOP).filter(x=>!/^old:/.test(x.id)).reduce((t,x)=>t+x.cost,0)})`));
await ev(`BIG31.add(12,'test');V2.parkSeen=Object.assign(V2.parkSeen||{},{chef5:5});go('chef5')`);await W(1500);if(SH.has('menu'))await shot('menu');
console.log('menu:',await ev(`[...document.querySelectorAll('#ch5modes .ch5opt')].map(b=>b.textContent.replace(/\\s+/g,'')).join(' | ')`));
await ev(`document.querySelector('.c31c[data-c31="roll"]').click()`);await W(900);if(SH.has('buy'))await shot('buy');
console.log('buy card:',await ev(`(document.querySelector('.b31c')||{}).textContent.replace(/\\s+/g,'')`));await ev(`document.querySelector('.b31yes').click()`);await W(1200);await ev(`document.querySelector('.b31ok')&&document.querySelector('.b31ok').click()`);await W(500);
console.log('owned pancake:',await ev(`BIG31.has('ck32_roll')+' n='+BIG31.n()`));
await ev(`['ck31_yogurt','ck31_jelly','ck31_palette'].forEach(id=>BIG31.own(id));hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());SCREENS.chef5()`);await W(1200);
for(const m of (process.env.MODES||'roll').split(',')){for(const d of (process.env.DIFFS||'easy,mid,hard').split(',')){
 await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());SCREENS.chef5()`);await W(900);
 await ev(`__CH31.pick('${m}');document.querySelector('#ch5diffs .ch5opt[data-v="${d}"]').click()`);await W(300);await ev(`__CH31.pick('${m}')`);await W(200);
 await ev(`document.querySelector('#ch5go').click()`);await W(1500);
 let shotDone=false;const t0=Date.now();
 while(Date.now()-t0<60000){const st=JSON.parse(await ev(`JSON.stringify(__CH31.state())`)||'null');if(!st||st.phase==='end')break;
  if(st.phase==='make'){const want=st.seq[st.put.length];await ev(`__CH31.place('${want}')`);await W(250);continue}
  if(st.phase==='ask'){if(!shotDone&&SH.has(m)){await W(600);await shot(m+'_'+d);shotDone=true}await ev(`(()=>{const b=document.querySelector('#ch5nums .ch5num[data-v="${st.ans}"]');if(b)b.click()})()`);await W(600);continue}
  await W(400)}
 await W(3000);const fin=await ev(`(document.querySelector('.ch5end h2')||{}).textContent||''`);const st=await ev(`JSON.stringify(__CH31.state())`);
 console.log(m,d,'→',fin,st.slice(0,120))}}
await require('./vchk.js')(page,'chef32.js');console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
