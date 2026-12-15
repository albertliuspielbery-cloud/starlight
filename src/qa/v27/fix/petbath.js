// 2.7 寵物洗澡空白重現：每隻寵物點進去看有沒有畫面、有沒有錯誤
const L=require('../../store27/lib');
(async()=>{const b=await L.chromium.launch();
 const p=await L.open(b,{dev:'iphone',save:L.save55('princess',{})});
 const pets=await L.ev(p,`JSON.stringify(ITEMS.filter(x=>x.slot==='pet').map(x=>x.id))`).then(JSON.parse);
 console.log('pets',pets.length,pets.join(','));
 await L.ev(p,`(()=>{${JSON.stringify(pets)}.forEach(id=>{if(!S.owned.includes(id))S.owned.push(id)})})()`);
 const bad=[];
 for(const id of (process.env.PETS?process.env.PETS.split(','):pets)){p.errs.length=0;await L.clean(p);
  await L.ev(p,`(()=>{S.look.pet='${id}';S.from='park';go('bath24')})()`);await p.waitForTimeout(900);
  await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});
  await p.evaluate(()=>{const b=[...document.querySelectorAll('.bt24opt')].find(x=>x.dataset.k==='pet');b&&b.click()});await p.waitForTimeout(300);
  await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/開始/.test(x.textContent));b&&b.click()});await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>{const st=document.querySelector('#bt24stage');const r=st?st.getBoundingClientRect():null;return {svg:st?st.innerHTML.length:0,h:r?Math.round(r.height):0,vis:st?getComputedStyle(st).display+'/'+getComputedStyle(st).visibility:'',G:!!(window.__BT24&&window.__BT24.G()),mode:window.__BT24&&window.__BT24.G()?window.__BT24.G().mode:''}});
  if(id==='unicorn'||id==='camel9')await p.screenshot({path:__dirname+'/pet_'+id+'.jpg',type:'jpeg',quality:60});console.log(id,JSON.stringify(r));
  if(r.svg<500||r.h<100||p.errs.length){bad.push(id);console.log('BAD',id,JSON.stringify(r),p.errs.slice(0,3))}}
 console.log('bad',bad.length,bad.join(','));await b.close()})();
