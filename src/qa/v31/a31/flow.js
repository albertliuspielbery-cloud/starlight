// 流程：第 60 章大結局接第十一季、第 61 章故事、破關禮物（61 小指揮家禮服、62 小木鼓樂器角、63 舞衣、64 小倉鼠）、第 65 章藝術節→獎狀（不頒新生名牌）、房間藝術角落、遊樂園禮物（A31 2026-12-15 v2）
const L=require('../../s7/lib.js');const fs=require('fs');const hero=process.env.HERO||'princess';const WITHB=process.env.B31==='1';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,vp:process.env.VP==='phone'?{width:390,height:844}:{width:1180,height:820},save:L.save40(hero,{chDone:60,ch:59,progs:Array(60).fill(10).concat([0,0,0,0,0])})});
if(WITHB)for(const f of ['n31e_art.js','n31g_pets.js']){const p='/home/claude/w/s7_b31/mods/'+f;if(fs.existsSync(p))await page.addScriptTag({path:p}).catch(e=>console.log('addB',f,e.message))}
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const tag=(WITHB?'B':'')+(hero==='prince'?'_b':'')+(process.env.VP==='phone'?'_ph':'');
const thru=async()=>{for(let k=0;k<8;k++){const sc=await ev(`S.screen`);if(sc!=='story19')break;await ev(`hush();(()=>{const b=[...document.querySelectorAll('.st19 button')].pop();if(b)b.click()})()`);await W(900)}await W(1500)};
const shot=n=>page.screenshot({path:`shots/f_${n}${tag}.jpg`,type:'jpeg',quality:74});const SH=new Set((process.env.SHOT||'').split(','));
await ev(`setCh(59);S.prog=10;go('chend')`);await W(1500);await thru();
console.log('60 fin:',await ev(`JSON.stringify({btn:!!document.querySelector('#nextch11'),txt:(document.querySelector('.fin10 p.s10')||{}).textContent})`));
await ev(`hush();document.querySelector('#nextch11').click()`);await W(1500);console.log('after btn:',await ev(`S.screen+' ch='+S.ch`));
if(SH.has('story'))await shot('story61');
await ev(`hush();go('world')`);await W(1500);console.log('world:',await ev(`JSON.stringify({w:WORLD.length,arc:ARCS[ARCS.length-1].t,st:STAGES.map(s=>s[0]).slice(-2)})`));if(SH.has('world'))await shot('world');
const finish=async(c)=>{await ev(`hush();clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('title')`);await W(2600);await ev(`hush();setCh(${c-1});S.level=9;S.prog=9;S.q=0;S.qs=['quest31:${c}'];go('stage')`);await W(1200);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
 await ev(`levelDone()`);await W(2500);
 for(let k=0;k<7;k++){const t=await ev(`(()=>{const b=document.querySelector('#next,#cont,.overlay .btn');if(b){const t=b.textContent;b.click();return t}return S.screen})()`);if(t==='chend'||t==='map'||t==='world'||t==='story19')break;await W(2000)}await W(1500)};
for(const c of [61,62,63,64]){await finish(c);console.log(c,'end:',await ev(`S.screen+' cond:'+S.owned.includes(ISBOY?'b_cond31':'cond31')+' dance:'+S.owned.includes(ISBOY?'b_dance31':'dance31')+' drum:'+(S.roomOwned||[]).includes('art31:drum31')+' ham:'+S.owned.includes('hamster31')`));if(SH.has('ch'+c))await shot('end'+c)}
await ev(`S.look.dress=ISBOY?'b_dance31':'dance31';save()`);console.log('pet svg len',await ev(`petSVG('hamster31','').length`));
await ev(`hush();clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('title')`);await W(2600);await ev(`hush();S.chDone=Math.max(S.chDone,64);setCh(64);S.prog=10;go('chend')`);console.log('fin at',await ev(`S.ch+' '+S.screen`));await W(1500);await thru();await W(2000);if(SH.has('fin'))await shot('fin65');
await ev(`hush();document.querySelector('#gcert').click()`);await W(1500);if(SH.has('cert'))await shot('cert11');
console.log('cert:',await ev(`!!document.querySelector('.cert11')+' '+(document.querySelector('.cert11 .certtt')||{}).textContent`));
console.log('fin btns:',await ev(`[...document.querySelectorAll('.endbtns button,#gbadge')].map(b=>b.id||b.textContent).join('|')`));
await ev(`hush();document.querySelector('#certok').click()`);await W(1600);console.log('after cert:',await ev(`!!document.querySelector('.s11bcard')+' badge31 owned:'+S.owned.includes('badge31')+' scr:'+S.screen`));
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.chDone=65;save();S.room=Object.assign(S.room||{},{art31:'art31both'});go('room','art31')`).catch(e=>console.log('room ev',e.message));await W(1500);
console.log('room:',await ev(`JSON.stringify({tabs:[...document.querySelectorAll('.tab[data-s]')].map(t=>t.dataset.s).slice(-3),drum:!!document.querySelector('.s11rm-drum31,[class*=drum31]'),stage:!!document.querySelector('.s11rm-stage31,[class*=stage31]'),owned:(S.roomOwned||[]).filter(x=>x.startsWith('art31')),opts:[...document.querySelectorAll('.ropts .ropt[data-v]')].map(b=>b.dataset.v)})`));if(SH.has('room'))await shot('room');
console.log('g22:',await ev(`JSON.stringify({n:G22.ITEMS.filter(x=>x.game==='hop31').length,art:G22.ART.hp31_drum.length,names:G22.ITEMS.filter(x=>x.game==='hop31').map(x=>x.name).join('')})`));
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
