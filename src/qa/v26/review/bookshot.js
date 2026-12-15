const {L,ok,res,mk}=require('./h.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
 const {ev,w}=mk(page);
 const i=await ev(`STORYBOOK.findIndex(B=>B.id==='orangehelmet')`);
 await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());go('storyhouse')})()`);await w(1000);
 await ev(`readStory(${i})`);await w(1500);await page.click('#rnext');await w(900);
 await page.screenshot({path:__dirname+'/problem_book_orangehelmet_p2.jpg',type:'jpeg',quality:70});
 await b.close()})();
