const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54})});
 console.log(await page.evaluate(()=>__ev(`JSON.stringify({lv:Object.keys(CHAPTERS[44].levels[0]),l0:CHAPTERS[44].levels[0],an:Object.keys(AN).length,res:__P24.PP24.res})`)));await b.close()})();
