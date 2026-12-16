// R2 審查共用：像玩家一樣一步一步玩（2026-12-15）
const L=require('../../s7/lib.js');const fs=require('fs');
const D=__dirname+'/shots/r2/';fs.mkdirSync(D,{recursive:true});
const VPS={ipad:{width:1180,height:820},ph:{width:390,height:844}};
const clean=errs=>errs.filter(e=>!/promo\.json|ERR_TUNNEL|favicon/.test(e));
// 假日期：sessionStorage __doff（毫秒）＝跟真的時間差多少；重新整理還在
const DATEHOOK=`(()=>{if(window.__dhook)return;window.__dhook=1;const RD=Date;let off=+(sessionStorage.getItem('__doff')||0);
 class FD extends RD{constructor(...a){if(a.length===0)super(RD.now()+off);else super(...a)}static now(){return RD.now()+off}}
 FD.parse=RD.parse;FD.UTC=RD.UTC;window.Date=FD;window.__setOff=ms=>{off=ms;sessionStorage.setItem('__doff',String(ms))}})()`;
const QSIM=fs.readFileSync(__dirname+'/../../v30/main/quota_sim.js','utf8');
const MOCK=fs.readFileSync(__dirname+'/../../iapmock.js','utf8');
async function open(b,{hero='princess',save,v2={},owned=['full'],vp='ipad',pre=[],raw=null,quota=false,ctx=null}={}){
 const errs=[];const V=VPS[vp]||vp;
 const c=ctx||await b.newContext({viewport:V,deviceScaleFactor:1,hasTouch:V.width<700,isMobile:false,timezoneId:'Asia/Taipei'});
 const page=await c.newPage();
 page.on('pageerror',e=>errs.push('pageerror: '+e.message));
 page.on('console',m=>{if(m.type()==='error'){let u='';try{u=m.location().url||''}catch(e){}errs.push('console: '+m.text()+(/Failed to load resource/.test(m.text())?' @ '+u:''))}});
 await page.addInitScript(DATEHOOK);
 page.on('console',m=>{if(m.type()==='error')return;const t=m.text();if(/Error|miss\b|找不到|沒有接上|先不接|undefined is not|is not a function|Cannot read|存檔存不進去/i.test(t)&&!/promo/.test(t))errs.push('log: '+t.slice(0,300))});
 const sv=save||L.save40(hero);
 await page.addInitScript(([hero,sv,v2,owned,raw])=>{try{const S=Storage.prototype.setItem;if(!sessionStorage.getItem('__init')){sessionStorage.setItem('__init','1');
   S.call(localStorage,'pp4prof',JSON.stringify({cur:'c1',next:2,kids:[{id:'c1',hero,chosen:1}]}));
   S.call(localStorage,hero==='prince'?'pp4:prince':'pp4',JSON.stringify(sv));
   S.call(localStorage,'pp4v2',JSON.stringify(Object.assign({listenFirst:false,s3pw:1,seenWorld:1,tutDone:1,parkTour:1,onb:1},v2)));
   S.call(localStorage,'__iapmock_owned',JSON.stringify(owned));
   if(owned.length&&!(raw&&'pp4iap' in raw))S.call(localStorage,'pp4iap',JSON.stringify(owned));
   if(raw)Object.keys(raw).forEach(k=>S.call(localStorage,k,raw[k]))}}catch(e){console.log('init fail',e)}},[hero,sv,v2,owned,raw]);
 if(quota)await page.addInitScript(QSIM);
 for(const p of pre)await page.addInitScript(p);
 await page.addInitScript(MOCK);
 await page.goto(L.URL.app);
 await page.waitForFunction(()=>typeof window.__ev==='function'&&(window.__game||document.querySelector('.title')||document.querySelector('#screen')),null,{timeout:90000}).catch(()=>{});
 await page.waitForTimeout(2500);
 page.on('pageerror',e=>errs.push('STACK '+String(e.stack||'').split('\n').slice(0,3).join(' < ').slice(0,300)));
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
 await page.evaluate(()=>__ev(`window.autoAnswer=function(){try{if(typeof S.__auto==='function'){S.__auto();return true}const el=document.querySelector('.play [data-v="'+String(S.ans).replace(/"/g,'\\"')+'"]');if(el){el.click();return true}const q=document.querySelectorAll('.play .qcard');if(q[+S.ans]){q[+S.ans].click();return true}}catch(e){}return false}`));
 const tag=(hero==='prince'?'_b':'')+(vp!=='ipad'?'_'+vp:'');
 const shot=async n=>{const p=D+n+tag+'.jpg';await page.screenshot({path:p,type:'jpeg',quality:62});return p};
 const txt=(n=160)=>ev(`((document.querySelector('.overlay .card')||document.querySelector('#screen')||{}).innerText||'').replace(/\\s+/g,' ').slice(0,${n})`);
 return {page,ev,W,shot,txt,errs,hero,ctx:c}}
// 一步：看畫面決定要按什麼（不答題）
const STEP=`(()=>{const ck=e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true}));const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&+s.opacity>0.05};
 const q=s=>[...document.querySelectorAll(s)].find(vis);const txt=e=>(e&&e.textContent||'').replace(/\\s+/g,' ').trim().slice(0,46);
 let e;
 {const fg=[...document.querySelectorAll('.fgem')].filter(g=>!g.dataset.hit);if(document.querySelector('#rf')){fg.forEach(g=>g.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));return 'rain '+fg.length}}
 if(e=q('.g22cont')){e.click();return 'g22cont '+txt(document.querySelector('.g22name')||e)}
 if(e=q('.g22stage')){ck(e);return 'g22stage'}
 if(e=q('.overlay .gift')){e.click();return 'gift '+txt(e)}
 if(e=q('#rbox')){e.click();return 'rbox'}
 if(e=q('.chest:not([disabled])')){e.click();return 'chest'}
 if(e=q('#cont')){const h=txt(e.closest('.card')||e);e.click();return 'cont ['+h+']'}
 if(S.screen==='story19'){const n=document.querySelector('#next');if(n&&!n.classList.contains('on')){const a=q('.st19tap');if(a){ck(a);return 'tap '+txt(document.querySelector('.st19text')||a)}}}
 if(e=q('#next')){const t=txt(document.querySelector('.st19text')||document.querySelector('.stext')||e.closest('.card')||e);e.click();return 'next ['+S.screen+'] '+t}
 if(e=q('#nx')){e.click();return 'guide-nx'}
 if(e=q('.overlay .btn')){const h=txt(e.closest('.card')||e.parentElement);e.click();return 'btn '+txt(e)+' ['+h+']'}
 if(e=q('.overlay .ld21nx')){e.closest('.overlay').click();return 'ld21'}
 if(e=q('#ck')){e.click();return 'cookie'}
 if(e=q('.overlay .bln:not(.popd):not([disabled])')){e.click();return 'balloon'}
 {const ob=[...document.querySelectorAll('.overlay button')].filter(vis).filter(b=>!b.disabled&&!b.dataset.p&&!/xclose|skip|sp|spk|popd|bln/.test(b.className));if(ob.length&&document.querySelector('.overlay').dataset.r2w>3){ob[0].click();return 'obtn '+txt(ob[0])}}
 if(e=q('.overlay')){e.dataset.r2w=(+e.dataset.r2w||0)+1;return 'ov? '+txt(e)}
 return 'idle '+S.screen})()`;
// 答一題：先故意答錯一次（有 data-v 的選項時），再自動答對
const ANSWER=`(async(wrongFirst)=>{const out={code:S.qs[S.q],q:S.q};const w0=S.wallet;const q0=S.q,l0=S.level;
 const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
 if(wrongFirst){const m0=S.lvMiss;let opts=[...document.querySelectorAll('.play [data-v]')].filter(vis).filter(e=>String(e.dataset.v)!==String(S.ans));
  let how='v';if(!(opts.length&&S.ans!=null&&S.ans!=='')){how='rnd';opts=[...document.querySelectorAll('.play button')].filter(vis).filter(e=>!/sp|spk|play|again|listen|hear|snd|replay|ear/i.test(e.className+' '+(e.id||'')+' '+(e.getAttribute('aria-label')||'')));opts=opts.sort(()=>Math.random()-.5)}
  if(opts.length){opts[0].click();await wait(900);out.wrong={how,miss:S.lvMiss-m0,lock:S.lock,q:S.q,wal:S.wallet-w0,moved:S.q!==q0}}else out.wrong='na'}
 if(S.q!==q0||S.level!==l0||S.screen!=='stage'){out.auto='skip';out.locked=true;return out}
 for(let j=0;j<20&&S.lock;j++)await wait(150);
 let ok=autoAnswer();out.auto=ok;
 if(!ok&&/^(zhuyin|letter|write|wr|R:|trace|memory)/.test(String(S.qs[S.q]))){await wait(600);if(S.q===q0&&!S.lock){out.auto='SKIP(寫字題自動跳過)';S.lock=false;S.q++;if(S.q>=S.qs.length)levelDone();else renderQ();return out}}
 for(let j=0;j<60&&!S.lock&&S.q===q0;j++)await wait(100);out.locked=S.lock||S.q!==q0;
 // 過場：像小朋友一樣點一下跳過
 for(let j=0;j<40;j++){if(S.q!==q0||S.screen!=='stage'||document.querySelector('.stage .overlay'))break;await wait(250);if(j%2===1)document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))}
 out.w=S.wallet-w0;return out})`;
const AUTODEF=`window.autoAnswer=function(){try{if(typeof S.__auto==='function'){S.__auto();return true}const el=document.querySelector('.play [data-v="'+String(S.ans).replace(/"/g,'\\"')+'"]');if(el){el.click();return true}const q=document.querySelectorAll('.play .qcard');if(q[+S.ans]){q[+S.ans].click();return true}}catch(e){}return false}`;
async function answer(g,wrongFirst){await g.page.evaluate(d=>{if(typeof window.autoAnswer!=='function')__ev(d)},AUTODEF);return g.page.evaluate(([A,w])=>__ev(A)(w),[ANSWER,wrongFirst])}
// 玩一章：從現在的畫面一路玩到 chend／下一章。回傳紀錄
async function playChapter(g,c,{wrong=true,maxSteps=420,shots=[],stopAt,deadline=0}={}){const {ev,W,shot}=g;const log=[];const lv=[];let idle=0;let lastQ='';let stuck=0;const t0=Date.now();
 for(let i=0;i<maxSteps;i++){if(deadline&&Date.now()>deadline){log.push('DEADLINE');return {log,lv,st:null,ms:Date.now()-t0,dead:1}}
  const st=JSON.parse(await ev(`JSON.stringify({scr:S.screen,ch:S.ch,prog:S.prog,lvl:S.level,q:S.q,lock:!!S.lock,ov:!!document.querySelector('.stage .overlay'),play:!!document.querySelector('.stage .play'),nq:(S.qs||[]).length,code:String((S.qs||[])[S.q]||''),fin:!!document.querySelector('#nextch12,.fin11,.cert11'),wal:S.wallet})`));
  if(stopAt&&stopAt(st))return {log,lv,st,ms:Date.now()-t0};
  if(st.ch!==c-1&&st.scr!=='chend'){log.push('LEFT ch '+st.ch);return {log,lv,st,ms:Date.now()-t0}}
  if(st.scr==='theater93'){g.__th=(g.__th||0)+1;if(g.__th===1){await W(1500);await shot(`theater_c${c}`);log.push('THEATER '+await g.txt(160))}
   if(g.__th>8){await ev(`(()=>{const b=document.querySelector('#th93skip');if(b)b.click();else document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))})()`);log.push('th-skip')}else{await ev(`document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))`)}
   await W(1500);continue}
  if(st.scr==='chend'&&c<65){await W(1500);await shot(`chend_c${c}`);log.push('CHEND '+await g.txt(200));return {log,lv,st,ms:Date.now()-t0}}
  if(st.scr==='chend'&&c===65){const f=JSON.parse(await ev(`JSON.stringify({cert:!!document.querySelector('.cert11'),gcert:!!document.querySelector('#gcert'),btns:[...document.querySelectorAll('#screen button,.overlay button')].filter(b=>b.offsetParent).map(x=>(x.id||'')+':'+x.textContent.trim().slice(0,8)).join('|')})`));
   if(f.cert){await W(1500);await shot('cert11');log.push('CERT '+await g.txt(300));return {log,lv,st,ms:Date.now()-t0,cert:1}}
   if(f.gcert&&!g.__fin65){g.__fin65=1;await shot('fin65');log.push('FIN65 '+await g.txt(300)+' btns='+f.btns);await ev(`hush();document.querySelector('#gcert').click()`);await W(2000);continue}}
  if(st.scr==='map'){if(st.prog>=10){log.push('map prog10');return {log,lv,st,ms:Date.now()-t0}}
   await ev(`(()=>{const n=document.querySelector('.node[data-i="${st.prog}"]');if(n)n.dispatchEvent(new MouseEvent('click',{bubbles:true}))})()`);log.push('map→lv'+(st.prog+1));await W(1800);continue}
  if(st.scr==='stage'&&st.play&&!st.ov&&!st.lock){const key=st.lvl+'-'+st.q;if(key===lastQ){stuck++;if(stuck>(String(st.code||'').startsWith('quest')?12:6)){log.push('STUCK '+key);await shot(`stuck_c${c}_${key}`);return {log,lv,st,ms:Date.now()-t0,stuck:key}}}else{stuck=0;lastQ=key}
   const r=await answer(g,wrong&&stuck===0);(lv[st.lvl]=lv[st.lvl]||[]).push(r);if(process.env.LIVE)console.log('  ans',i,Math.round((Date.now()-t0)/1000)+'s','L'+(st.lvl+1),'q'+st.q,JSON.stringify(r).slice(0,140));await W(400);continue}
  if(st.scr==='stage'&&st.lock&&!st.ov){await ev(`(()=>{document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));const h=document.querySelector('.nexthint');if(h)h.click()})()`);await W(600);continue}
  const r=await ev(STEP);log.push(r);if(process.env.LIVE)console.log('  step',i,Math.round((Date.now()-t0)/1000)+'s',st.scr,'p'+st.prog,r.slice(0,90));
  if(shots.some(s=>r.includes(s)))await shot(`c${c}_${i}`);
  if(r.startsWith('idle')){idle++;if(st.scr==='chend'){return {log,lv,st,ms:Date.now()-t0}}if(idle>6){await shot(`idle_c${c}_${i}`);log.push('IDLE '+await g.txt());return {log,lv,st,ms:Date.now()-t0,idle:1}}}else idle=0;
  await W(r.startsWith('rain')?250:/^ov\?|^rbox|^chest/.test(r)?500:700)}
 return {log,lv,st:null,ms:Date.now()-t0}}
module.exports={L,open,playChapter,answer,STEP,clean,D,VPS};
