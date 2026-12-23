// 29 本封面大圖總覽
const L=require('/home/claude/w/s7_b31/qa/s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const H=process.env.HERO||'princess';
 const {page}=await L.open(b,{ver:'app',owned:['full'],hero:H,errs,vp:{width:1180,height:820},save:L.save40(H,{chDone:70,ch:69,progs:Array(70).fill(10),wallet:300}),v2:{gateTour:1}});
 page.on('console',m=>/cover|33/.test(m.text())&&console.log(m.text()));
 await page.waitForTimeout(800);if(!await page.evaluate(()=>typeof window.__ev==='function'&&!window.__n33b1err)){console.log('FAIL 遊戲沒有載入（__ev不在）或 n33b1 出錯');await b.close();process.exit(1)}
 await page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());__ev("show('storyhouse')")});await page.waitForTimeout(2000);console.log(await page.evaluate(()=>__ev('S.screen')+' '+document.querySelectorAll('.bk33').length+' '+(window.__n33b1err||'')));
 await page.setViewportSize({width:1500,height:1750});await page.waitForTimeout(600);await page.evaluate(()=>{const g=document.querySelector('.bk33g');g.style.cssText='position:fixed;inset:0;z-index:99999;background:#3A2A5A;width:1500px;max-width:none;grid-template-columns:repeat(7,1fr);padding:16px;overflow:auto;gap:16px'});await page.waitForTimeout(3500);
 await page.screenshot({path:'/tmp/g33/covers.jpg',type:'jpeg',quality:88});console.log(await page.evaluate(()=>[document.querySelectorAll('.bk33 img').length,document.querySelectorAll('.bk33').length].join('/')),errs.filter(e=>!/promo|ERR_/.test(e)).slice(0,3));await b.close()})();
