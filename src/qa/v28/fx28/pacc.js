const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs});
console.log(await page.evaluate(()=>__ev(`(()=>{const pets=ITEMS.filter(i=>i.slot==='pet').map(i=>i.id);const out=[];const box=document.createElement('div');document.body.appendChild(box);
 for(const k of pets)for(const a of ['pcrown','pstar']){box.innerHTML=petSVG(k,a,'');const g=box.querySelector('.fx8pa');const sv=box.querySelector('svg');
  const anc=[];let p=g&&g.parentElement;while(p&&p!==sv){const c=p.getAttribute('class')||'';if(/p8-|nod|g7hd|pbhead|p8bob|p8mir/.test(c))anc.push(c.split(' ').filter(x=>/p8-|nod|g7hd|pbhead/.test(x)).join('+'));p=p.parentElement}
  out.push(k+'/'+a+': '+(g?anc.filter(Boolean).join('<')||'-':'NOFX')+' '+(sv.getAttribute('class')||'').split(' ').filter(c=>/p8/.test(c)).join(' '))}
 box.remove();return out.join('\\n')})()`)));
console.log(errs.filter(e=>!/promo/.test(e)).slice(0,5));await b.close()})();
