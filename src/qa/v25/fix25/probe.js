const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
 const code=require('fs').readFileSync(process.argv[2],'utf8');
 console.log(await page.evaluate(async c=>{try{return JSON.stringify(await __ev(c))}catch(e){return "ERR "+e}},code));
 console.log('errs',errs.slice(0,5));await b.close()})();
