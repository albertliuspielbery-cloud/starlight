// 第二階段 a：寶石雨、大寶石（合成、寶石袋、換蜜蜂）、重玩寶物徽章、小客人每天換（A31 2026-12-15）
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone';const {page}=await L.open(b,{vp:VPH?{width:390,height:844}:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),wallet:130,sound:true})});
for(const p of ['/home/claude/w/s7/mods/n31y_round2.js'])if(fs.existsSync(p))await page.addScriptTag({path:p});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const SH=new Set((process.env.SHOT||'').split(','));const shot=n=>page.screenshot({path:`shots/p2_${n}${VPH?'_ph':''}.jpg`,type:'jpeg',quality:74});
console.log('init',await ev(`JSON.stringify({big:typeof BIG31,n:BIG31.n(),err:window.__big31err||window.__tr31err||window.__v31err||'',q:typeof __v31q,r2:!!window.__v31r2})`));
// 1. 寶石雨
await ev(`go('park')`);await W(800);
await ev(`(()=>{window.__fg=0;new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>{if(n.classList&&n.classList.contains('fgem'))window.__fg++}))).observe(document.body,{childList:true,subtree:true});const ov=overlay(screen,'<div class="card"><div class="rb"></div></div>');REWARD.rain(document.querySelector('.rb'),()=>{})})()`);
await W(21000);console.log('rain:',await ev(`JSON.stringify({total:window.__rain31,spawned:window.__fg,h2:(document.querySelector('.rb h2')||{}).textContent})`));
await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove());renderBar()`);await W(300);
// 2. 大寶石：上方數字、寶石袋、合成 5 次、第 6 次
console.log('bar:',await ev(`document.getElementById('wallet').textContent.replace(/\\s+/g,' ')`));
await ev(`V2.pigOff=true;save2()`);await ev(`document.getElementById('wallet').click()`);await W(900);if(SH.has('bag'))await shot('bag');
await ev(`document.querySelector('.g31mk').click()`);await W(800);
for(let k=0;k<6;k++){await ev(`(()=>{const b=document.querySelector('.m31go');if(b)b.click()})()`);await W(k===0?1200:300);if(k===0&&SH.has('merge'))await shot('merge');await W(k===0?4200:5200)}
console.log('merge:',await ev(`JSON.stringify({n:BIG31.n(),w:S.wallet,left:BIG31.mergeLeft(),tip:(document.querySelector('.m31tip')||{}).textContent,dis:document.querySelector('.m31go').disabled})`));if(SH.has('full'))await shot('mergefull');
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());V2.big31.d='2000-01-01';`);console.log('new day left:',await ev(`BIG31.mergeLeft()`));
// 3. 換蜜蜂：不夠 → 夠了 → 換
await ev(`BIG31.buy('bee31')`);await W(700);console.log('need:',await ev(`!!document.querySelector('.b31c .b31ok')&&!document.querySelector('.b31yes')`));await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());BIG31.add(10-BIG31.n(),'test')`);
await ev(`BIG31.buy('bee31')`);await W(700);if(SH.has('ask'))await shot('ask');await ev(`document.querySelector('.b31yes').click()`);await W(1200);if(SH.has('yay'))await shot('yay');
console.log('bee:',await ev(`JSON.stringify({own:owns('bee31'),n:BIG31.n()})`));await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
// 4. 重玩找寶物徽章（第 5 章）
await ev(`hush();setCh(4);S.level=2;S.prog=10;S.q=0;S.qs=['quiz:'];go('stage')`);await W(1200);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
const w0=await ev(`S.wallet`);await ev(`levelDone()`);await W(1500);console.log('chest:',await ev(`!!document.querySelector('.tr31chest')`));if(SH.has('chest'))await shot('chest');
await ev(`document.querySelector('.tr31chest').click()`);await W(1600);if(SH.has('badge'))await shot('trbadge');
console.log('tr31:',await ev(`JSON.stringify({has5:TR31.has(5),count:TR31.count()})`),'wallet+',(await ev(`S.wallet`))-w0);
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());for(let c=1;c<=12;c++)if(!TR31.has(c)){V2.tr31[c]='2026-12-15'};S.roomOwned=S.roomOwned||[];if(!S.roomOwned.includes('tr31board:tr31b'))S.roomOwned.push('tr31board:tr31b');S.room.tr31board='tr31b';save();save2()`);
await ev(`go('dex','tre')`);await W(1200);console.log('dex row:',await ev(`(document.querySelectorAll('.trow.tr31r .titem').length)+' unk:'+document.querySelectorAll('.trow.tr31r .titem.unk').length`));if(SH.has('dex'))await shot('dex');
await ev(`go('room','tr31board')`);await W(1200);console.log('board:',await ev(`!!document.querySelector('.tr31rm')`));if(SH.has('room'))await shot('room');
// 5. 小客人每天換
const r=await ev(`(()=>{const G=window.G25;const v=G.st().visit;Object.keys(v).forEach(k=>delete v[k]);v.ch=63;v.round=1;const o=[];const g=()=>{const t=__v25.guestToday();return t?t.ch+'r'+t.round:'-'};
 o.push(g());v.d31='2000-01-01';o.push(g());v.d31='2000-01-02';o.push(g());const t=v.t31;v.cur={day:'2000-01-03',ch:t[0],round:t[1],step:3};v.d31='2000-01-03';o.push(g());v.d31='2000-01-04';o.push(g());return o.join(' → ')+' | q:'+JSON.stringify(v.q31.slice(0,4))})()`);
console.log('visit:',r);
console.log('round2 come:',await ev(`(()=>{const t=__v25.guestToday();return t.round+' '+__v25.D(t.ch).come})()`));
await ev(`go('visit25')`);await W(4500);console.log('card:',await ev(`(document.querySelector('#v25pnl')||{}).textContent.slice(0,80)`));if(SH.has('visit'))await shot('visit');
await ev(`(()=>{const p=document.querySelector('#v25pnl');V31.gem2(p,{},()=>{window.__gdone=1})})()`);await W(1200);if(SH.has('gem2'))await shot('gem2');console.log('gem2 big:',await ev(`BIG31.n()`));
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
