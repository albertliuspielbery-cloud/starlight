// 故事事件（mix 建置）：node t_story.js <章> <第幾關後 3|6|9> [hero]
const L=require('../../s7/lib.js');const OUT='/home/claude/w/s7_b30/qa/v30/b30/shots/';const CH=+(process.argv[2]||56),AT=+(process.argv[3]||3),hero=process.argv[4]||'princess';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],save:L.save40(hero,{chDone:CH-1,ch:CH-1,progs:Array(CH-1).fill(10).concat([AT,0,0,0,0,0])}),errs,voice:true});
 await page.evaluate(([c,at])=>__ev(`S.ch=${c-1};S.prog=${at};S.walkFrom=${at-1};show('map')`),[CH,AT]);await page.waitForTimeout(3000);
 const t=await page.evaluate(()=>{const e=document.querySelector('.st19stage');return {scr:__ev('S.screen'),txt:(document.querySelector('.st19txt, .st19stage .txt, .st19 p')||{}).textContent||document.body.innerText.slice(0,200)}});console.log(JSON.stringify(t));
 for(let i=0;i<8;i++){const tx=await page.evaluate(()=>{const t=document.querySelector('.st19text');return t?t.textContent:''});console.log('page',i,tx.slice(0,40));
  if(/嘟嘟|咕咕|木木|望望|扁扁|鐘塔|瀑布|大河|海邊|市集|雙手合十|小船|吉普車|動物|飛船|齒輪|雨林/.test(tx)&&!/王子也來了/.test(tx)){await page.waitForTimeout(800);await page.screenshot({path:OUT+`story${CH}_${AT}_${hero}.jpg`,type:'jpeg',quality:75});break}
  await page.evaluate(()=>{document.querySelectorAll('.st19stage .glow, .st19stage [class*=glow]').forEach(x=>x.click&&x.click());const n=document.getElementById('next');if(n)n.click()});await page.waitForTimeout(1600)}
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
