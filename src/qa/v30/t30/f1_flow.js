// T30 全流程：第 55 章破關 → 第 56～60 章第 1、3、6、9、10 關 → 第 60 章結局 → 獎狀 → 注音字母小達人 → 存圖
// HERO=princess|prince  CHS=56,57  LVS=0,2,5,8,9  VP=ipad
const T=require('./t30lib.js');const fs=require('fs');
const hero=process.env.HERO||'princess';const CHS=(process.env.CHS||'56,57,58,59,60').split(',').map(Number);const LVS=(process.env.LVS||'0,2,5,8,9').split(',').map(Number);
const SH=process.env.SH!=='0';
(async()=>{const b=await T.L.chromium.launch();
const progs=Array(55).fill(10).concat([0,0,0,0,0]);
const {page,ev,W,shot,kill,audit,tts,errs}=await T.open(b,{hero,vp:process.env.VP||'ipad',save:T.L.save40(hero,{chDone:CHS[0]===56?55:CHS[0]-1,ch:54,progs:CHS[0]===56?progs:Array(CHS[0]-1).fill(10).concat(Array(61-CHS[0]).fill(0)),wallet:5})});
const log=(...a)=>console.log(...a);
await page.evaluate(()=>__ev(`window.autoAnswer=function(){try{if(typeof S.__auto==='function'){S.__auto();return true}const el=document.querySelector('.play [data-v="'+String(S.ans).replace(/"/g,'\\"')+'"]');if(el){el.click();return true}const q=document.querySelectorAll('.play .qcard');if(q[+S.ans]){q[+S.ans].click();return true}}catch(e){}return false}`));let ns=0;
// 一步：找下一個要按的東西
const STEP=`(()=>{const ck=e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true}));const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&+s.opacity>0.05};
 const q=s=>[...document.querySelectorAll(s)].find(vis);const txt=e=>(e.textContent||'').replace(/\\s+/g,' ').trim().slice(0,40);
 if(document.querySelector('.fin10'))return 'END fin10';const nc=q('#nextch10');if(nc)return 'END nextch10';
 let e;
 if(e=q('.g22cont')){e.click();return 'g22cont '+txt(document.querySelector('.g22name')||document.querySelector('.g22where')||e)}
 if(e=q('.g22stage')){ck(e);return 'g22stage'}
 if(e=q('.gift')){e.click();return 'gift '+txt(e)}
 if(e=q('#rbox')){e.click();return 'rbox'}
 if(e=q('.chest:not([disabled])')){e.click();return 'chest'}
 if(e=q('#cont')){const h=txt(e.closest('.card')||e);e.click();return 'cont ['+h+']'}
 if(S.screen==='story19'){const n=document.querySelector('#next');if(n&&!n.classList.contains('on')){const a=q('.st19tap');if(a){ck(a);return 'tap '+txt(document.querySelector('.st19text')||a)}}}
 if(e=q('#next')){const t=txt(document.querySelector('.st19text')||document.querySelector('.st19say')||e);e.click();return 'next ['+S.screen+'] '+t}
 if(e=q('.overlay .btn')){const h=txt(e.closest('.card')||e.parentElement);e.click();return 'btn '+txt(e)+' ['+h+']'}
 if(e=q('.overlay .ld21nx')){e.closest('.overlay').click();return 'ld21'}
 if(e=q('.overlay')){const h=txt(e);return 'ov? '+h}
 return 'idle '+S.screen})()`;
const run=async(label,max=34)=>{const seen=[];let idle=0;for(let i=0;i<max;i++){await W(1500);const r=await ev(STEP);seen.push(r);
  if(SH&&!/^idle|^ld21|^rbox|^chest/.test(r)){const p=await shot(`fl_${label}_${String(i).padStart(2,'0')}`);}
  if(r.startsWith('END'))return seen;if(r.startsWith('idle')){idle+=/theater|story19|chend|finale/.test(r)?0.25:1;if(idle===1||idle===0.25){await shot(`idle_${label}`);seen.push('IDLETXT '+await ev(`((document.querySelector('#screen')||{}).innerText||'').replace(/\\s+/g,' ').slice(0,160)`))}if(idle>=3){await shot(`idle2_${label}`);return seen}}else idle=0}return seen};
// 1. 第 55 章破關
if(CHS[0]===56){
await ev(`hush();setCh(54);S.prog=9;startLevel(9)`);await W(1500);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(500);
await ev(`levelDone()`);let s=await run('c55',14);log('55:',s.join(' | '));
log('55 end:',await ev(`JSON.stringify({scr:S.screen,btn:!!document.querySelector('#nextch10'),txt:(document.querySelector('.fin9 p.s9')||{}).textContent})`),await audit());
await shot('c55_fin');
await ev(`(()=>{const b=document.querySelector('#nextch10');if(b)b.click()})()`);await W(3000);log('after nextch10:',await ev(`S.screen+' ch='+S.ch`));await shot('c56_after55');
}
for(const c of CHS){
 for(const lv of LVS){
  await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${c-1});S.prog=${lv};S.lock=false;startLevel(${lv})`);await W(1600);
  const intro=await ev(`(()=>{const o=document.querySelector('.stage .overlay');return o?o.innerText.replace(/\\s+/g,' ').slice(0,60):''})()`);
  if(SH&&lv===0)await shot(`lv${c}_${lv+1}_intro`);
  await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(700);
  const Q=JSON.parse(await ev(`JSON.stringify(S.qs)`));const res=[];
  for(let k=0;k<Q.length;k++){
   await ev(`(()=>{hush();document.querySelectorAll('.stage .overlay').forEach(o=>o.remove());S.lock=false;S.q=${k};renderQ()})()`);await W(/^quest30/.test(Q[k])?2500:1400);
   const a=await audit();const h=await ev(`(()=>{const p=document.querySelector('.stage .play');return p?p.innerText.replace(/\\s+/g,' ').slice(0,50)+' |h'+p.innerHTML.length:'NOPLAY'})()`);
   if(SH)await shot(`lv${c}_${lv+1}_q${k}`);
   let ok='-';if(!/^(write|R):/.test(Q[k])&&!/^quest30/.test(Q[k])){ok=await ev(`(async()=>{autoAnswer();for(let j=0;j<60&&!S.lock;j++)await wait(100);const ok=S.lock;for(let j=0;j<60&&S.q===${k};j++)await wait(100);await wait(2200);return ok?'OK':'NOLOCK'})()`)}
   if(/^quest30/.test(Q[k])){// 大冒險：每一步自動答
     ok=await ev(`(async()=>{const out=[];for(let st=0;st<8;st++){await wait(1200);const t=(document.querySelector('.stage .play')||{}).innerText||'';out.push(t.replace(/\\s+/g,' ').slice(0,24));if(S.lock&&!document.querySelector('.play .qcard,.play .tile,.play [data-v]'))break;try{autoAnswer()}catch(e){out.push('E'+e.message)}for(let j=0;j<30&&!S.lock;j++)await wait(100);await wait(1800)}return out.join(' / ')})()`)}
   res.push(Q[k]+' => '+ok+(a.length?' AUD:'+a.join(';'):'')+' :: '+h)}
  log(`== ${c}-${lv+1}`,intro);res.forEach(r=>log('   ',r));
  await ev(`(()=>{hush();document.querySelectorAll('.stage .overlay').forEach(o=>o.remove());S.lock=true;S.q=S.qs.length-1})()`);
  await ev(`levelDone()`);const seen=await run(`${c}_${lv+1}`);log('   flow:',seen.join(' | '));
  const st=await ev(`JSON.stringify({scr:S.screen,prog:S.prog,chDone:S.chDone})`);log('   after:',st,(await audit()).join(';'));
  if(lv===9&&c<60){// 章末：chend 畫面
   await shot(`chend${c}`);}
 }
}
if(CHS.includes(60)&&LVS.includes(9)){
 const fin=await ev(`!!document.querySelector('.fin10')`);log('fin10:',fin);await W(3000);await shot('fin60');log('fin aud',await audit());
 await ev(`(()=>{const b=document.querySelector('#gcert');if(b)b.click()})()`);await W(2500);await shot('cert60');log('cert:',await ev(`!!document.querySelector('.cert10')`),await audit());
 await ev(`(()=>{const b=document.querySelector('#certok');if(b)b.click()})()`);await W(3000);await shot('zy60');log('zy:',await ev(`JSON.stringify({ov:!!document.querySelector('.s10zov'),v2:!!V2[ZY60K()],c10:!!V2[CERT10K()]})`),await audit());
 // 點表上一個字會念
 log('zy tap:',await ev(`(()=>{const c=document.querySelector('.s10zov [data-z],.s10zov [data-k],.s10zov .s10zc');if(!c)return 'no cell';c.click();return c.outerHTML.slice(0,80)})()`));
 log('save:',await ev(`(async()=>{let got=0;const _s=shareFile;shareFile=async(b,n)=>{got=b&&b.size;return 'x'};const z=document.querySelector('#zysave');if(!z)return 'no btn';z.click();await wait(3000);shareFile=_s;return got})()`));
 await ev(`(()=>{const b=document.querySelector('#zyok');if(b)b.click()})()`);await W(2000);log('after zy:',await ev(`S.screen`));await shot('after_zy');
}
log('TTS',JSON.stringify(await tts()));log('ERRS',JSON.stringify(T.clean(errs).slice(0,12)));await b.close()})();
