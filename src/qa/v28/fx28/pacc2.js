const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs});
console.log(await page.evaluate(()=>__ev(`(()=>{const pets=ITEMS.filter(i=>i.slot==='pet').map(i=>i.id);const out=[];const box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;width:200px;height:184px';document.body.appendChild(box);
 const r=(k,a,nf)=>{FX8.nofol=nf;box.innerHTML=petSVG(k,a,'style="width:200px;height:184px"');const g=box.querySelector('.fx8pa');const q=g.getBoundingClientRect();return [q.x,q.y,q.width,q.height].map(v=>Math.round(v))};
 for(const k of pets)for(const a of ['pcrown','phat','pbow']){const A=r(k,a,1),B=r(k,a,0);const d=Math.max(...A.map((v,i)=>Math.abs(v-B[i])));if(d>1)out.push(k+'/'+a+' '+A+' vs '+B)}
 FX8.nofol=0;box.remove();return 'diffs: '+out.length+'\\n'+out.join('\\n')})()`)));
console.log(errs.filter(e=>!/promo/.test(e)).slice(0,5));await b.close()})();
