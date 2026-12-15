const L=require('../../s7/lib.js');
const E=(page,fn,arg)=>page.evaluate(s=>__ev(s),`(${fn.toString()})(${JSON.stringify(arg)})`);
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',errs,save:L.save40('princess',{chDone:45,progs:Array(45).fill(10).concat(Array(10).fill(0))})});
 await page.evaluate(()=>{window.__tts=0;try{speechSynthesis.speak=function(){window.__tts++}}catch(e){}});
 await E(page,c=>{S.ch=c;show('chend')},+process.argv[2]);await page.waitForTimeout(800);
 console.log(await E(page,()=>S.screen+' '+document.querySelector('#next').textContent));
 await page.evaluate(()=>{const s=document.querySelector('.st19say:not(.st19sp)');if(s)s.classList.add('on');const n=document.querySelector('#next');n.disabled=false;n.click()});await page.waitForTimeout(1200);
 console.log('->',await E(page,()=>S.screen),'tts',await page.evaluate(()=>window.__tts),errs.filter(e=>!/promo|TUNNEL/.test(e)));await b.close()})();
