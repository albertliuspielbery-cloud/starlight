// 第二階段：新存檔、舊存檔（沒有 G25）、王子版全破、iPhone 直放 390×844
const {L,fullSave,newSave,G25ALL,g25,goScr}=require('./common');
const stub=`(()=>{if(!window.G25)window.G25={ITEMS:[],has:id=>{try{return !!((V2.g25||{}).got||{})[id]}catch(e){return false}},give(){},art:(id,s)=>window.G25ART&&G25ART[id]?G25ART[id](s):''};})()`;
const OUT=__dirname+'/';
async function run(b,name,{hero='princess',save,v2,vp,g25stub=false,shots=false}){const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',hero,owned:['full'],errs,save,v2,vp});
 if(g25stub)await page.evaluate(s=>__ev(s),stub);
 await page.evaluate(()=>{window.__tts=[];try{speechSynthesis.speak=u=>window.__tts.push(u.text)}catch(e){}});
 const ev=s=>page.evaluate(x=>__ev(x),s);const R={};
 await goScr(page,'room',2800);R.shelf=await ev(`H25.shelf.list().join(',')`);R.drawn=await page.evaluate(()=>document.querySelectorAll('.rscene2 .h25it').length);
 if(shots)await page.screenshot({path:OUT+name+'_room.jpg',type:'jpeg',quality:75});
 if(g25stub){R.see=await ev(`G25SEE.room('rm25_taiwan')`);await page.waitForTimeout(1500);R.after=await ev(`H25.shelf.list().join(',')`);if(shots)await page.screenshot({path:OUT+name+'_show.jpg',type:'jpeg',quality:75})}
 await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('craft23')})()`);await page.waitForTimeout(1200);
 R.craft=await page.evaluate(()=>[...document.querySelectorAll('.cr23opt')].map(b=>b.dataset.k).join(','));
 if(shots)await page.screenshot({path:OUT+name+'_craft.jpg',type:'jpeg',quality:75});
 await goScr(page,'album',2500);R.album=await page.evaluate(()=>[...document.querySelectorAll('.h25sec')].map(s=>s.dataset.k+':'+s.querySelectorAll('.h25card').length).join(','));
 R.overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
 if(shots){await page.evaluate(()=>{const s=document.querySelector('.h25al');s&&s.scrollIntoView({block:'start'})});await page.waitForTimeout(300);await page.screenshot({path:OUT+name+'_album.jpg',type:'jpeg',quality:75})}
 R.tts=await page.evaluate(()=>window.__tts.length);R.v2=await ev(`JSON.stringify(V2.shelf25)`);
 console.log(name,JSON.stringify(R));console.log(' errs',errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).slice(0,6));await ctx.close()}
(async()=>{const b=await L.chromium.launch();
 const n=newSave();await run(b,'new',{save:n.sv,v2:n.v2});
 const f=fullSave();await run(b,'old_noG25',{save:f.sv,v2:f.v2});


 await b.close()})();
