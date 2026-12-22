const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page:p}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1180,height:820},save:Object.assign(L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),name:'小美'}),{liteUser:true})});
 await p.waitForTimeout(2000);
 const r=await p.evaluate(()=>__ev(`(()=>{const P=window.__WIN9?__WIN9.places():[];return CHAPTERS.map((c,i)=>{const q=P.find(x=>x.c===i);return (i+1)+':'+(q?'*'+q.n:c.name)+'|'+c.bg}).join('\\n')})()`));
 console.log(r);console.log('errs',errs.filter(e=>!/promo|403|net::/.test(e)).slice(0,5));await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
