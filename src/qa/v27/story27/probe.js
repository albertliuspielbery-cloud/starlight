const L=require('../../s7/lib.js');
const E=(page,fn,arg)=>page.evaluate(s=>__ev(s),`(${fn.toString()})(${JSON.stringify(arg)})`);
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app'});
console.log(await E(page,()=>Object.keys(window.G25BODY||{}).join(' ')));
const r=await E(page,(c)=>{const o=window.ST26.list;let got=null;window.ST26.list=function(mode,c,K,pl,P){got=P;return o.apply(this,arguments)};
 try{S.ch=c;show('story19',{mode:'full',c})}catch(e){return 'err '+e}
 const sc=document.querySelector('.st19stage .scene');window.ST26.list=o;
 return (sc?sc.outerHTML.replace(/<svg[\s\S]*?<\/svg>/g,'<svg/>').slice(0,1500):'no scene')+'\n | '+(got?got.map(p=>p.t.slice(0,24)+(p.scene?'[S]':'')).join('\n'):'noplan')},25);
console.log(r);await b.close()})();
