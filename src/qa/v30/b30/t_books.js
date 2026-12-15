// 故事屋新書（mix）：開《五種你好》第 1 頁、《行李箱裡的禮物》第 4 頁截圖；獎盃、收藏櫃護照章
const L=require('../../s7/lib.js');const OUT='/home/claude/w/s7_b30/qa/v30/b30/shots/';const hero=process.argv[2]||'princess';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],save:L.save40(hero,{chDone:60,ch:59,progs:Array(60).fill(10)}),errs,voice:true});
 const info=await page.evaluate(()=>__ev(`({b:window.__books30,last:STORYBOOK.slice(-2).map(x=>x.t+':'+x.g+':'+x.p.map(p=>p[0]).join(','))})`));console.log(JSON.stringify(info));
 // 直接打開閱讀頁
 const idx=info.b.idx;
 for(const [bi,pg] of [[idx[0],0],[idx[1],3],[idx[0],7]]){
  await page.evaluate(()=>__ev("go('storyhouse')"));await page.waitForTimeout(1200);await page.evaluate(bi=>__ev(`readStory(${bi})`),bi);await page.waitForTimeout(2200);
  for(let k=0;k<pg;k++){await page.evaluate(()=>{const n=document.getElementById('rnext');if(n)n.click()});await page.waitForTimeout(900)}
  const scr=await page.evaluate(()=>__ev('S.screen'));console.log('screen',scr,bi,pg);
  await page.screenshot({path:OUT+`book_${bi}_${pg}_${hero}.jpg`,type:'jpeg',quality:72})}
 // 獎盃＋收藏櫃
 await page.evaluate(()=>{H30.addTrophy('zy60');if(window.KEEP29)KEEP29.add('stamp30','vn',{name:'越南的護照章',svg:ART30.stamp('vn')});__ev("go('room')")});await page.waitForTimeout(2500);
 console.log('trophy',await page.evaluate(()=>!!document.querySelector('.rscene2 .h30tro')));
 await page.screenshot({path:OUT+`room_trophy_${hero}.jpg`,type:'jpeg',quality:72});
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
