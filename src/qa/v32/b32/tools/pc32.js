// 第 66～70 章小客人明信片（G25PC）在 App 裡畫 → shots/pc32_<ch>.svg
const L=require('../../../s7/lib.js');const fs=require('fs');const O=__dirname+'/../shots/';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 await page.waitForTimeout(800);const r=await page.evaluate(()=>{const o={};[66,67,68,69,70].forEach(c=>{try{o[c]=window.G25PC&&G25PC[c]?G25PC[c]():''}catch(e){o[c]='ERR '+e}});return o});
 for(const c in r){let s=r[c];if(s.indexOf('<svg')<0){console.log(c,s.slice(0,80));continue}if(s.indexOf('xmlns=')<0)s=s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');fs.writeFileSync(O+'pc32_'+c+'.svg',s)}
 console.log(Object.keys(r).map(c=>c+':'+r[c].length).join(' '),errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4));await b.close()})();
