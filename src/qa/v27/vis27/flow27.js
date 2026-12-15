// 2.7 VIS27 小客人完整流程（照 2.6 flow26.js）（第 CH 章）：舊 2.5 存檔形狀（V2.g25.visit 停在 CH-1，可選已進第二輪）→ 明信片 → 陪玩 → 回信 → 送禮 → 去看看
// 環境變數：CH=21|40、HERO=prince、VP=phone、OLD2=1（2.5 已進第二輪）、VOICE=1（數裝置語音）、SHOT=0
const L=require('../../s7/lib.js');
const CH=+(process.env.CH||41),SHOT=process.env.SHOT!=='0',hero=process.env.HERO||'princess';
(async()=>{const b=await L.chromium.launch();const errs=[];
const vp=process.env.VP==='phone'?{width:390,height:844}:{width:1180,height:820};
const g25=process.env.OLD2?{got:{col25_1:'2026-12-1'},fresh:{},visit:{ch:CH-1,round:2,r2:3,day:'2026-1-1'},box:[]}:{got:{},fresh:{},visit:{ch:CH-1,round:1,day:'2026-1-1'},box:[]};
const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:55,ch:54}),v2:{gateTour:1,parkSeen:{},g25},vp});
const ev=s=>page.evaluate(x=>__ev(x),s);
const tag=`c${CH}${vp.width<500?'_ph':''}${hero==='prince'?'_pr':''}`;
const shot=async n=>{if(SHOT)await page.screenshot({path:`f_${tag}_${n}.jpg`,type:'jpeg',quality:75})};
await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
console.log('today',await ev(`JSON.stringify(__v25.guestToday())`),'D',await ev(`(()=>{const d=__v25.D(${CH});return JSON.stringify({who:d.who,name:d.name,gift:d.gift,play:d.play,card:d.card})})()`));
await ev(`go('park')`);await page.waitForTimeout(2500);
console.log('park peek',await page.evaluate(()=>!!document.querySelector('.gzt .v25dg, .gzt .v25peek')));
await ev(`go('visit25')`);await page.waitForTimeout(2600);await shot('1card');
await page.click('#v25play');await page.waitForTimeout(3000);
console.log('stage',await ev(`JSON.stringify({scr:S.screen,ch:S.ch,qs:(LEVELS[S.level]||{}).qs})`));
await page.evaluate(()=>{const o=document.querySelector('.stage .overlay .btn,.stage .overlay button');if(o)o.click()});await page.waitForTimeout(1500);
await ev(`levelDone()`);await page.waitForTimeout(2500);
const box=await page.locator('svg.v25draw').boundingBox();
await page.mouse.move(box.x+60,box.y+80);await page.mouse.down();for(let i=0;i<10;i++)await page.mouse.move(box.x+60+i*12,box.y+80+Math.sin(i)*20);await page.mouse.up();
await page.click('.v25tools button[data-t="heart"]');await page.mouse.click(box.x+box.width*.7,box.y+box.height*.6);
await page.click('#v25send');await page.waitForTimeout(2600);
await page.click('#v25gift');await page.waitForTimeout(1800);await shot('2gift');
console.log('gift card',await page.evaluate(()=>{const c=document.querySelector('.g25card');return c?c.querySelector('.g25name').textContent+' / '+c.querySelector('.g25put').textContent:'none'}));
await page.click('.g25see');await page.waitForTimeout(2600);await shot('3see');
console.log('see',await ev(`JSON.stringify({scr:S.screen,g:{visit:V2.g25.visit,got:Object.keys(V2.g25.got)},shelf:window.H25&&H25.shelf.list()})`));
if(process.env.EXTRA==='1'){await ev(`(()=>{['col27_43','col27_50'].forEach(id=>G25.give(id,{quiet:true}));document.querySelectorAll('.overlay').forEach(o=>o.remove());V2.c47cat='home25';go('coloring')})()`);await page.waitForTimeout(1500);const ci=await ev(`COL25.PICS.findIndex(p=>p.id==='col27_43')`);const idx=122+ci-await ev(`COL25.PICS.findIndex(p=>p.id==='col26_32')`);console.log('pic idx',ci,idx);await page.locator('.ccard[data-i="'+idx+'"]').scrollIntoViewIfNeeded();await page.click('.ccard[data-i="'+idx+'"]');await page.waitForTimeout(2500);await shot('4color');
 console.log('color page',await ev(`JSON.stringify({scr:S.screen,fix:!!(window.__C43FIX&&__C43FIX[${idx}]),n0:window.__C43FIX&&__C43FIX[${idx}]&&__C43FIX[${idx}].n0})`))}
if(process.env.VOICE==='1'){const v=await L.voiceDump(page);const dv=v.tts.filter(x=>!/speakOne/.test(x.w));console.log('裝置語音次數',dv.length,JSON.stringify(dv.slice(0,5)),'（沒錄音只出字幕的 speakOne',v.tts.length-dv.length,'次）');const no=v.said.filter(x=>!x.ok).map(x=>x.t);console.log('沒錄音（只出字幕）',no.length,JSON.stringify([...new Set(no)].slice(0,30)))}
console.log('errs',errs.filter(e=>!/promo.json/.test(e)));
await b.close()})();
