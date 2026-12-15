// 故事屋：第九季兩本新書一頁一頁翻完＋舊書一本（看插畫有沒有出來、裝置語音、錯誤）
const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];const vp=process.argv[2]==='iphone'?{width:390,height:844}:{width:1180,height:820};const sfx=vp.width<500?'_ph':'';
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,vp,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1})});
 if(process.env.VOICE==='1')await L.voiceArm(page);
 const ev=s=>page.evaluate(x=>__ev(x),s);
 for(const i of [21,22,4]){await ev(`(()=>{hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('storyhouse')})()`);await page.waitForTimeout(1200);
  await ev(`readStory(${i})`);await page.waitForTimeout(1500);const n=await ev(`STORYBOOK[${i}].p.length`);const res=[];
  for(let p=0;p<n;p++){const r=await ev(`(()=>{const s=document.querySelector('.rscene');const bg=s&&s.querySelector('svg.bg');return (s&&s.classList.contains('r99art')?'圖':'舊')+(bg?bg.innerHTML.length:0)})()`);res.push(r);
   if((i===21&&(p===0||p===3))||(i===22&&p===4)||(i===4&&p===2))await page.screenshot({path:`book_${i}_p${p+1}${sfx}.jpg`,type:'jpeg',quality:70});
   if(p<n-1){await page.click('#rnext');await page.waitForTimeout(700)}}
  console.log('書',i,await ev(`STORYBOOK[${i}].t`),res.join(' '))}
 if(process.env.VOICE==='1'){const V=await L.voiceDump(page);console.log('裝置語音',V.tts.length,JSON.stringify(V.tts.slice(0,3)))}
 console.log('errs',errs.filter(e=>!/promo|favicon/.test(e)));await ctx.close();await b.close()})();
