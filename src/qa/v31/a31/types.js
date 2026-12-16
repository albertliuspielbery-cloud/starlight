// 第十一季新題型：一題一題出、截圖（選擇性）、自動作答，看有沒有錯誤（A31 2026-12-15）
const L=require('../../s7/lib.js');
const CODES=(process.env.CODES||'').split(',').filter(Boolean);
const SHOT=new Set((process.env.SHOT||'').split(',').filter(Boolean));
const VPS={phone:{width:390,height:844},phoneL:{width:844,height:390},padP:{width:820,height:1180}};const VP=VPS[process.env.VP]||{width:1180,height:820};const SFX=process.env.VP?'_'+process.env.VP.replace('phone','ph'):'';
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.env.HERO||'princess';
const {page}=await L.open(b,{vp:VP,ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:65,ch:60,progs:Array(65).fill(10),diff:process.env.DIFF||'mid',sound:true})});
if(process.env.B31==='1')for(const f of ['n31e_art.js','n31g_pets.js']){const p='/home/claude/w/s7_b31/mods/'+f;if(require('fs').existsSync(p))await page.addScriptTag({path:p}).catch(e=>console.log('addB',f,e.message))}
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
console.log('init',await ev(`JSON.stringify({on:window.__s11on,n:CHAPTERS.length,err:window.__s11err||window.__s11terr||'',t:typeof BUILD.train31,miss:window.__s11art&&__s11art().missing})`));
for(const code of CODES){const ch=+((code.match(/:(6[1-5])$/)||[])[1]||process.env.CH||61);
 await ev(`hush();clearEnd&&clearEnd();setCh(${ch-1});S.level=1;S.prog=1;S.q=0;S.qs=[${JSON.stringify(code)},'quiz:樂器教室'];go('stage')`);await W(1200);
 await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1500);
 const info=await ev(`JSON.stringify({q:S.q,cur:S.qs[S.q],cls:(document.querySelector('.play')||{}).firstElementChild?document.querySelector('.play').firstElementChild.className:'',auto:typeof S.__auto,p:(document.querySelector('.prompt')||{}).textContent})`);
 if(SHOT.has(code)){await page.screenshot({path:`shots/${process.env.B31==='1'?'B_':''}${code.replace(/[:|+]/g,'_')}${SFX}.jpg`,type:'jpeg',quality:72})}
 if(process.env.SHOT2){await ev(`S.__auto&&S.__auto()`);await W(700);if(SHOT.has(code))await page.screenshot({path:`shots/${code.replace(/[:|+]/g,'_')}${SFX}_after.jpg`,type:'jpeg',quality:72});}
 await ev(`S.__auto&&S.__auto()`);let ok=false;for(let k=0;k<40;k++){await W(400);const s=await ev(`S.q+'|'+S.screen`);if(!s.startsWith('0|stage')){ok=true;break}}
 console.log(code,info.slice(0,220),ok?'→ 過關':'→ 沒有過');}
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
