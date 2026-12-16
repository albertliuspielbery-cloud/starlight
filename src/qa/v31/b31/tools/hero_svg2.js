// 藝術節衣服：node tools/hero_svg2.js
const L=require('../../../s7/lib.js');const fs=require('fs');const O='/home/claude/w/s7_b31/qa/v31/b31/tmp/';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 const r=await page.evaluate(()=>__ev(`(()=>{const o={};const lk=Object.assign({},S.look,{prop:'',pet:'',neck:'',head:''});
  o.pc=princess(Object.assign({},lk,{dress:'cond31'}));o.pd=princess(Object.assign({},lk,{dress:'dance31'}));
  o.bc=boySVG({dress:'b_cond31'});o.bd=boySVG({dress:'b_dance31'});
  BFIT.b_gym31=Object.assign({},BFIT.b_gym31,{k:'tee',shorts:1});o.bg=boySVG({dress:'b_gym31'});return o})()`));
 for(const k in r)fs.writeFileSync(O+'h2_'+k+'.svg',r[k].replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
 console.log(Object.keys(r).map(k=>k+':'+r[k].length).join(' '),errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4));await b.close()})();
