// 第十二季商店衣服／頭飾：在 App 裡畫公主／王子（S66.hook 之後）→ shots/h32b_*.svg
const L=require('../../../s7/lib.js');const fs=require('fs');const O=__dirname+'/../shots/';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 const r=await page.evaluate(()=>__ev(`(()=>{window.S66.hook();const o={};const lk=Object.assign({},S.look,{prop:'',pet:'',neck:'',head:''});
  o.pd=princess(Object.assign({},lk,{dress:'dcoat32',clip:'clip32'}));o.pr=princess(Object.assign({},lk,{dress:'run32',head:'mask32'}));
  o.bd=boySVG({dress:'b_dcoat32',clip:'b_badge32'});o.br=boySVG({dress:'b_run32',head:'mask32'});
  o.pm=princess(Object.assign({},lk,{dress:'coat32',prop:'mag32'}));o.bm=boySVG({dress:'b_coat32',prop:'mag32'});o.bj=boySVG({dress:'b_pj32'});o.pj=princess(Object.assign({},lk,{dress:'pj32'}));o.old=princess(Object.assign({},lk,{dress:'pajama'}));return JSON.stringify(o)})()`));
 const o=JSON.parse(r);for(const k in o)fs.writeFileSync(O+'h32b_'+k+'.svg',o[k].indexOf('xmlns=')>0?o[k]:o[k].replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
 console.log(Object.keys(o).map(k=>k+':'+o[k].length).join(' '),errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4));await b.close()})();
