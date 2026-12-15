const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:390,height:844},save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
 for(const vp of [[390,844],[375,667],[844,390]]){await page.setViewportSize({width:vp[0],height:vp[1]});const res=[];
 for(let c=0;c<55;c++){await page.evaluate(c=>__ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;setCh(${c});S.prog=10;go('map')})()`),c);await page.waitForTimeout(500);
 res.push(await page.evaluate(()=>{let mn=99,mx=0,num=99;document.querySelectorAll('#screen .nlab,#screen .nnum').forEach(t=>{const m=t.getScreenCTM();const fs=parseFloat(getComputedStyle(t).fontSize)*(m?Math.hypot(m.a,m.b):1);if(t.classList.contains('nnum'))num=Math.min(num,fs);else{mn=Math.min(mn,fs);mx=Math.max(mx,fs)}});return [Math.round(mn*10)/10,Math.round(num*10)/10]}))}
 console.log(vp.join('x'),res.map((r,i)=>(i+1)+':'+r.join('/')).join(' '))}
 console.log('errs',errs.filter(e=>!/promo/.test(e)));await b.close()})();
