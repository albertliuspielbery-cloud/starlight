// 公主、王子穿小學運動服＋黃色通學帽（存 SVG 給樣張用）：node tools/hero_svg.js
const L=require('../../../s7/lib.js');const fs=require('fs');const O='/home/claude/w/s7_b31/qa/v31/b31/tmp/';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 const r=await page.evaluate(()=>__ev(`(()=>{const o={};const lk=Object.assign({},S.look,{prop:'',pet:'',neck:''});
  o.g1=princess(Object.assign({},lk,{dress:'gym31',head:'cap31'}));o.g0=princess(Object.assign({},lk,{dress:'gym31',head:''}));
  o.b1=boySVG({dress:'b_gym31',head:'cap31'});o.b0=boySVG({dress:'b_gym31'});return o})()`));
 for(const k in r)fs.writeFileSync(O+'hero_'+k+'.svg',r[k].replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
 console.log(Object.keys(r).map(k=>k+':'+r[k].length).join(' '),errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4));await b.close()})();
