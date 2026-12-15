const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv});
 const r=await page.evaluate(()=>__ev(`(()=>{const o={};
  o.pics=PICS.map((p,i)=>{const m={i,n:p.n,nr:(p.r||[]).length};Object.keys(p).forEach(k=>{if(!['r','deco','n'].includes(k)){const v=p[k];m[k]=typeof v==='function'?'fn':(typeof v==='object'?JSON.stringify(v).slice(0,40):v)}});return m});
  o.story=STORYBOOK.map((b,i)=>({i,t:b.t,g:b.g,np:(b.p||[]).length,nq:(b.q||[]).length,id:b.id}));
  o.ptopics=PTOPICS.map(p=>[p[0],p[1],JSON.stringify(p[5])]);
  try{o.g22=G22.ITEMS.map(x=>[x.id,x.ch,x.lv,x.game,x.name])}catch(e){o.g22=e.message}
  try{o.spare=G22.SPARE.map(x=>x.id||x)}catch(e){}
  return o})()`));
 fs.writeFileSync(__dirname+'/data1.json',JSON.stringify(r,null,1));
 console.log('pics',r.pics.length,'story',r.story.length,'ptopics',r.ptopics.length,'g22',r.g22.length);
 await b.close()})();
