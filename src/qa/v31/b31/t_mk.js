// 第 33 章媽媽、第 44 章保育員（W29 版）和 B31 新版並排
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 const h=await page.evaluate(()=>__ev(`(()=>{const W=window.W29ART;const c=s=>'<div style="width:220px;height:260px;display:inline-block;background:#FFF6E8;margin:4px">'+s+'</div>';
  let o=c(W.momSVG('stand'))+c(W.momSVG('talk'))+c(W.momHead())+c(W.keeperSVG('stand'))+c((G25BODY.keeper44||(()=>''))('stand'))+c((AN.keeper44||''));
  const B=window.B31MK;if(B){o+='<br>'+c(B.mom('stand'))+c(B.mom('talk'))+c(B.momHead())+c(B.keeper('stand'))+c(B.keeper('wave'))+c(B.keeperHead())}return o})()`));
 await page.evaluate(h=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;padding:6px';d.innerHTML=h;d.querySelectorAll('svg').forEach(s=>{s.style.width='100%';s.style.height='100%'});document.body.appendChild(d)},h);
 await page.waitForTimeout(500);await page.screenshot({path:__dirname+'/tmp/mk.jpg',type:'jpeg',quality:80});
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,5)));await b.close()})();
