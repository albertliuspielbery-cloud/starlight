// 遊樂園禮物：第 56 章第 3 關、第 60 章第 9 關第一次過關，送護照貼紙；護照書看得到
const L=require('../../s7/lib.js');const {chromium}=require('playwright');const fs=require('fs');
const ART='/home/claude/w/s7_b30/mods/n30e_art.js';
(async()=>{const b=await chromium.launch();const errs=[];const progs=Array(55).fill(10).concat([2,0,0,0,0]);
const {page}=await L.open(b,{vp:process.env.VP==='phone'?{width:390,height:844}:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:55,progs})});
if(fs.existsSync(ART))await page.addScriptTag({path:ART}).catch(()=>{});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log('forLevel 56-3:',await ev(`JSON.stringify(G22.forLevel(56,3))`),'open:',await ev(`G22.gameOpen('pass30')`),'resolve:',await ev(`JSON.stringify((G22.resolve(56,3)||{}).id)`));
await ev(`setCh(55);S.prog=2;S.level=2;S.q=0;S.qs=['quiz:亞洲鄰居'];go('stage')`);await page.waitForTimeout(1000);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await page.waitForTimeout(400);
console.log('pick:',await ev(`(()=>{S.screen='stage';return pickReward()})()`));await ev(`(()=>{const ov=overlay(screen,'<div class="card" id="gc"></div>');REWARD.g22(document.querySelector('#gc'),()=>{})})()`);
for(let k=0;k<8;k++){await page.waitForTimeout(1500);const t=await ev(`(()=>{const c=document.querySelector('.g22where');return c?'G22:'+c.textContent:''})()`);if(t){console.log(t);break}
 await ev(`(()=>{const b=document.querySelector('.overlay .btn,#next,#cont');if(b&&!document.querySelector('.g22where'))b.click()})()`)}
await ev(`(()=>{const b=document.querySelector('.g22stage');if(b)b.click()})()`);await page.waitForTimeout(2500);console.log('opened:',await ev(`(()=>{const n=document.querySelector('.g22name');return n?n.textContent:''})()`));await page.screenshot({path:'shots/g_gift56'+(process.env.VP==='phone'?'_ph':'')+'.jpg',type:'jpeg',quality:75});
console.log('has bay:',await ev(`G22.has('ps30_bay')`));
await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('pass30')`);await page.waitForTimeout(1500);
console.log('peek menu:',await ev(`(document.querySelector('.ps30mcard h3')||{}).textContent`));
await ev(`document.querySelector('#ps30book').click()`);await page.waitForTimeout(1200);await page.screenshot({path:'shots/g_book'+(process.env.VP==='phone'?'_ph':'')+'.jpg',type:'jpeg',quality:75});
console.log('ERRS',errs.filter(e=>!/promo.json/.test(e)).slice(0,5));await b.close()})();
