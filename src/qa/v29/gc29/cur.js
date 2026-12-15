const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page,errs}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10)})});
for(const g of (process.argv[2]||'postgame,recyclesort,fossil26,bike8').split(',')){await page.evaluate(g=>__ev(`S.from='park';go('${g}')`),g);await page.waitForTimeout(+process.argv[3]||3500);
await page.screenshot({path:__dirname+'/cur_'+g+'.jpg',type:'jpeg',quality:70})}
console.log(errs.join('\n'));await b.close()})();
