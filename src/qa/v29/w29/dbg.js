const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page,errs}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),diff:'mid'})});
const out=await page.evaluate(()=>__ev(`(async()=>{const sleep=t=>new Promise(r=>setTimeout(r,t));const o=[];o.push(S.screen);go('practice');await sleep(500);o.push(S.screen,[...document.querySelectorAll('.tcard')].map(x=>x.dataset.k).join(','));
 try{o.push('going='+going);startPractice('write4');o.push('pm='+JSON.stringify(S.pmode)+' going='+going)}catch(e){o.push('ERR '+e.stack)}for(let i=0;i<10;i++){await sleep(300);o.push(S.screen+'|'+!!document.querySelector('.play')+'|'+JSON.stringify(__WR.state()))}return o.join('\\n')})()`));
console.log(out);console.log(errs.slice(0,5));await b.close()})();
