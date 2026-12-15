// 房間時鐘測試：node t_room.js [hero] [vp]   （flock 包起來跑）
const L=require('../../s7/lib.js');const hero=process.argv[2]||'princess';const vp=(process.argv[3]||'1180x820').split('x').map(Number);
const OUT='/home/claude/w/s7_b30/qa/v30/b30/shots/';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],save:L.save40(hero,{chDone:55,ch:54,progs:Array(55).fill(10)}),errs,vp:{width:vp[0],height:vp[1]},voice:true});
 const r=await page.evaluate(()=>({art:!!window.ART30&&ART30.list().scenes.length,clk:!!window.CLOCK30&&CLOCK30.owned(),bg:Object.keys(window.BG56||{}).length,ch:Object.keys(window.CH56||{})}));console.log('loaded',JSON.stringify(r));
 await page.evaluate(()=>{window.__rtNow=new Date(2026,11,8,7,32).getTime();__ev("go('room')")});await page.waitForTimeout(2500);
 const c1=await page.evaluate(()=>{const ck=document.querySelector('.rscene2 .rtclock');return ck?ck.className+' '+(ck.innerHTML.match(/c30-[a-z]+/)||[''])[0]:'none'});console.log('clock',c1);
 await page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove())});
 await page.click('.rscene2 .rtclock',{force:true});await page.waitForTimeout(4500);
 const said=await page.evaluate(()=>(window.__V&&__V.said||[]).map(x=>typeof x==='string'?x:JSON.stringify(x)).slice(-6));console.log('said',JSON.stringify(said));
 const tts=await page.evaluate(()=>JSON.stringify((window.__V&&__V.tts||[])));console.log('tts',tts);
 // 換成其他款看看
 for(const id of ['cuckoo','bear','cloud']){await page.evaluate(id=>{CLOCK30.own(id);CLOCK30.set(id)},id);await page.waitForTimeout(300);
  await page.screenshot({path:OUT+`room_${id}_${hero}_${vp[0]}.jpg`,type:'jpeg',quality:80,clip:await page.evaluate(()=>{const r=document.querySelector('.rscene2 .rtclock').getBoundingClientRect();return {x:Math.max(0,r.x-60),y:Math.max(0,r.y-30),width:r.width+120,height:r.height+130}})})}
 await page.evaluate(()=>CLOCK30.set('starmoon'));await page.waitForTimeout(300);
 await page.click('.rscene2 .rtclock',{force:true});await page.waitForTimeout(3600);
 await page.screenshot({path:OUT+`room_${hero}_${vp[0]}.jpg`,type:'jpeg',quality:80});
 console.log('pick',await page.evaluate(()=>document.querySelectorAll('.c30pick .c30opt').length));
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
