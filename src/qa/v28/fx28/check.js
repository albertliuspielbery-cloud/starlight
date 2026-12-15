// 檢查：關節動作（揮手、跳舞）時配件跟著部位、reduced-motion／lite 停掉、王子、iPhone 換裝間一張
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const res=[];
for(const H of ['princess','prince']){const errs=[];
 const look=H==='prince'?{dress:'b_royal',head:'b_crown',prop:'b_kite',back:'b_dwing',shoe:'b_spaceboot',pet:'unicorn'}:{dress:'royal',head:'crown',prop:'hballoon',back:'fairy',shoe:'glass',ear:'heartear',wrist:'pearlbr',pet:'unicorn',petacc:'pcrown'};
 const {page}=await L.open(b,{ver:'app',hero:H,owned:['full'],errs,save:L.save40(H,{tutWard:1,look})});
 await page.evaluate(()=>__ev(`(()=>{document.body.classList.remove('lite');S.lite=false;go('wardrobe')})()`));await page.waitForTimeout(1500);await L.closeOverlays(page);
 const r=await page.evaluate(()=>__ev(`(()=>{const o={};const sv=document.querySelector('#pv svg[data-fx8h]');o.hero=!!sv;FX8.check();
  const n=RIG.play(sv,'wave',{loops:0,keep:true});o.rig=!!n;if(n){const g=n.querySelector('.fx8-prop');o.propChain=g?[...(function*(e){while(e&&e!==n){if(/rj-/.test(e.getAttribute('class')||''))yield (e.getAttribute('class')||'').replace('rj-j ','');e=e.parentElement}})(g)].join('<'):'none';
   const h=n.querySelector('.fx8-head');o.headChain=h?[...(function*(e){while(e&&e!==n){if(/rj-/.test(e.getAttribute('class')||''))yield (e.getAttribute('class')||'').replace('rj-j ','');e=e.parentElement}})(h)].join('<'):'none';
   o.shoes=[...n.querySelectorAll('.fx8-shoe')].map(s=>(s.closest('.rj-legL')?'L':s.closest('.rj-legR')?'R':'?')).join('');o.on=n.classList.contains('fx8on');o.anim=getComputedStyle(n.querySelector('.fx8sp')||n).animationName;RIG.stop(n)}
  o.ids=(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id).filter(i=>/^fx8m/.test(i));return ids.length+'/'+new Set(ids).size})();
  document.body.classList.add('lite');o.liteAnim=getComputedStyle(document.querySelector('#pv .fx8sp')||document.body).animationName;document.body.classList.remove('lite');
  return o})()`));
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(200);
 r.rmAnim=await page.evaluate(()=>{const e=document.querySelector('#pv .fx8sp');return e?getComputedStyle(e).animationName:'none-el'});
 await page.emulateMedia({reducedMotion:'no-preference'});
 r.errs=errs.filter(e=>!/promo.json/.test(e));res.push(H+' '+JSON.stringify(r));await page.close()}
// iPhone 390×844：換裝間（公主）
{const errs=[];const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,vp:{width:390,height:844},save:L.save40('princess',{tutWard:1,look:{dress:'royal',head:'tiara',prop:'wand',back:'rwings',shoe:'goldshoe',pet:'kitty',petacc:'phat'}})});
 await page.evaluate(()=>__ev(`(()=>{document.body.classList.remove('lite');S.lite=false;go('wardrobe')})()`));await page.waitForTimeout(1800);await L.closeOverlays(page);
 await page.screenshot({path:'iphone_390_wardrobe.jpg',type:'jpeg',quality:82});
 res.push('iphone '+JSON.stringify({on:await page.evaluate(()=>document.querySelectorAll('svg.fx8on').length),errs:errs.filter(e=>!/promo.json/.test(e))}))}
console.log(res.join('\n'));await b.close()})();
