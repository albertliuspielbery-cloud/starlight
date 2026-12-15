// 題目中間步驟截圖：same30、pin30 選圖、pass30 填完、quest30 蓋章步、第 60 章大結局
const L=require('../../s7/lib.js');const {chromium}=require('playwright');const fs=require('fs');
const ART='/home/claude/w/s7_b30/mods/n30e_art.js';
(async()=>{const b=await chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:60,ch:55,progs:Array(60).fill(10)})});
if(fs.existsSync(ART))await page.addScriptTag({path:ART}).catch(()=>{});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
const shot=n=>page.screenshot({path:`shots/m_${n}.jpg`,type:'jpeg',quality:78});
await ev(`setCh(55);startLevel(1)`);await W(900);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(400);
const Q=async(c,ch)=>{await ev(`hush();S.lock=false;setCh(${ch||55});S.qs=[${JSON.stringify(c)},'quiz:亞洲鄰居'];S.q=0;renderQ()`);await W(1200)};
await Q('same30:auto');await shot('same30');
await Q('pin30:ㄒㄧㄤˋ');await ev(`(()=>{const cs=[...document.querySelectorAll('.s10zc2')];cs.reverse().forEach(c=>c.click())})()`);await W(600);await ev(`[...document.querySelectorAll('.s10tk')].forEach(t=>t.click())`);await W(2200);await shot('pin30pics');
await Q('pass30:de',57);for(let k=0;k<3;k++){await ev(`S.__step&&S.__step()`);await W(1700)}await shot('pass30mid');
await Q('quest30:59',58);for(let k=0;k<4;k++){await ev(`S.__step&&S.__step()`);await W(2600)}await shot('quest59stamp');
await Q('same30:heavy');await shot('heavy');
console.log('ERRS',errs.filter(e=>!/promo.json/.test(e)).slice(0,8));await b.close()})();
