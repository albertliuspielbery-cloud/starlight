const L=require('../../s7/lib.js');const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:60,ch:55,progs:Array(60).fill(10)})});
const r=await page.evaluate(()=>__ev(`JSON.stringify(Object.fromEntries(['ㄢ','ㄣ','ㄤ','ㄥ','ㄦ','ㄧ','ㄠ','ㄨ','ㄛ','ㄩ','ㄝ','t','u','v','w','x','y','z'].map(c=>[c,__WR.CH[c]?{g:__WR.CH[c].grid,f:__WR.CH[c].forms.map(F=>F.map(E=>E.points))}:null])))`));
fs.writeFileSync('wr/dump10.json',r);console.log(r.length);await b.close()})();
