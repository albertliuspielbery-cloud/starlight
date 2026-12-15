const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),tutWard:1}),v2:{s3pw:1,gateTour:1}});
 const r=await page.evaluate(()=>__ev(`STORYBOOK.map((B,i)=>({i,t:B.t,id:B.id||'',pages:(B.p||[]).length,art:(B.p||[]).filter((p,pg)=>B.id&&ART99.has(B.id,pg)).length}))`));
 console.log(JSON.stringify(r));await b.close()})();
