// 章節場景縮圖總表（不含暗紗）：node bgsheet.js out.png key1,key2,...
const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)}),vp:{width:1400,height:900}});
 const keys=process.argv[3].split(',');
 await page.evaluate(keys=>__ev(`(()=>{const ks=${JSON.stringify(keys)};let h='<div style="display:grid;grid-template-columns:repeat(5,270px);gap:6px;padding:6px;background:#fff">';
  ks.forEach(k=>{const [kk,ch]=k.split(':');let body='';const pv=window.__mkVeil,pp=window.__mkPlain;window.__mkVeil=0;window.__mkPlain=0;try{body=(RD40BG[kk]||CHBG[kk]||(window.BG51||{})[kk]||(window.BG41||{})[kk]||(window.BG46||{})[kk])(800,500)}catch(e){body='<text y="40">ERR</text>'}finally{window.__mkVeil=pv;window.__mkPlain=pp}
   h+='<div style="font:14px sans-serif;color:#000"><svg viewBox="0 0 800 500" width="270" height="169" preserveAspectRatio="xMidYMid slice">'+(window.V22?window.V22.uniq(body):body)+'</svg><br>'+(ch||'')+' '+kk+'</div>'});
  document.body.innerHTML=h+'</div>';document.body.style.background='#fff'})()`),keys);
 await page.waitForTimeout(800);await page.screenshot({path:process.argv[2],fullPage:true});console.log('errs',errs.filter(e=>!/promo/.test(e)).slice(0,5));await b.close()})();
