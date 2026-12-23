// C33：小偵探（找危險）的圖開關前後一模一樣；地圖、主畫面看一眼；第 45 章闖關省電版
const L=require('/home/claude/w/s7_c32/qa/s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];fs.mkdirSync('last',{recursive:true});const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),liteUser:true,lite:false})});const ev=s=>page.evaluate(s=>__ev(s),s);
console.log('小偵探',await ev(`(()=>{const D=window.__danger8;const N=s=>String(s).replace(/(id="|url\\(#|href="#)[^")]*/g,'$1');const o=[];Object.keys(D.SC).forEach(k=>{SCN31.on=true;window.__c33off=0;let a='',b='';try{a=N(D.svg(k))}catch(e){a='E'+e.message}SCN31.on=false;try{b=N(D.svg(k))}catch(e){b='E'+e.message}SCN31.on=true;o.push(k+(a===b?' 一樣 ':' ★不一樣 ')+a.length)});return o.join('；')})()`));
for(const s of ['map','title','home']){try{await L.closeOverlays(page);await ev(`hush();go('${s}')`);await page.waitForTimeout(1500);await page.screenshot({path:'last/'+s+'.jpg',type:'jpeg',quality:82})}catch(e){console.log(s,e.message)}}
console.log('ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,5)));await b.close()})();
