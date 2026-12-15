const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const out={};
for(const hero of ['princess','prince']){const {page,errs}=await L.open(b,{ver:'app',hero,owned:['full'],save:L.save40(hero,{chDone:56,progs:Array(55).fill(10),ch:54})});
 out[hero]=await page.evaluate(()=>__ev(`(()=>({items:ITEMS.map(i=>[i.id,i.slot,i.name,i.reward?1:0,i.box?1:0,i.petgift?1:0,i.price,i.chapter||0]),
  rmprize:RMPRIZE.map(x=>x.join('|')),roomitems:Object.fromEntries(Object.entries(ROOMITEMS).map(([k,v])=>[k,v.map(x=>x.join('|'))])),
  ch:CHAPTERS.map((c,i)=>[i+1,c.name,JSON.stringify(c.prize||null),JSON.stringify(c.outfit||null)]),ptoys:PTOYS.map(x=>x.join('|'))}))()`));
 out[hero].errs=errs;}
fs.writeFileSync('probe.json',JSON.stringify(out,null,0));await b.close()})();
