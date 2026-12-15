// 禮物去看看（自己的建置）：塗色頁、手作小護照、浴缸小象、紀念品架
const L=require('../../s7/lib.js');const OUT='/home/claude/w/s7_b30/qa/v30/b30/shots/';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)}),errs,voice:true});
 await page.evaluate(()=>{['bt30_elephant','cr30_passport','col30_59','rm30_friends','clk30_cuckoo'].forEach(id=>G25.give(id,{quiet:true}))});
 for(const [id,kind] of [['col30_59','color'],['cr30_passport','craft'],['bt30_elephant','bath']]){
  const ok=await page.evaluate(([id,kind])=>{try{return G25SEE[kind](id)}catch(e){return String(e)}},[id,kind]);await page.waitForTimeout(3200);
  const scr=await page.evaluate(()=>__ev('S.screen'));console.log(id,ok,scr);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
  await page.screenshot({path:OUT+`gift_${id}.jpg`,type:'jpeg',quality:65});
  if(kind==='craft'){await page.evaluate(()=>{const o=document.querySelector('.cr23opt[data-k="passport30"]');if(o)o.click()});await page.waitForTimeout(600);
   await page.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/開始做/.test(x.textContent));if(b)b.click()});await page.waitForTimeout(2500);
   await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.screenshot({path:OUT+'gift_craft_make.jpg',type:'jpeg',quality:65})}}
 // 浴缸：開始洗澡、有水
 const said=await page.evaluate(()=>(window.__V&&__V.said||[]).map(x=>x.t||x).slice(-4));console.log('said',JSON.stringify(said));
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
