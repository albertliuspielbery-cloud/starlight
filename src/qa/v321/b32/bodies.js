// 全部動物：頭（AN）和圓潤全身並排
const L=require('/home/claude/w/s7_b31/qa/s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1500,height:1000},save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),wallet:300}),v2:{gateTour:1}});
 await page.evaluate(()=>{const html=__ev(`(function(){const ks=Object.keys(AN).filter(k=>!/tree55.|didi51p/.test(k));return ks.map(k=>'<div style="width:122px;height:112px;display:inline-block;font:11px sans-serif;color:#222;background:#EAF4FF;margin:1px;overflow:hidden"><div style="display:flex;height:90px"><div style="width:50px">'+animal(k)+'</div><div style="width:70px">'+(window.roundBody(k)||'—')+'</div></div>'+k+'</div>').join('')})()`);
  const d=document.createElement('div');d.id='zz';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;overflow:auto';d.innerHTML=html;document.body.appendChild(d);d.querySelectorAll('svg').forEach(s=>{s.style.width='100%';s.style.height='90px';s.style.overflow='visible'})});
 await page.waitForTimeout(800);await page.screenshot({path:'/tmp/g33/bodies.jpg',type:'jpeg',quality:88});console.log(errs.filter(e=>!/promo|ERR_/.test(e)).slice(0,3));await b.close()})();
