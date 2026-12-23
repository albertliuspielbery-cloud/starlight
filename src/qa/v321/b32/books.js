// 每本故事書每一頁的插畫縮圖
const L=require('/home/claude/w/s7_b31/qa/s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1890,height:1000},save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),wallet:300}),v2:{gateTour:1}});
 for(const [a,z] of [[0,15],[15,29]]){
 await page.evaluate(([a,z])=>{let d=document.getElementById('zz');if(d)d.remove();const html=__ev(`(function(){let o='';for(let i=${a};i<${z};i++){const B=STORYBOOK[i];B.p.forEach((p,j)=>{let inn=ART99.has(B.id,j)?ART99.page(B.id,j):sbg(p[0]);o+='<div style="width:206px;display:inline-block;margin:1px;font:11px sans-serif;color:#000">'+'<svg viewBox="0 0 800 400" width="206" height="103" preserveAspectRatio="xMidYMax slice" overflow="hidden">'+inn+'</svg>'+i+'.'+j+' '+B.id+(ART99.has(B.id,j)?'':' sbg '+p[0]+' '+p[1].join(','))+'</div>'})}return o})()`);
  d=document.createElement('div');d.id='zz';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;overflow:auto';d.innerHTML=html;document.body.appendChild(d)},[a,z]);
 await page.waitForTimeout(900);const h=await page.evaluate(()=>document.getElementById('zz').scrollHeight);await page.setViewportSize({width:1890,height:h+10});await page.waitForTimeout(300);await page.screenshot({path:'/tmp/g33/books'+a+'.jpg',type:'jpeg',quality:86});console.log(h)}
 console.log(errs.filter(e=>!/promo|ERR_/.test(e)).slice(0,3));await b.close()})();
