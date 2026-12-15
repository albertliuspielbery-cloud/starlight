// 快速看畫面：直接開故事小段（不走關卡）
const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.argv[2]||'princess';
 const vp=process.argv[4]==='iphone'?{width:390,height:844}:{width:1180,height:820};const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,hero,vp,save:L.save40(hero,{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1})});
 const shots=JSON.parse(process.argv[3]);
 for(const [nm,code] of shots){await page.evaluate(c=>__ev(c),code);await page.waitForTimeout(2600);
  await page.screenshot({path:nm,type:'jpeg',quality:70})}
 console.log('errs',errs.filter(e=>!/promo|favicon/.test(e)));await ctx.close();await b.close()})();
