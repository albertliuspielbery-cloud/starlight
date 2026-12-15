const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1,name:'小美'});
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv});
 await page.waitForTimeout(2500);
 const ev=s=>page.evaluate(x=>__ev(x),s);
 const out={};
 for(const c of [4,9,19,24,29,34,39,44,49,54]){
  await ev(`(()=>{hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('storyhouse')})()`);await page.waitForTimeout(600);
  await ev(`TH93.replayBig(${c})`);
  const seen=new Set();
  for(let t=0;t<8;t++){await page.waitForTimeout(2000);
   const tx=await ev(`(()=>{const s=document.querySelector('#screen');return s?[...s.querySelectorAll('h1,h2,p,.endp,.stext,.fcap,.cap')].map(e=>e.textContent.trim()).filter(Boolean).join(' / '):''})()`);
   if(tx)seen.add(tx.slice(0,300))}
  out[c+1]=[...seen];
  // any next buttons in grand finale? click through
 }
 console.log(JSON.stringify(out,null,1));
 await ctx.close();await b.close()})();
