const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)}),v2:{parkTour:1}});
 for(const g of ['chef5','fossil26','piggy5','puzzle9','eact','craft23']){
  await page.evaluate(g=>__ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('${g}')})()`),g);await page.waitForTimeout(2000);
  console.log(g,await page.evaluate(()=>{const sc=document.querySelector('#screen');const out=[];const walk=(e,d)=>{if(d>2)return;[...e.children].forEach(c=>{const r=c.getBoundingClientRect();out.push('  '.repeat(d)+c.tagName+'.'+String(c.className.baseVal!=null?c.className.baseVal:c.className).slice(0,50)+(c.id?'#'+c.id:'')+' '+[r.x,r.y,r.width,r.height].map(Math.round).join(',')+' bg='+getComputedStyle(c).backgroundImage.slice(0,40));if(c.tagName!=='svg')walk(c,d+1)})};walk(sc,0);return out.slice(0,25).join('\n')}))}
 console.log('errs',errs.filter(e=>!/promo/.test(e)));await b.close()})();
