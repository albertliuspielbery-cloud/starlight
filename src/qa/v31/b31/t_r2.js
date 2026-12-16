// 第二階段整合檢查：小客人、明信片、故事事件、故事屋、房間佈置、蜜蜂換的格子（BIG31 用假的）、收藏櫃沙包
const L=require('../../s7/lib.js');const O='/home/claude/w/s7_b31/qa/v31/b31/shots/';
(async()=>{const b=await L.chromium.launch();const errs=[];const sv=L.save40('princess',{chDone:60,ch:59,progs:Array(60).fill(10)});const {page}=await L.open(b,{ver:'app',owned:['full'],save:sv,errs});
 const r=await page.evaluate(()=>__ev(`(()=>{const o={};const D=window.__v25data;o.v25=[61,62,63,64,65].map(c=>D.ch[c]&&D.ch[c].who+':'+D.ch[c].gift).join(' ');
  o.pc=[61,62,63,64,65].map(c=>(G25PC[c]()||'').length).join(',');o.art=['rm31_bells','cr31_shaker','col31_63','bt31_sponge','rm31_poster'].map(k=>(G25ART[k]()||'').length).join(',');
  o.items=G25.ITEMS.filter(x=>/31_/.test(x.id)).map(x=>x.id).join(',');o.st=Object.keys((window.ST26||{}).NEW||{}).filter(k=>+k>=60).join(',');
  o.books=STORYBOOK.filter(x=>x&&x.s31).map(x=>x.id+':'+x.p.length).join(',');o.col=!!(window.COL25&&COL25.PICS.some(q=>q.id==='col31_63'));
  o.cr=!!(__H23&&__H23.art.CR.shaker31);o.room=typeof S61.roomPlace+','+typeof S61.tr31Board+','+S61.roomPlace('drum31').length;o.round=typeof ROUND31+':'+ROUND31.body('lion','wave').length;
  o.an=['alpaca61','owl65','owl_teacher','hamster31'].map(k=>(AN[k]||'').length).join(',');return o})()`));
 console.log(JSON.stringify(r));
 // 明信片截圖
 await page.evaluate(()=>{const d=document.createElement('div');d.id='pcx';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:6px';d.innerHTML=[61,62,63,64,65].map(c=>'<div>'+G25PC[c]()+'</div>').join('')+'<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">'+['rm31_bells','cr31_shaker','col31_63','bt31_sponge','rm31_poster'].map(k=>'<span style="width:100px;height:100px;display:inline-block">'+G25ART[k](100)+'</span>').join('')+'</div>';document.body.appendChild(d);d.querySelectorAll('svg.g25pc').forEach(s=>s.style.width='100%')});
 await page.waitForTimeout(800);await page.screenshot({path:O+'r2_postcards.jpg',type:'jpeg',quality:75});await page.evaluate(()=>document.getElementById('pcx').remove());
 // 寵物小屋：假的 BIG31（只為了測格子出現、點了呼叫 buy）
 await page.evaluate(()=>__ev(`(()=>{window.BIG31={n:()=>3,art:s=>'<svg viewBox="0 0 20 20"><path d="M10 1 L19 8 L10 19 L1 8Z" fill="#7EC6F0"/></svg>',buy:(id,o)=>{window.__buyCalled=id}};go('pethouse')})()`));
 await page.waitForTimeout(2200);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 const t=await page.evaluate(()=>{const b=document.querySelector('.p31bee');if(b)b.click();return {tile:!!b,buy:window.__buyCalled||''}});console.log(JSON.stringify(t));
 await page.waitForTimeout(400);await page.screenshot({path:O+'r2_pethouse_bee.jpg',type:'jpeg',quality:75});
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
