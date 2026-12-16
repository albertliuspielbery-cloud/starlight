// 拿公主、王子的 SVG（看衣服座標）：node probe_hero.js
const L=require('../../../s7/lib.js');const fs=require('fs');const O='/home/claude/w/s7_b31/qa/v31/b31/tmp/';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 const r=await page.evaluate(()=>__ev(`(()=>{const o={};o.p1=princess({dress:'explorer9',head:'explorerhat9',hair:S.look.hair,pet:''});o.p0=princess(Object.assign({},S.look,{dress:'basic'}));
  o.b1=boySVG({dress:'b_explorer9'});o.b0=boySVG({dress:'b_basic'});o.D=JSON.stringify(DRESS.basic);o.B=JSON.stringify(BFIT.b_basic);o.look=JSON.stringify(S.look);return o})()`));
 for(const k of ['p1','p0','b1','b0'])fs.writeFileSync(O+k+'.svg',r[k].replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
 console.log(r.D,r.B,r.look);console.log(errs.slice(0,4).join('\n'));await b.close()})();
