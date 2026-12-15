const L=require('../../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54,diff:'mid'})});
 for(const kind of ['zy','num']){
  await page.evaluate(k=>{window.__g27ppForce=k;__ev(`go('postgame')`)},kind);
  // 等到門牌信（第 2 封）：送第 1 封
  await page.waitForFunction(()=>{const h=document.querySelectorAll('.pph');return h.length&&!h[0].disabled},null,{timeout:40000});
  let want=await page.evaluate(()=>+document.querySelector('#ppletter').dataset.k);await page.click(`.pph[data-k="${want}"]`);
  await page.waitForFunction(()=>{const L=document.querySelector('#ppletter');return L&&L.querySelector('text')&&document.querySelector('.pph')&&!document.querySelector('.pph').disabled},null,{timeout:40000}).catch(()=>{});
  await page.waitForTimeout(800);
  const info=await page.evaluate(()=>({letter:document.querySelector('#ppletter').textContent.trim(),houses:[...document.querySelectorAll('.pph')].map(b=>b.getAttribute('aria-label')),res:[...document.querySelectorAll('.ppres')].map(x=>x.innerHTML.length)}));
  console.log(kind,JSON.stringify(info));
  await page.screenshot({path:`pp_${kind}.jpg`,type:'jpeg',quality:80})}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
