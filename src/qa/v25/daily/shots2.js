const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv});
 await page.evaluate(()=>__ev("go('title')"));await page.waitForTimeout(2000);
 const btns=await page.evaluate(()=>[...document.querySelectorAll('button')].map(b=>b.id+':'+b.className+':'+b.textContent.trim().slice(0,10)));console.log(btns.join(' | '));
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));const t=await page.$('text=小任務');if(t){await t.click();await page.waitForTimeout(2500);await page.screenshot({path:__dirname+'/quest.png'});
  console.log(await page.evaluate(()=>document.querySelector('.overlay')?document.querySelector('.overlay').innerText.slice(0,400):'no overlay'))}
 await page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());__ev("go('storyhouse')")});await page.waitForTimeout(2000);
 const m=await page.$('text=我的冒險');if(m){await m.click();await page.waitForTimeout(2000);await page.screenshot({path:__dirname+'/myadv.png'})}
 await b.close()})();
