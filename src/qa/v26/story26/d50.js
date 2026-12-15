// 第 50 章大冒險關：第 1 步畫面（她的房間）＋找危險（她的房間，危險點對位）
const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const errs=[];const vp=process.argv[2]==='iphone'?{width:390,height:844}:{width:1180,height:820};
 const progs=Array(55).fill(10);progs[49]=9;
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,vp,save:L.save40('princess',{chDone:49,ch:49,progs,wallet:500,tutWard:1,room:{wall:'mint',bed:'star',rug:'heart',curtain:'lace',lamp:'flower'}})});
 const ev=s=>page.evaluate(x=>__ev(x),s);
 await ev(`(()=>{setCh(49);go('map','quiet')})()`);await page.waitForTimeout(1500);await ev('startLevel(9)');await page.waitForTimeout(2500);
 await page.evaluate(()=>{const o=document.querySelector('.stage .overlay .btn');if(o)o.click()});await page.waitForTimeout(1500);
 await page.screenshot({path:'d50_step1'+(vp.width<500?'_ph':'')+'.jpg',type:'jpeg',quality:70});
 await ev(`(()=>{const h=document.createElement('div');h.id='t50';h.style.cssText='position:fixed;inset:20px;z-index:9999;background:#fff;border-radius:16px;padding:10px';document.body.appendChild(h);const box=document.createElement('div');h.appendChild(box);
  window.__m50=__danger8.mount(box,'home50r',{hard:true});__m50.fit(${vp.width-60},${vp.height-60},0)})()`);
 await page.waitForTimeout(800);
 // 點兩個危險點（用它的點擊圈中心）
 for(const id of ['strip','chair']){await page.evaluate(id=>{const c=document.querySelector(`#t50 .d8hit[data-id="${id}"]`);c.dispatchEvent(new MouseEvent('click',{bubbles:true}))},id);await page.waitForTimeout(1400)}
 await page.screenshot({path:'d50_danger'+(vp.width<500?'_ph':'')+'.jpg',type:'jpeg',quality:70});
 console.log('act',await ev(`__m50.act.map(x=>x.id+'@'+x.x+','+x.y).join(' ')`),'fixed',await ev(`[...__m50.fixed].join(',')`));
 console.log('errs',errs.filter(e=>!/promo|favicon/.test(e)));await ctx.close();await b.close()})();
