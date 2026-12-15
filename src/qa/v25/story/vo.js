const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('prince',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,hero:'prince'});
 await page.waitForTimeout(2500);
 const r=await page.evaluate(()=>__ev(`(()=>{const o=[];for(let c=0;c<55;c++){const P=__st19.capture(c);P.forEach((p,i)=>{
   (Array.isArray(p.say)?p.say:[p.say]).forEach(x=>{if(typeof x==='string'){if(!__st19.rec(x)){const u=voiceT(heroT(x));const ss=voSents(u);o.push({c:c+1,i,t:x.slice(0,50),miss:ss.filter(s=>!voResolve(s).every(g=>typeof g==='string'))})}}
    else if(x&&x.zh&&x.who){const k=(x.who==='dragon'?'dz|':'pz|')+String(x.zh).trim();if(!voHas(k))o.push({c:c+1,i,who:x.who,t:x.zh,miss:'no '+k})}})})}return o})()`));
 console.log(JSON.stringify(r,null,1));
 await ctx.close();await b.close()})();
