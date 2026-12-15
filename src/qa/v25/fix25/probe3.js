const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:390,height:844},save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
 for(const c of [21,33]){await page.evaluate(c=>__ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;setCh(${c});S.prog=10;go('map')})()`),c);await page.waitForTimeout(1800);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 console.log(c,JSON.stringify(await page.evaluate(()=>{const out=[];const w=document.createTreeWalker(document.querySelector('#screen'),NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentElement;if(!p||!n.nodeValue.trim())continue;const r=p.getBoundingClientRect();if(r.width<1)continue;let fs=parseFloat(getComputedStyle(p).fontSize);if(p.closest('svg')){const sv=p.closest('svg');const m=sv.getScreenCTM();fs=fs*(m?m.a:1)}
 if(fs<14.5)out.push([n.nodeValue.trim().slice(0,12),Math.round(fs*10)/10,p.tagName+'.'+(p.className.baseVal!=null?p.className.baseVal:p.className),(p.parentElement.className.baseVal!=null?p.parentElement.className.baseVal:p.parentElement.className)])}return out})));
 await page.screenshot({path:__dirname+'/before/map_'+(c+1)+'_ph.png'})}
 console.log('errs',errs.filter(e=>!/promo/.test(e)));await b.close()})();
