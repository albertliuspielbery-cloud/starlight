// 第十二季新題型（和借用的第十一季題型）：一題一題出、截圖（選擇性）、自動作答，看有沒有錯誤（A32 2026-12-22）
// CODES=ear32:zh@66,body32:face@66 …（@ 後面是第幾章）
const L=require('../../s7/lib.js');
const CODES=(process.env.CODES||'').split(',').filter(Boolean);
const SHOT=process.env.SHOT==='all'?null:new Set((process.env.SHOT||'').split(',').filter(Boolean));
const VPS={phone:{width:390,height:844},phoneL:{width:844,height:390},padP:{width:820,height:1180}};const VP=VPS[process.env.VP]||{width:1180,height:820};const SFX=process.env.VP?'_'+process.env.VP.replace('phone','ph'):'';
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.env.HERO||'princess';
const {page}=await L.open(b,{vp:VP,ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:69,ch:65,progs:Array(69).fill(10).concat([0]),diff:process.env.DIFF||'mid',sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
console.log('init',await ev(`JSON.stringify({s12:window.__s12&&!window.__s12.off,n:CHAPTERS.length,err:window.__s12err||window.__s12terr||''})`));
for(const cc of CODES){const [code,chs]=cc.split('@');const ch=+(chs||66);
 await ev(`hush();clearEnd&&clearEnd();document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${ch-1});S.level=1;S.prog=1;S.q=0;S.qs=[${JSON.stringify(code)},'quiz:五種感覺'];go('stage')`);await W(1200);
 await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1800);
 const info=await ev(`JSON.stringify({q:S.q,cur:S.qs[S.q],cls:(document.querySelector('.play')||{}).firstElementChild?document.querySelector('.play').firstElementChild.className:'',auto:typeof S.__auto,p:(document.querySelector('.prompt')||{}).textContent,small:[...document.querySelectorAll('.play button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>0&&(r.width<44||r.height<44)}).length,over:(()=>{const p=document.querySelector('.play');if(!p)return 0;const R=p.getBoundingClientRect();return [...p.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+1||r.bottom>innerHeight+1||r.left<-1)}).length})()})`);
 const nm=code.replace(/[:|+]/g,'_')+'_'+ch+SFX;
 if(!SHOT||SHOT.has(code))await page.screenshot({path:`shots/t_${nm}.jpg`,type:'jpeg',quality:72});
 if(process.env.HINT){await ev(`S.hint&&S.hint(2)`);await W(600);if(!SHOT||SHOT.has(code))await page.screenshot({path:`shots/t_${nm}_hint.jpg`,type:'jpeg',quality:72})}
 if(process.env.MID){await ev(`S.__auto&&S.__auto()`);await W(+process.env.MID);if(!SHOT||SHOT.has(code))await page.screenshot({path:`shots/t_${nm}_mid.jpg`,type:'jpeg',quality:72})}
 else await ev(`S.__auto&&S.__auto()`);
 let ok=false;for(let k=0;k<90;k++){await W(400);const s=await ev(`S.q+'|'+S.screen`);if(!s.startsWith('0|stage')){ok=true;break}}
 console.log(cc,info.slice(0,260),ok?'→ 過關':'→ 沒有過');}
await require('./vchk.js')(page,'types.js');console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
