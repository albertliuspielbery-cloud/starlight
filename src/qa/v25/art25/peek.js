const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page,errs}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10)})});
 await page.evaluate(()=>__ev("go('park')"));await page.waitForTimeout(3000);
 await page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove())});
 await page.screenshot({path:__dirname+'/shots/park.png'});
 const info=await page.evaluate(()=>{const z=[...document.querySelectorAll('[class*=zone],[class*=gz]')].slice(0,5).map(e=>e.className+' '+e.getBoundingClientRect().height);return z});console.log(info);
 // scroll to home zone
 await page.evaluate(()=>{const e=[...document.querySelectorAll('*')].find(x=>x.children.length<3&&/我的家/.test(x.textContent||''));if(e)e.scrollIntoView({block:'center'})});await page.waitForTimeout(800);
 await page.screenshot({path:__dirname+'/shots/park_home.png'});
 await page.evaluate(()=>__ev("go('room')"));await page.waitForTimeout(2500);await page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove())});
 await page.screenshot({path:__dirname+'/shots/room.png'});
 console.log(errs.slice(0,5));await b.close()})();
