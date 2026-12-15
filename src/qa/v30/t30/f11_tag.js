const T=require('./t30lib.js');
(async()=>{const b=await T.L.chromium.launch();const {page,ev,W,kill,errs}=await T.open(b,{save:T.L.save40('princess',{chDone:60,ch:59,progs:Array(60).fill(10)})});
await ev(`hush();go('room')`);await W(2600);await kill();await page.click('.rscene2 .rtclock',{force:true});await W(700);
await ev(`(()=>{const t=document.querySelector('.zn30tag');t.style.zoom='4';t.style.left='40px';t.style.top='40px';t.style.animation='none';t.classList.remove('out')})()`);await W(300);
const r=await page.evaluate(()=>{const t=document.querySelector('.zn30tag');const q=t.getBoundingClientRect();return {x:q.x,y:q.y,width:Math.min(q.width,1100),height:Math.min(q.height,700)}});
await page.screenshot({path:T.OUT+'pv_tag4x.jpg',type:'jpeg',quality:85,clip:r});console.log(JSON.stringify(r),JSON.stringify(T.clean(errs)));await b.close()})();
