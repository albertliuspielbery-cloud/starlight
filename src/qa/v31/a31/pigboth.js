// 審查 R2 修正：存錢小豬關掉時我的家沒有咚咚（C）、家長設定的說明（D）、咚咚吐大寶石時點寶石有回饋不扣（F）、
// 大寶石換到的東西公主王子都有（G）、seat31:form／who 自動作答第二次呼叫不出錯（H）（A31 2026-12-15）
const R=require('./r2lib.js');const out=(...a)=>console.log(...a);
(async()=>{const b=await R.L.chromium.launch();let bad=0;const ok=(c,m)=>{if(!c){bad++;out('  ✗',m)}else out('  ✓',m)};
const full=Array(65).fill(10);
// ---- C ----
let g=await R.open(b,{save:R.L.save40('princess',{chDone:65,ch:64,progs:full,wallet:300}),v2:{pigOff:true,parkSeen:{piggy5:3,home29:3}}});
await g.ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('home29')`);await g.W(1800);
let r=await g.ev(`JSON.stringify({scr:S.screen,pig:document.querySelectorAll('#screen [data-k="piggy5"]').length})`);ok(JSON.parse(r).pig===0,`關掉時我的家沒有咚咚 ${r}`);await g.shot('home_pigoff');
await g.ev(`go('piggy5')`);await g.W(1200);r=await g.ev(`S.screen`);ok(r!=='piggy5',`關掉時進不去咚咚（現在 ${r}）`);
r=await g.ev(`JSON.stringify([BIG31.feedOne(),S.wallet])`);ok(JSON.parse(r)[0]==='off'&&JSON.parse(r)[1]===300,`關掉時餵不了、不扣寶石 ${r}`);
// ---- D ----
await g.ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());V2.pigOff=false;save2();go('title')`);await g.W(2500);await g.ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);await g.W(300);
await g.ev(`(()=>{const b=document.querySelector('#pzone');if(b)b.click()})()`);await g.W(900);
const q=await g.ev(`(document.querySelector('.overlay b.gold')||{}).textContent||''`);const m=q.match(/(\d+)\s*[×x]\s*(\d+)/);
if(await g.ev(`!!document.querySelector('#pg')`)){await g.page.fill('#pg',String(m?(+m[1])*(+m[2]):0));await g.ev(`document.querySelector('#pgok').click()`);await g.W(1200)}
await g.ev(`(()=>{const e=document.querySelector('.overlay .hrow[data-k="set"]');if(e)e.click()})()`);await g.W(1200);
await g.ev(`(()=>{const e=document.querySelector('.overlay [data-c="gem"]');if(e)e.click()})()`);await g.W(1200);
const t=await g.txt(900);ok(/咚咚肚子裡有/.test(t)&&/大寶石/.test(t)&&!/1 元＝1 顆寶石|存夠了由您確認換大獎/.test(t),'家長設定說明：'+t.replace(/^.*存錢小豬/,'存錢小豬').slice(0,140));await g.shot('parent_gem31');
await g.ctx.close();
// ---- F ----
g=await R.open(b,{save:R.L.save40('princess',{chDone:65,ch:64,progs:full,wallet:100}),v2:{parkSeen:{piggy5:3}}});
await g.ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());try{const s=V2.big31||(V2.big31={n:0});s.f=19;s.d='';s.m=0;save2()}catch(e){};go('piggy5')`);await g.W(1800);
await g.ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
await g.ev(`window.__pig31feed&&__pig31feed()`);await g.W(500);const w0=await g.ev(`S.wallet|0`);
for(let i=0;i<4;i++){await g.ev(`(()=>{const x=document.querySelector('#pg5gems .pg5g');if(x){x.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:7}));x.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:7}))}})()`);await g.W(150)}
const bump=await g.ev(`(document.querySelector('.pg5pig,.p31pig,#pg5pig')||{className:''}).className`);
const w1=await g.ev(`S.wallet|0`);ok(w1===w0,`吐大寶石時點寶石不扣（${w0}→${w1}），咚咚 class：${String(bump).slice(0,40)}`);
await g.W(3500);await g.ctx.close();
// ---- G ----
g=await R.open(b,{hero:'prince',save:R.L.save40('prince',{chDone:65,ch:64,progs:full,wallet:100})});
await g.ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());BIG31.add(12,'test');go('title')`);await g.W(1000);
await g.ev(`BIG31.buy('bee31')`);await g.W(800);await g.ev(`(()=>{const b=document.querySelector('.b31yes');if(b)b.click()})()`);await g.W(800);
r=await g.ev(`JSON.stringify({own:S.owned.includes('bee31'),gv:V2.big31.gv,n:BIG31.n()})`);ok(JSON.parse(r).own&&JSON.parse(r).gv.o.includes('bee31'),'王子換到蜜蜂、記成兩邊都有 '+r);
const v2=await g.ev(`localStorage.getItem('pp4v2')`);await g.ctx.close();
g=await R.open(b,{hero:'princess',save:R.L.save40('princess',{chDone:65,ch:64,progs:full}),v2:JSON.parse(v2)});await g.W(3000);
r=await g.ev(`JSON.stringify({own:S.owned.includes('bee31'),n:BIG31.n()})`);ok(JSON.parse(r).own,'公主也有蜜蜂 '+r);await g.ctx.close();
// ---- H ----（每一題開新的頁面，第一步自己點對，再叫自動作答）
for(const code of ['seat31:form','seat31:who']){g=await R.open(b,{save:R.L.save40('princess',{chDone:65,ch:64,progs:full})});
 await g.ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(64);S.level=1;S.prog=1;S.q=0;S.qs=[${JSON.stringify(code)},'quiz:大舞台'];go('stage')`);await g.W(1300);
 await g.ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await g.W(1800);
 const c1=await g.ev(`(()=>{const w=document.querySelector('.s11dk.who');const n=w?w.dataset.r:document.querySelectorAll('.s11frow').length;const b=document.querySelector('.s11numb[data-n="'+n+'"]');if(b){b.click();return 'clicked '+n}return 'none '+n})()`);await g.W(1400);
 let e='';try{await g.ev(`S.__auto()`)}catch(x){e=String(x).slice(0,120)}let s='';for(let k=0;k<40;k++){await g.W(400);s=await g.ev(`S.q+'|'+S.screen`);if(!s.startsWith('0|'))break}ok(!e&&R.clean(g.errs).length===0&&s.startsWith('1|'),`${code} 第一步點對後再自動作答：${c1} → ${s} ${e}`);out('ERRS',R.clean(g.errs).slice(0,5));await g.ctx.close()}
out(bad?`有 ${bad} 項沒過`:'全部通過');await b.close()})();
