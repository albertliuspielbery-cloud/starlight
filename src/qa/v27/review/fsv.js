const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,progs:Array(55).fill(10),ch:54})});
 const ev=s=>page.evaluate(x=>__ev(x),s);const w=ms=>page.waitForTimeout(ms);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 // 水盆：多開幾局，看 g27 東西有沒有出現
 const seen=new Set();
 for(let i=0;i<6;i++){const r=await ev(`(()=>{try{const s=fsRounds?fsRounds():null;return JSON.stringify((s||[]).map(x=>x[0]))}catch(e){return 'ERR '+e.message}})()`);try{JSON.parse(r).filter(k=>/g27/.test(k)).forEach(k=>seen.add(k))}catch(e){console.log(r)}}
 console.log('水盆 g27 出現',[...seen].join(','),'/ 共',await ev('window.__g27fs.items.length'));
 await ev(`go('floatsink')`);await w(2500);
 const st=await page.evaluate(()=>[...document.querySelectorAll('#screen button')].filter(b=>b.offsetParent).map(b=>b.id+':'+b.textContent.trim().slice(0,6)).slice(0,8).join(' '));console.log('fs buttons',st);
 await page.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(x=>/開始|玩/.test(x.textContent));if(b)b.click()});await w(2500);
 await page.screenshot({path:`${__dirname}/fs.jpg`,type:'jpeg',quality:70});
 await ev(`go('vine6')`);await w(2500);
 await page.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(x=>/開始|玩|出發/.test(x.textContent));if(b)b.click()});await w(3500);
 await page.screenshot({path:`${__dirname}/vine.jpg`,type:'jpeg',quality:70});
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
