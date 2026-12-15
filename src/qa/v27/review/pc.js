// 2.7 整合：明信片正面圖框（CHS=章,章 HERO VP=phone）
const L=require('../../s7/lib.js');
const hero=process.env.HERO||'princess',ph=process.env.VP==='phone';const vp=ph?{width:390,height:844}:{width:1180,height:820};
(async()=>{const b=await L.chromium.launch();
for(const CH of (process.env.CHS||'45').split(',').map(Number)){const errs=[];
 const g25={got:{},fresh:{},visit:{ch:CH-1,round:1,day:'2026-1-1'},box:[]};
 const {page,ctx}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:55,ch:54}),v2:{gateTour:1,parkSeen:{},g25},vp});
 const ev=s=>page.evaluate(x=>__ev(x),s);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 if(CH===1&&process.env.LONG){console.log('longest',await ev(`(()=>{let m=[0,0];for(let c=1;c<=55;c++){const d=__v25.D(c);const n=(d.card||[]).join('').length;if(n>m[1])m=[c,n]}return JSON.stringify(m)})()`))}
 await ev(`go('visit25')`);await page.waitForTimeout(2800);
 const r=await page.evaluate(()=>{const c=document.querySelector('.v25pc.front'),i=c&&c.querySelector('.v25pci'),t=c&&c.querySelector('.v25pct');const R=e=>{const b=e.getBoundingClientRect();return [b.x|0,b.y|0,b.width|0,b.height|0]};
  return c?{card:R(c),pic:R(i),txt:R(t),txtOver:t.scrollHeight>t.clientHeight+2,W:innerWidth}:null});
 console.log('ch',CH,JSON.stringify(r),'errs',errs.filter(e=>!/promo.json/.test(e)));
 await page.screenshot({path:`${__dirname}/pc_${CH}${ph?'_ph':''}.jpg`,type:'jpeg',quality:70});
 await ctx.close()}
await b.close()})();
