const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1180,height:820},save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),wallet:300}),v2:{gateTour:1}});
 for(const s of ['farm','floatsink']){await page.waitForTimeout(500);await page.evaluate(s=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());__ev(`show('${s}')`)},s);await page.waitForTimeout(2000);
 console.log(s,await page.evaluate(()=>{const o=[];document.querySelectorAll('#screen .dball svg.bg, #screen .fmscene>*, #screen .fscene>*').forEach(e=>{o.push('EL '+e.tagName+'.'+(e.className.baseVal??e.className)+' '+getComputedStyle(e).opacity+' '+getComputedStyle(e).filter+' after:'+getComputedStyle(e,'::after').background.slice(0,120))});
  document.querySelectorAll('#screen svg.bg rect, #screen .fmscene svg rect').forEach(r=>{const q=r.getBoundingClientRect();if(q.width>700&&q.height>120)o.push(['rect',r.getAttribute('x'),r.getAttribute('y'),r.getAttribute('height'),(r.getAttribute('fill')||'').slice(0,24),r.getAttribute('opacity'),r.parentNode.getAttribute('class')].join(' '))});return o.join('\n')}))}
 await b.close()})();
