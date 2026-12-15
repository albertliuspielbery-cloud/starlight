const L=require('../../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54,look:{dress:'basic',pet:'puppy'}})});
 for(const sc of ['pethouse','room','world','park','wardrobe']){
  await page.evaluate(sc=>__ev(`(document.querySelectorAll('.overlay').forEach(o=>o.remove()),go('${sc}'))`),sc);await page.waitForTimeout(1500);
  await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
  const r=await page.evaluate(()=>{const out=[];document.querySelectorAll('svg').forEach(s=>{if(!/pbbody|pbwag|x91d/.test(s.outerHTML.slice(0,400))&&!s.classList.contains('x91d'))return;
    const chain=[];let e=s;for(let i=0;i<5&&e;i++){const a=getComputedStyle(e).animationName;chain.push((e.id||e.className.baseVal||e.className||e.tagName)+':'+a);e=e.parentElement}
    const inner=[...s.querySelectorAll('*')].map(x=>[x.getAttribute('class'),getComputedStyle(x).animationName]).filter(x=>x[1]!=='none').map(x=>x.join(':'));
    out.push({chain,inner:[...new Set(inner)]})});return out});
  console.log(sc,JSON.stringify(r).slice(0,900))}
 await b.close()})();
