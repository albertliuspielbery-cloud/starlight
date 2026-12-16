// 第二階段 b ④：小遊戲調整（舞會題數、挖化石刷幾下、雨林 6 根＋水果、拼圖組、農場 3 盆、地球儀國旗、恐龍塗色頁）（A31 2026-12-15）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone';
const {page}=await L.open(b,{vp:VPH?{width:390,height:844}:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),wallet:60,sound:true,diff:process.env.DIFF||'mid'})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const SH=new Set((process.env.SHOT||'').split(','));const shot=n=>page.screenshot({path:`shots/mg_${n}${VPH?'_ph':''}.jpg`,type:'jpeg',quality:74});
const nav=async(n)=>{for(let t=0;t<3;t++){for(let k=0;k<40&&await ev(`going`);k++)await W(50);await ev(`S.from='park';go('${n}')`);for(let k=0;k<60;k++){await W(50);if(await ev(`!going&&S.screen==='${n}'`))return true}}console.log('nav fail',n);return false};
const ONLY=new Set((process.env.ONLY||'dance,fossil,vine,puzzle,farm,globe,dino').split(','));
console.log('init',await ev(`JSON.stringify({err:window.__mg31err||'',fr:typeof FRUIT31,pz:typeof __pz31set,pins:typeof __gl31pins})`));
await ev(`V2.parkSeen=Object.assign(V2.parkSeen||{},{dance:5,fossil26:5,vine6:5,puzzle9:5,farm:5,globe8:5,rocket26:5});S.from='park'`);
if(ONLY.has('dance')){console.log('DANCE_N:',await ev(`DANCE_N`))}
if(ONLY.has('fossil')){for(const d of ['easy','mid','hard']){await nav('fossil26');await W(600);await ev(`(()=>{const b=document.querySelector('#p23fdiff .r26opt[data-v="${d}"]');if(b)b.click()})()`);await W(300);
 await ev(`window.__fs=__P23.f.start('trex','valley');__P23.f.tool('brush')`);await W(800);await ev(`(()=>{const F=__P23.f.S();})()`);
 const F0=JSON.parse(await ev(`JSON.stringify((()=>{const F=__P23.f.S();const cv=document.getElementById('f26sand');const r=cv.getBoundingClientRect();return {pos:F.pos,rad:F.rad,r:{x:r.x,y:r.y,w:r.width,h:r.height}}})())`));
 const res=[];for(let i=0;i<F0.pos.length;i++){const Q=F0.pos[i],rr=F0.rad[i]||30;const sx=v=>F0.r.x+v/600*F0.r.w,sy=v=>F0.r.y+v/340*F0.r.h;let n=0;const ys=[0,-.4,.4,-.8,.8,0,-.2,.2,-.6,.6,0,0,0,0,0];
  while(n<15){const got=await ev(`__P23.f.S().found.includes(${i})`);if(got)break;const y=Q.y+ys[n]*rr;await page.mouse.move(sx(Q.x-rr-20),sy(y));await page.mouse.down();
   for(let k=1;k<=6;k++){await page.mouse.move(sx(Q.x-rr-20+(2*rr+40)*k/6),sy(y));await W(16)}await page.mouse.up();await W(160);n++}res.push(n)}
 console.log('fossil',d,'strokes per piece:',res.join(','),'avg',(res.reduce((a,b)=>a+b,0)/res.length).toFixed(1));await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove())`);await nav('park');await W(300)}
 // 簡單級結束卡：沒有數一數
 await nav('fossil26');await W(500);await ev(`(()=>{const b=document.querySelector('#p23fdiff .r26opt[data-v="easy"]');if(b)b.click()})()`);await ev(`__P23.f.start('trike','valley')`);await W(500);
 await ev(`(()=>{const F=__P23.f.S();F.pos.forEach((Q,i)=>__P23.f.found(i))})()`);await W(1500);await ev(`__P23.f.build&&__P23.f.build()`);await W(800);
 const autoB=await ev(`(()=>{try{const F=__P23.f.S();return F.phase}catch(e){return 'x'}})()`);console.log('fossil phase after found:',autoB);
 if(SH.has('fossil'))await shot('fossil_after');await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove())`);await nav('park');await W(300)}
if(ONLY.has('vine')){await nav('vine6');await W(600);await ev(`(()=>{const b=document.querySelector('.vn29card[data-v="easy"],#vn29diffs .ch5opt[data-v="easy"],[data-v="easy"]');if(b)b.click()})()`);await W(300);
 await ev(`(()=>{const g=document.querySelector('#vn29go,#vn6go,.ch5go');if(g)g.click()})()`);await W(3500);
 for(let k=0;k<40;k++){const st=await ev(`(()=>{const f=document.querySelector('.vn29way');if(f){f.click();return 'fork'}const b=[...document.querySelectorAll('.vn29vine.c .vn29ban')].find(x=>+x.closest('.vn29vine').dataset.v===+(document.querySelector('.vn29st')||{dataset:{}}).dataset.next);if(b){b.click();return 'tap'}return document.querySelectorAll('.vn29got i.on,#vn29got i.on').length+'|'+document.querySelectorAll('.vn29got i,#vn29got i').length})()`);
  if(k%6===0)console.log(' vine',k,st);if(/^6\|6/.test(st))break;await W(1100)}
 await W(9000);console.log('vine end:',await ev(`JSON.stringify({cells:document.querySelectorAll('.vn29got i,#vn29got i').length,fruit:FRUIT31.list()})`));if(SH.has('vine'))await shot('vine_end');
 await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove())`);await nav('park');await W(300)}
if(ONLY.has('puzzle')){const sets=[];for(let i=0;i<3;i++){await nav('puzzle9');await W(600);await ev(`(()=>{const b=document.querySelector('#pz9diffs .ch5opt[data-v="easy"]');if(b)b.click();const g=document.querySelector('#pz9start');if(g)g.click()})()`);await W(1500);
  sets.push(await ev(`[...document.querySelectorAll('.pz9pc')].map(b=>b.dataset.k).sort().join(',')`));if(i===0&&SH.has('puzzle'))await shot('puzzle');await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove())`);await nav('park');await W(300);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`)}
 console.log('puzzle easy sets:',sets.join(' / '))}
if(ONLY.has('farm')){await ev(`V2.farm={sill:[],cur:{s:'sun',st:2},cur2:{s:'tom',st:1}};save2()`);await nav('farm');await W(1500);
 console.log('farm pots:',await ev(`[...document.querySelectorAll('.fmpot')].map(p=>p.id+(p.classList.contains('empty')?'(空)':'')).join(',')`));if(SH.has('farm'))await shot('farm');
 await ev(`(()=>{const b=document.querySelector('.fmseed');if(b)b.click()})()`);await W(800);console.log('farm after plant:',await ev(`JSON.stringify({c3:V2.farm.cur3})`));if(SH.has('farm'))await shot('farm3');
 await ev(`hush();go('park')`);await W(500)}
if(ONLY.has('globe')){await ev(`['jp','fr','br','au','eg'].forEach(c=>PASS30.add(c));document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('globe8')`);await W(1500);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove());if(S.screen!=='globe8'){S.from='park';go('globe8')}`);await W(2500);console.log('globe scr:',await ev(`S.screen`));await ev(`(()=>{const g=document.querySelector('#gl8go,.ch5go');if(g)g.click()})()`);await W(3000);if(SH.has('globe'))await shot('globe');
 console.log('globe ok');await ev(`hush();go('park')`);await W(500)}
if(ONLY.has('dino')){await nav('coloring');await W(600);const before=await ev(`PICS.filter((p,i)=>p&&p.dino31&&document.querySelector('.ccard[data-i="'+i+'"]')).length`);
 await ev(`(()=>{const P=__P23.st();P.fm=P.fm||{};P.fm.trex={n:1,t:Date.now(),s:'valley'};P.fm.stego={n:1,t:Date.now(),s:'valley'};save2()})();V2.c47cat='animal';S.from='park';go('coloring')`);await W(1200);
 const after=await ev(`JSON.stringify(PICS.map((p,i)=>p&&p.dino31&&document.querySelector('.ccard[data-i="'+i+'"]')?p.n:null).filter(Boolean))`);console.log('dino pages visible before:',before,'after:',after);
 const idx=await ev(`PICS.findIndex(p=>p&&p.dino31==='dino31_trex')`);if(SH.has('dino'))await shot('dino_cards');
 await ev(`colorPic(${idx})`);await W(1500);if(SH.has('dino'))await shot('dino_page');console.log('dino page screen:',await ev(`S.screen`))}
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
