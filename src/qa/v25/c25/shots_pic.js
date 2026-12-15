// C25：明信片候選圖（繪本內頁 ART99.page、章節背景 sbg/CHBG）截圖
const L=require('../../s7/lib');
const specs=JSON.parse(process.argv[2]);const hero=process.argv[3]||'princess';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',hero,owned:['full'],errs});
 const ev=s=>page.evaluate(x=>__ev(x),s);
 for(const sp of specs){
  const fn=`${hero[0]}_${sp.t}_${sp.k}${sp.p!=null?'_p'+sp.p:''}.png`;
  await ev(`(()=>{let d=document.getElementById('c25pic');if(!d){d=document.createElement('div');d.id='c25pic';d.style.cssText='position:fixed;left:0;top:0;width:800px;height:400px;z-index:99999;background:#fff';document.body.appendChild(d)}
   const sp=${JSON.stringify(sp)};let inner='';
   if(sp.t==='book')inner=ART99.page(sp.k,sp.p);else inner=sbg(sp.k);
   d.innerHTML='<svg viewBox="0 0 800 400" width="800" height="400" preserveAspectRatio="xMidYMax slice">'+inner+'</svg>'})()`);
  await page.waitForTimeout(250);
  const el=await page.$('#c25pic');await el.screenshot({path:'pics/'+fn});
 }
 console.error(JSON.stringify(errs.filter(e=>!/promo/.test(e)).slice(0,5)));
 await ctx.close();await b.close()})();
