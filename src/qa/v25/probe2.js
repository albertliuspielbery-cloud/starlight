const L=require('../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv});
 const d=await page.evaluate(()=>__ev(`CHAPTERS.map((c,i)=>({i:i+1,name:c.name,title:c.title,bg:c.bg,mix:c.mix,firstSay:c.firstSay,letter:c.letter,prize:c.prize,prizeName:c.prizeName,endText:c.endText,levels:c.levels.map(l=>({n:l.name,h:l.helper,d:l.decor,qs:l.qs,r:l.reward,intro:l.intro}))}))`));
 fs.writeFileSync('chapters.json',JSON.stringify(d,null,1));
 for(const c of d){console.log(c.i,c.name,'|',c.title,'| bg',c.bg,'| prize',c.prize,c.prizeName,'| rewards',c.levels.map(l=>l.r).join(','))}
 await b.close()})();
