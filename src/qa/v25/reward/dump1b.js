const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('prince',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,hero:'prince'});
 const r=await page.evaluate(()=>__ev(`(()=>{const o={};
 o.items=ITEMS.map(i=>{const x={};for(const k in i){const v=i[k];if(typeof v!=='function'&&!(typeof v==='string'&&v.length>80))x[k]=v}return x});
 o.chapters=CHAPTERS.map((c,i)=>{const x={i:i+1};for(const k in c){if(k==='levels')continue;const v=c[k];if(typeof v==='function')x[k]='fn';else if(typeof v==='string'&&v.length>120)x[k]=v.slice(0,120);else x[k]=v}return x});
 try{o.ROOMITEMS=ROOMITEMS}catch(e){o.ROOMITEMS=e.message}
 try{o.ROOMSLOTS=ROOMSLOTS}catch(e){o.ROOMSLOTS=e.message}
 try{o.G22keys=Object.keys(G22)}catch(e){o.G22keys=e.message}
 o.inS=[5,6,7,8,9].map(n=>{try{return [n,CHAPTERS.map((c,i)=>eval('inS'+n)(i)?i+1:0).filter(Boolean)]}catch(e){return [n,e.message]}});
 return o})()`));
 fs.writeFileSync('dump1b.json',JSON.stringify(r,null,1));console.log(errs.slice(0,5));
 await b.close()})();
