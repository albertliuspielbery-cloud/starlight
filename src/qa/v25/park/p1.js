const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv});
 const out={};
 for(const c of [0,2,3,5,8,10,12,15,18,19,20,21,22,23,24,25,26,28,29,30,31,32,33,35,36,38,40,41,43,44,45,48,49,50,51,52,53,55]){
  const r=await page.evaluate(async(c)=>{__ev(`S.chDone=${c};go('park')`);await new Promise(r=>setTimeout(r,900));
   return [...document.querySelectorAll('[data-k]')].map(e=>({k:e.dataset.k,gz:e.dataset.gz||'',lock:e.classList.contains('lockd'),t:e.textContent.trim().replace(/\s+/g,' ').slice(0,40)}))},c);
  out[c]=r;
 }
 fs.writeFileSync(__dirname+'/gate.json',JSON.stringify(out,null,0));
 // summarize first open chapter
 const keys=new Set();Object.values(out).forEach(a=>a.forEach(x=>keys.add(x.k)));
 for(const k of keys){let first=null,txt='';for(const c of Object.keys(out).map(Number).sort((a,b)=>a-b)){const x=out[c].find(y=>y.k===k);if(x&&!x.lock&&first===null){first=c;txt=x.t}if(x&&x.lock&&!txt)txt=x.t}
  console.log(k,'| open at chDone>=',first,'|',txt,'|',(out[55].find(y=>y.k===k)||{}).gz)}
 console.log(errs.slice(0,5));
 await b.close()})();
