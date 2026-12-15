const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();
 for(const hero of ['princess','prince']){const errs=[];
 const sv=L.save40(hero,{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1,name:'小美'});
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,hero});
 await page.waitForTimeout(3000);
 const d=await page.evaluate(()=>__ev(`(()=>{const out={chapters:[],books:[],t93:{},big:null,vo:!!VO.idx};
  const ht=t=>{try{return heroT(t)}catch(e){return t}};
  for(let c=0;c<CHAPTERS.length;c++){const C=CHAPTERS[c];let P=[],pl=null,err='';
   try{P=__st19.capture(c);pl=__st19.plan(c,P)}catch(e){err=e.message}
   out.chapters.push({c:c+1,name:C.name,err,
    pages:P.map(p=>({t:ht(p.t),rec:__st19.rec(p.t),scroll:!!p.scroll,names:!!p.names,actors:p.scene?p.scene.querySelectorAll('.actors > *').length:0,actorTxt:p.scene?[...p.scene.querySelectorAll('.actors > *')].map(a=>a.className+'|'+(a.querySelector('svg')?a.querySelector('svg').getAttribute('class')||'svg':a.textContent.slice(0,6))).join(';'):'',sceneLen:p.scene?p.scene.innerHTML.length:0})),
    plan:pl?{hook:ht(pl.hook),hookWhole:pl.hookWhole,opening:pl.opening.length,dep:pl.dep?ht(pl.dep.t):'',segs:pl.segs.map(s=>({at:s.at,pages:s.pages.map(p=>ht(p.t))}))}:null,
    endText:C.endText,firstSay:C.firstSay,t93:(window.TH93?TH93.lineOf(c):''),big:window.TH93?TH93.BIG[c]||'':''})}
  out.books=STORYBOOK.map((B,i)=>({i,id:B.id,t:ht(B.t),c:B.c,g:B.g||0,s:B.s7?7:B.s8?8:B.s9?9:0,n:B.p.length,pages:B.p.map((p,k)=>({bg:p[0],acts:p[1],t:ht(p[2]),art:!!(B.id&&window.ART99&&ART99.has(B.id,k))})),q:(B.q||[]).length}));
  return out})()`));
 fs.writeFileSync('dump_'+hero+'.json',JSON.stringify(d,null,1));
 console.log(hero,'chapters',d.chapters.length,'books',d.books.length,'vo',d.vo,'errs',errs.slice(0,5));
 await ctx.close()}
 await b.close()})();
