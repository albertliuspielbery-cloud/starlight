const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1,name:'小美'});
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv});
 await page.waitForTimeout(2500);
 const ev=s=>page.evaluate(x=>__ev(x),s);
 const info={};
 // story19 seg screens
 for(const [c,k,name] of [[2,1,'st19_ch03_seg2.png'],[17,0,'st19_ch18_seg1.png'],[32,1,'st19_ch33_seg2.png'],[52,1,'st19_ch53_seg2.png']]){
  await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());go('story19',{mode:'seg',c:${c},k:${k}})})()`);
  await page.waitForTimeout(2600);
  info[name]=await ev(`(()=>{const s=document.querySelector('.st19');return s?{txt:(document.querySelector('.st19text')||{}).textContent,actors:document.querySelectorAll('.st19stage .actors > *').length,clue:document.querySelectorAll('.st19slot').length}:'none'})()`);
  await page.screenshot({path:name});
 }
 // story house list
 await ev(`(()=>{hush();go('storyhouse')})()`);await page.waitForTimeout(2000);
 info.sh=await ev(`[...document.querySelectorAll('#screen .sgrid:not(.advgrid) .scover')].map(b=>b.textContent.trim().slice(0,20)).join(' | ')`);
 await page.screenshot({path:'storyhouse_list.png'});
 // old book page vs s9 book page
 for(const [i,pg,name] of [[4,2,'book_old_squirrel_p3.png'],[21,3,'book_s9_earthspin_p4.png']]){
  await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());go('storyhouse')})()`);await page.waitForTimeout(800);
  await ev(`(()=>{try{V2.parkCost=0}catch(e){}readStory(${i})})()`);await page.waitForTimeout(1200);
  // if payPark overlay, click confirm
  await ev(`(()=>{const o=[...document.querySelectorAll('.overlay button')].find(b=>/打開|好|確定|看/.test(b.textContent));if(o)o.click()})()`);await page.waitForTimeout(1000);
  for(let k=0;k<pg;k++){await ev(`(()=>{const n=document.querySelector('#rnext');if(n)n.click()})()`);await page.waitForTimeout(500)}
  await page.waitForTimeout(1200);
  info[name]=await ev(`(()=>({t:(document.querySelector('.rtext')||{}).textContent,pg:(document.querySelector('.rpg')||{}).textContent,art:!!document.querySelector('.rscene.r99art')}))()`);
  await page.screenshot({path:name});
 }
 // story19 full mode first page of ch 18 vs 53 (text only info)
 info.errs=errs.filter(e=>!/promo.json/.test(e)).slice(0,10);
 console.log(JSON.stringify(info,null,1));
 await ctx.close();await b.close()})();
