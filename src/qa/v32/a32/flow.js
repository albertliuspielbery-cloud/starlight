// 流程：第 65 章大結局接第十二季、第 66 章故事、大地圖第十四段、破關禮物＋筆記蓋章（66～69）、第 70 章季完結→獎狀＋筆記蓋滿、房間健康角落（身高尺、小夜燈）、遊樂園禮物（A32 2026-12-22）
const L=require('../../s7/lib.js');const hero=process.env.HERO||'princess';
const VP=process.env.VP==='phone'?{width:390,height:844}:process.env.VP==='phoneL'?{width:844,height:390}:{width:1180,height:820};
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,vp:VP,save:L.save40(hero,{chDone:65,ch:64,progs:Array(65).fill(10).concat([0,0,0,0,0])})});
page.on('pageerror',e=>console.log('STACK',(e.stack||'').slice(0,700)));
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const tag=(hero==='prince'?'_b':'')+(process.env.VP?'_'+process.env.VP.replace('phone','ph'):'');
const thru=async()=>{for(let k=0;k<8;k++){const sc=await ev(`S.screen`);if(sc!=='story19')break;await ev(`hush();(()=>{const b=[...document.querySelectorAll('.st19 button')].pop();if(b)b.click()})()`);await W(900)}await W(1500)};
const shot=n=>page.screenshot({path:`shots/f_${n}${tag}.jpg`,type:'jpeg',quality:74});const SH=new Set((process.env.SHOT||'').split(','));
await ev(`setCh(64);S.prog=10;go('chend')`);await W(1500);await thru();await W(1500);
console.log('65 fin:',await ev(`JSON.stringify({btn:!!document.querySelector('#nextch12'),txt:(document.querySelector('.fin11 p.s11')||{}).textContent})`));
if(SH.has('fin65'))await shot('fin65');
await ev(`hush();document.querySelector('#nextch12').click()`);await W(2000);console.log('after btn:',await ev(`S.screen+' ch='+S.ch`));
if(SH.has('story'))await shot('story66');
await ev(`hush();go('world')`);await W(1800);console.log('world:',await ev(`JSON.stringify({w:WORLD.length,arc:ARCS[ARCS.length-1].t,st:STAGES.map(s=>s[0]).slice(-2)})`));if(SH.has('world'))await shot('world');
await ev(`hush();go('map')`);await W(1800);if(SH.has('map'))await shot('map66');
const finish=async(c)=>{await ev(`hush();clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('title')`);await W(2600);await ev(`hush();setCh(${c-1});S.level=9;S.prog=9;S.q=0;S.qs=['quest32:${c}'];go('stage')`);await W(1200);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
 await ev(`levelDone()`);await W(2500);let stamped=false;
 for(let k=0;k<9;k++){const t=await ev(`(()=>{const b=document.querySelector('#s12nbok,#next,#cont,.overlay .btn');if(b){const t=b.id||b.textContent;return t}return S.screen})()`);
  if(t==='s12nbok'&&!stamped){stamped=true;await W(1400);if(SH.has('nb'+c))await shot('nb'+c);console.log(c,'stamp:',await ev(`JSON.stringify({on:document.querySelectorAll('.s12nb .s12st.on').length,nb:NB32.get()})`))}
  if(t==='chend'||t==='map'||t==='world'||t==='story19'||t==='title')break;
  if(t==='cont'&&SH.has('prize'+c)){await W(900);await shot('prize'+c)}
  await ev(`(()=>{const b=document.querySelector('#s12nbok,#next,#cont,.overlay .btn');if(b)b.click()})()`);await W(1800)}await W(1200)};
for(const c of [66,67,68,69]){await finish(c);console.log(c,'end:',await ev(`S.screen+' owned:'+[ISBOY?'b_coat32':'coat32','mag32',ISBOY?'b_pj32':'pj32'].map(x=>x+'='+S.owned.includes(x)).join(',')+' ruler:'+(S.roomOwned||[]).filter(x=>/body32/.test(x)).join('|')+' chDone:'+S.chDone`))}
// 第 70 章
await ev(`hush();clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('title')`);await W(2600);
await finish(70);console.log('70 end:',await ev(`S.screen+' koala:'+S.owned.includes('koala32')+' room:'+(S.roomOwned||[]).filter(x=>/body32/.test(x)).join('|')+' chDone:'+S.chDone`));
await ev(`hush();clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('title')`);await W(2600);await ev(`hush();S.chDone=Math.max(S.chDone,70);setCh(69);S.prog=10;go('chend')`);await W(1500);await thru();await W(2500);
console.log('fin:',await ev(`JSON.stringify({fin12:!!document.querySelector('.fin12'),btns:[...document.querySelectorAll('.endbtns button')].map(b=>b.id).join('|')})`));if(SH.has('fin'))await shot('fin70');
await ev(`hush();document.querySelector('#gcert').click()`);await W(1800);if(SH.has('cert'))await shot('cert12');
console.log('cert:',await ev(`!!document.querySelector('.cert12')+' '+(document.querySelector('.cert12 .certtt')||{}).textContent`));
await ev(`hush();document.querySelector('#certok').click()`);await W(1200);
await ev(`hush();document.querySelector('#gnote')&&document.querySelector('#gnote').click()`);await W(1500);console.log('note:',await ev(`document.querySelectorAll('.s12nbcard .s12st.on').length`));if(SH.has('note'))await shot('note');
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());save();S.room=Object.assign(S.room||{},{body32:'body32both'});save();go('room','body32')`).catch(e=>console.log('room ev',e.message));await W(1800);
console.log('room:',await ev(`JSON.stringify({tabs:[...document.querySelectorAll('.tab[data-s]')].map(t=>t.dataset.s).slice(-3),ruler:!!document.querySelector('.s12rm-ruler32'),lamp:!!document.querySelector('.s12rm-lamp32'),opts:[...document.querySelectorAll('.ropts .ropt[data-v]')].map(b=>b.dataset.v),seasons:__s12seasons()})`));if(SH.has('room'))await shot('room');
await ev(`(()=>{const l=document.querySelector('.s12rm-lamp32');if(l)l.dispatchEvent(new MouseEvent('click',{bubbles:true}))})()`);await W(600);if(SH.has('room'))await shot('room_off');
console.log('g22:',await ev(`JSON.stringify({n:G22.ITEMS.filter(x=>x.game==='dent32').length,art:G22.ITEMS.filter(x=>x.game==='dent32').map(x=>((G22.ART||{})[x.id]||'').length>100?1:0).join(''),names:G22.ITEMS.filter(x=>x.game==='dent32').map(x=>x.name).join('、')})`));
await ev(`hush();go('dex')`);await W(1500);console.log('dex:',await ev(`JSON.stringify({row:[...document.querySelectorAll('*')].some(e=>e.children.length===0&&/身體小博士筆記/.test(e.textContent))})`));if(SH.has('dex'))await shot('dex');
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
