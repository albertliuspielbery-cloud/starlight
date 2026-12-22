// 房間：把第十二季房間佈置放進真的房間畫面（S66.roomPlace 預設位置）→ /tmp/rm32_<TAG>.jpg
const L=require('../../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:+(process.env.W||1180),height:+(process.env.H||820)}});
 await page.evaluate(()=>__ev("go('room')"));await page.waitForTimeout(900);
 const r=await page.evaluate(()=>{const s=document.querySelector('.rscene2 svg.bg');if(!s)return 'nosvg';s.insertAdjacentHTML('beforeend',['ruler32','lamp32','cloud32','sensebox32'].map(k=>S66.roomPlace(k)).join(''));return s.getAttribute('viewBox')+' '+s.querySelectorAll('.h32rm').length+' '+[...document.querySelectorAll('.s11rm')].map(e=>e.getAttribute('class').split(' ').pop()+'@'+e.getAttribute('x')+','+e.getAttribute('y')).join(' ')});
 console.log(r);await page.waitForTimeout(300);await page.screenshot({path:'/tmp/rm32_'+(process.env.TAG||'i')+'.jpg',type:'jpeg',quality:75});console.log(errs.filter(e=>!/promo|Failed to load/.test(e)).slice(0,4));await b.close()})();
