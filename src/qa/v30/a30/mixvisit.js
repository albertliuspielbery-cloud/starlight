// 合在一起：小客人第 56、60 章、房間（時鐘、世界地圖牆）、第 56 章第 3 關後的故事事件和遊樂園禮物
const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const CH of [56,60]){const errs=[];const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:CH,ch:CH-1,progs:Array(CH).fill(10).concat(Array(60-CH).fill(0))}),v2:{g25:{got:{},fresh:{},visit:{ch:CH-1,round:1}}}});
 const ev=s=>page.evaluate(s=>__ev(s),s);
 console.log(CH,'info',await ev(`JSON.stringify({n:CHAPTERS.length,art:!!window.ART30,s10:window.__s10on,clk:!!window.CLOCK30,h30:!!window.H30,st30:!!window.ST30})`));
 await ev(`go('visit25')`);await page.waitForTimeout(3500);await page.screenshot({path:`shots/mix_visit${CH}_1.jpg`,type:'jpeg',quality:72});
 for(let i=0;i<3;i++){const ok=await page.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(x=>/明信片|打開|看看|下一步|好|繼續/.test(x.textContent)&&x.offsetParent);if(b){b.click();return b.textContent}return ''});console.log(' click',ok);await page.waitForTimeout(2500)}
 await page.screenshot({path:`shots/mix_visit${CH}_2.jpg`,type:'jpeg',quality:72});
 if(CH===60){await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove());S.room=S.room||{};go('room')`);await page.waitForTimeout(2000);
  await ev(`(()=>{try{const v='world30both';S.room.world30=v;save();go('room')}catch(e){console.log(e)}})()`);await page.waitForTimeout(2200);
  await ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);await page.screenshot({path:'shots/mix_room60.jpg',type:'jpeg',quality:72});
  console.log(' room world30:',await ev(`JSON.stringify({v:roomGet('world30'),tab:!!document.querySelector('.tab[data-s="world30"]'),wm:!!document.querySelector('.s10rm,[class*=worldmap]')})`))}
 console.log(' errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await ctx.close()}
await b.close()})();
