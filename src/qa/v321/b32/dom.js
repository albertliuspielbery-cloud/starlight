// 看畫面結構：node dom.js <screen> <點哪些（逗號）> <要看的選擇器>
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const [,,scr,clicks,sel,w='1180',h='820']=process.argv;
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:+w,height:+h},save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),wallet:300}),v2:{gateTour:1}});
 await page.waitForTimeout(600);await page.evaluate(s=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());__ev(`show('${s}')`)},scr);await page.waitForTimeout(1500);
 for(const c of (clicks||'').split(',').filter(Boolean)){console.log(c,await page.evaluate(c=>{const e=document.querySelector(c);if(e)e.click();return !!e},c));await page.waitForTimeout(2500)}
 console.log(await page.evaluate(s=>[...document.querySelectorAll(s)].slice(0,4).map(e=>{const cs=getComputedStyle(e),r=e.getBoundingClientRect();return e.outerHTML.slice(0,160)+'\n  rect '+[r.x,r.y,r.width,r.height].map(Math.round)+' bg '+cs.backgroundImage.slice(0,200)+' '+cs.backgroundColor+' z '+cs.zIndex+' pos '+cs.position+'\n  kids: '+[...e.children].map(k=>k.tagName+'.'+(k.className.baseVal??k.className)+'#'+k.id+' z'+getComputedStyle(k).zIndex+' '+Math.round(k.getBoundingClientRect().width)+'x'+Math.round(k.getBoundingClientRect().height)).join(' | ')}).join('\n\n'),sel));
 await b.close()})();
