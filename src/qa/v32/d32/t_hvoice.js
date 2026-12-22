// 第二階段語音檢查（VOICE=1）：窗外換風景、挪位置；沒有裝置語音（flock /tmp/pw.lock）
process.env.VOICE='1';
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:65,progs:Array(65).fill(10)}),v2:{liv31:{own:{sofa31:1}}},errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);const clean=()=>page.evaluate(()=>document.querySelectorAll('#screen .overlay').forEach(o=>o.remove()));
 await ev("S.from='park';go('room')");await page.waitForTimeout(3000);
 for(let k=0;k<5;k++){await clean();await page.evaluate(()=>{const h=document.querySelector('.rscene2 .rmhit[data-k="win"]');h&&h.click()});if(await page.waitForSelector('.win9card',{timeout:1500}).then(()=>1,()=>0))break}
 await page.waitForTimeout(1500);await page.evaluate(()=>{const t=document.querySelectorAll('.hm32sea')[1].querySelector('.win9t:not(.lock)');t.click()});await page.waitForTimeout(4000);
 await clean();await page.click('.hm32btn');await page.waitForTimeout(1500);
 const h=await page.evaluate(()=>{const d=document.querySelector('.hm32h');const r=d.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});
 await page.mouse.move(h[0],h[1]);await page.mouse.down();await page.mouse.move(h[0]-200,h[1]-200,{steps:10});await page.mouse.up();await page.waitForTimeout(2000);
 await page.click('.hm32reset');await page.waitForTimeout(2000);await page.click('.hm32ok');await page.waitForTimeout(2000);
 await ev("S.from='home29';go('living31')");await page.waitForTimeout(2500);await clean();await page.click('.hm32btn');await page.waitForTimeout(1500);await page.click('.hm32ok');await page.waitForTimeout(1500);
 const V=await L.voiceDump(page);const bad=[...new Set(V.said.filter(x=>!x.ok).map(x=>x.t))];
 console.log('TTS',V.tts.length,JSON.stringify(V.tts.slice(0,3)));console.log('said',V.said.length,'未錄音',bad.join(' / '));
 await ctx.close();console.log('errs',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)));await b.close()})();
