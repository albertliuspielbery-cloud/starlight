const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1,name:'小美'});
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv});
 page.on('console',m=>{const t=m.text();if(/45|fin|th93|grand|chend/i.test(t))errs.push('log: '+t.slice(0,200))});
 await page.waitForTimeout(2500);
 const ev=s=>page.evaluate(x=>__ev(x),s);
 await ev(`(()=>{hush();try{TH93.TH.adv=1}catch(e){}go('storyhouse')})()`);await page.waitForTimeout(2500);
 // click the ch45 card in 我的冒險 like a child would
 const r0=await ev(`(()=>{const b=document.querySelector('.adv93[data-c="44"]');if(!b)return 'nocard';b.click();return 'clicked'})()`);
 await page.waitForTimeout(800);
 const ov=await ev(`(()=>{const o=document.querySelector('.st19ch');return o?o.textContent:''})()`);
 await ev(`(()=>{const b=document.querySelector('#st19end');if(b)b.click()})()`);
 const trace=[];for(let t=0;t<10;t++){await page.waitForTimeout(1000);trace.push(await ev(`S.screen+':'+S.ch+':'+((document.querySelector('#screen h1,#screen h2')||{}).textContent||'')`))}
 console.log(r0,ov,JSON.stringify(trace),JSON.stringify(errs.filter(e=>!/promo/.test(e)).slice(0,10)));
 await page.screenshot({path:'tmp_fin45.png'});
 await ctx.close();await b.close()})();
