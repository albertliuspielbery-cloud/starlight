const L=require('../../s7/lib.js');(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1180,height:820},save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),wallet:300}),v2:{gateTour:1}});
 await page.waitForTimeout(600);await page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());__ev("show('farm')")});await page.waitForTimeout(1800);
 console.log(await page.evaluate(()=>[...document.querySelectorAll('.farm svg.bg circle,.farm svg.bg path')].filter(e=>{const r=e.getBoundingClientRect();return r.left>860&&r.left<1100&&r.top<260&&r.width>30&&r.width<260}).map(e=>e.outerHTML.slice(0,150)+' <- '+e.parentNode.outerHTML.slice(0,120)).join('\n')));await b.close()})();
