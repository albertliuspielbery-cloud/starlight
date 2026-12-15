const {L,ok,res,mk}=require('./h.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
 const {ev}=mk(page);
 const sc=await ev(`JSON.stringify((()=>{const o={};const SIG={biped:'V91 Q40 94 44 94',body7:'V90 Q40 94 44 94'};Object.keys(ART99.books).forEach(bk=>{const A=ART99.books[bk];for(let p=0;p<A.length;p++){const s=ART99.page(bk,p);Object.keys(SIG).forEach(k=>{if(s.indexOf(SIG[k])>=0)(o[k]=o[k]||[]).push(bk+'/'+p)})}});
  // 寵物頁、明信片、客人
  const g=[];Object.keys(window.G25BODY||{}).forEach(k=>{const s=G25BODY[k]('stand');Object.keys(SIG).forEach(t=>{if(s.indexOf(SIG[t])>=0)g.push(k+':'+t)})});o.guests=g;
  const pc=[];for(let c=1;c<=40;c++){try{const s=G25PC[c]();Object.keys(SIG).forEach(t=>{if(s.indexOf(SIG[t])>=0)pc.push(c+':'+t)})}catch(e){pc.push(c+':err')}}o.pc=pc;
  // 各章背景有沒有（參考用）
  return o})())`);
 console.log(sc);await b.close()})();
