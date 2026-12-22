// 小博士白袍、星星睡衣、放大鏡：在 App 裡畫公主／王子（S66.hook 之後）→ shots/h32_*.svg
const L=require('../../../s7/lib.js');const fs=require('fs');const O=__dirname+'/../shots/';
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
 const r=await page.evaluate(()=>__ev(`(()=>{const ok=window.S66&&S66.hook&&S66.hook();const o={ok:String(ok)};const lk=Object.assign({},S.look,{prop:'',pet:'',neck:'',head:''});
  const add=(s,p)=>s.replace(/<\\/svg>\\s*$/,p+'</svg>');
  o.pc=add(princess(Object.assign({},lk,{dress:'coat32'})),S66.PROP.mag32);o.pp=princess(Object.assign({},lk,{dress:'pj32'}));
  o.bc=add(boySVG({dress:'b_coat32'}),S66.PROP.b_mag32);o.bp=boySVG({dress:'b_pj32'});o.mag=S66.ICON.mag32;return JSON.stringify(o)})()`));
 const o=JSON.parse(r);for(const k in o)if(k!=='ok')fs.writeFileSync(O+'h32_'+k+'.svg',o[k].replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
 console.log('hook',o.ok,Object.keys(o).map(k=>k+':'+o[k].length).join(' '),errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4));await b.close()})();
