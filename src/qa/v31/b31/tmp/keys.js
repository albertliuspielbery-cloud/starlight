const L=require('../../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 const r=await page.evaluate(()=>__ev(`(()=>{const an=Object.keys(AN);const gb=Object.keys(window.G25BODY||{});return {an:an.length,miss:an.filter(k=>!gb.includes(k)).join(','),gb:gb.length,st:typeof ST26,books:(window.__books31||{}).ids,v25:Object.keys((window.__v25data||{}).ch||{}).slice(-6).join(','),cr:!!(window.__H23&&__H23.art&&__H23.art.CR&&__H23.art.CR.shaker31)}})()`));
 console.log(JSON.stringify(r));console.log(errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,6).join('\n'));await b.close()})();
