const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:375,height:667},save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
 for(const [w,h,c] of [[375,667,21],[844,390,25],[844,390,21]]){await page.setViewportSize({width:w,height:h});
  await page.evaluate(c=>__ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;setCh(${c});S.prog=10;go('map')})()`),c);await page.waitForTimeout(1500);
  await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.screenshot({path:__dirname+`/work/map_${c+1}_${w}.jpg`,type:'jpeg',quality:70})}
 console.log('errs',errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)));await b.close()})();
