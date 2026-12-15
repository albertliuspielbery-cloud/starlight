// 流程：第 55 章大結局接第十季、第 56 章破關禮物和小劇場、第 60 章大結局→獎狀→注音字母小達人
const L=require('../../s7/lib.js');const {chromium}=require('playwright');const fs=require('fs');
const ART='/home/claude/w/s7_b30/mods/n30e_art.js';const hero=process.env.HERO||'princess';
(async()=>{const b=await chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:60,ch:54,progs:Array(60).fill(10)})});
if(fs.existsSync(ART))await page.addScriptTag({path:ART}).catch(()=>{});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
const shot=n=>page.screenshot({path:`shots/f_${n}${hero==='prince'?'_b':''}.jpg`,type:'jpeg',quality:78});
// 1. 第 55 章大結局
await ev(`setCh(54);S.prog=10;go('chend')`);await W(2500);
console.log('55 fin:',await ev(`JSON.stringify({btn:!!document.querySelector('#nextch10'),txt:(document.querySelector('.fin9 p.s9')||{}).textContent})`));
await ev(`document.querySelector('#nextch10').click()`);await W(1500);console.log('after btn:',await ev(`S.screen+' ch='+S.ch`));
// 2. 第 56 章破關
await ev(`hush();setCh(55);S.level=9;S.prog=9;S.q=0;S.qs=['quest30:56'];go('stage')`);await W(1200);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
await ev(`levelDone()`);await W(2500);
for(let k=0;k<6;k++){const t=await ev(`(()=>{const b=document.querySelector('#next,#cont,.overlay .btn');if(b){const t=b.textContent;b.click();return t}return S.screen})()`);console.log('step',t);await W(2200);if(t==='chend')break}
await W(1500);console.log('56 end screen:',await ev(`S.screen+' owned traveler:'+S.owned.includes(ISBOY?'b_traveler30':'traveler30')`));await shot('chend56');
// 3. 第 60 章破關
await ev(`hush();clearEnd();setCh(59);S.level=9;S.prog=9;S.q=0;S.qs=['quest30:60'];go('stage')`);await W(1200);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
await ev(`levelDone()`);await W(2500);
for(let k=0;k<6;k++){const t=await ev(`(()=>{if(document.querySelector('.fin10'))return 'fin10';const b=document.querySelector('#next,#cont,.overlay .btn');if(b){const t=b.textContent;b.click();return t}return S.screen})()`);console.log('step',t);if(t==='fin10')break;await W(2200)}
await W(3000);await shot('fin60');
await ev(`document.querySelector('#gcert').click()`);await W(2000);await shot('cert60');console.log('cert:',await ev(`!!document.querySelector('.cert10')`));
await ev(`document.querySelector('#certok').click()`);await W(2500);await shot('zy60');console.log('zy:',await ev(`JSON.stringify({ov:!!document.querySelector('.s10zov'),v2:!!V2[ZY60K()],c10:!!V2[CERT10K()]})`));
// 存成圖片（不真的分享：攔 shareFile）
console.log('save:',await ev(`(async()=>{let got=0;const _s=shareFile;shareFile=async(b,n)=>{got=b.size;return 'x'};document.querySelector('#zysave').click();await wait(2500);shareFile=_s;return got})()`));
await ev(`document.querySelector('#zyok').click()`);await W(800);
// 獎狀選單
await ev(`go('world')`);await W(1500);await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove());certPick()`);await W(1200);await shot('certpick');
console.log('ERRS',errs.filter(e=>!/promo.json/.test(e)).slice(0,8));await b.close()})();
