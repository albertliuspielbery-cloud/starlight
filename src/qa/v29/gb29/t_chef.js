const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const hero=process.env.HERO||'princess';const errs=[];const vp=process.env.VP==='ip'?{width:390,height:844}:{width:1180,height:820};
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,vp,save:L.save40(hero,{chDone:56,progs:Array(55).fill(10),ch:54,lite:false,liteUser:true})});
 await page.evaluate(()=>__ev(`go('chef5')`));await page.waitForTimeout(2500);
 await page.screenshot({path:`chef_menu${process.env.VP||''}.jpg`,type:'jpeg',quality:78});
 await page.evaluate(()=>document.querySelector('#ch5go').click());await page.waitForTimeout(2500);
 const st=await page.evaluate(()=>__CH5.state());
 for(let i=0;i<st.seq.length-1;i++){await page.evaluate(k=>__CH5.place(k),st.seq[i]);await page.waitForTimeout(250)}
 await page.waitForTimeout(800);await page.screenshot({path:`chef_play${process.env.VP||''}.jpg`,type:'jpeg',quality:78});
 await page.evaluate(k=>__CH5.place(k),st.seq[st.seq.length-1]);await page.waitForTimeout(1500);
 await page.evaluate(n=>{const b=[...document.querySelectorAll('.ch5num')].find(x=>+x.dataset.v===n);if(b)b.click()},st.seq.length);
 await page.waitForFunction(()=>document.querySelector('#ch5guest.happy'),null,{timeout:15000}).catch(()=>console.log('no happy'));await page.waitForTimeout(700);
 await page.screenshot({path:`chef_eat${process.env.VP||''}.jpg`,type:'jpeg',quality:78});
 console.log(await page.evaluate(()=>JSON.stringify(__GB29.chef.dish())));
 console.log(await page.evaluate(()=>[...document.querySelector('.ch5').children].map(c=>c.tagName+'.'+(c.getAttribute('class')||'')+' z'+getComputedStyle(c).zIndex).join(' | ')));
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
