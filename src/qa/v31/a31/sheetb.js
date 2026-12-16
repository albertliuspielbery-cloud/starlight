// 樣張總表（第二階段 b）：小小廚師 4 樣新點心、手作小工坊 5 件新作品、兌換用的暫代圖（A31 2026-12-15）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{vp:{width:1400,height:1000},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
await ev(`go('title')`);await W(800);
await ev(`(()=>{const C=__CH31,M=__CRAFT31,H=__H23;
 const mk={pancake:['pancake','straw','pancake','blue','pancake','honey'],yogurt:['yogurt','straw','granola','yogurt','blue'],jelly:['jr','jo','jy','jg','jb','jp'],palette:['straw','orange','banana','kiwi','blue','grape']};
 const nm={pancake:'鬆餅疊疊樂',yogurt:'水果優格杯',jelly:'彩虹果凍杯',palette:'調色盤水果拼盤（第十一季）'};
 const board=m=>{const o={seq:mk[m],cols:m==='palette'?['jr','jo','jy','jg','jb','jp']:null};return '<svg viewBox="0 0 240 230" style="width:100%;height:100%">'+C.board(m,o,mk[m],true)+'</svg>'};
 const ing=['pancake','honey','yogurt','granola','jr','jo','jy','jg','jb','jp','banana','grape','orange','straw','kiwi','blue','cream'];
 const cr=['guitar31','tambo31','fan31','frog31','flower31'];const crn={guitar31:'紙盒小吉他（第十一季）',tambo31:'紙盤鈴鼓（第十一季）',fan31:'紙扇子',frog31:'摺紙小青蛙',flower31:'毛根小花'};
 const box=(t,inner,w)=>'<div style="background:#fff;border-radius:18px;padding:8px;text-align:center;box-shadow:0 3px 0 #D8C8F8"><div style="width:'+(w||210)+'px;height:'+(w||210)+'px;margin:auto">'+inner+'</div><div style="font:700 17px sans-serif;color:#3A2A6A;margin-top:4px">'+t+'</div></div>';
 const d=document.createElement('div');d.id='sheet';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#F4F0FF;overflow:auto;padding:16px;box-sizing:border-box;font-family:sans-serif';
 d.innerHTML='<h1 style="margin:0 0 4px;color:#3A2A6A;font-size:26px">星光小冒險 3.1 樣張總表（第二階段 b）・2026-12-15・星光工作室 Starlight Studio</h1><p style="margin:0 0 10px;color:#5A4A8A;font-size:16px">小小廚師 4 樣新點心（成品樣子＋選單圖示）、手作小工坊 5 件新作品（示範作品）。都用大寶石換（各 3 顆）。不用刀、不用火：鬆餅、果凍、水果請大人先準備；要剪的時候請大人陪。</p>'
 +'<h2 style="color:#5A3AB0;font-size:20px;margin:8px 0">小小廚師・做好的樣子</h2><div style="display:flex;gap:12px;flex-wrap:wrap">'+Object.keys(mk).map(m=>box(nm[m],board(m),240)).join('')+'</div>'
 +'<h2 style="color:#5A3AB0;font-size:20px;margin:12px 0 8px">小小廚師・選單圖示和材料</h2><div style="display:flex;gap:10px;flex-wrap:wrap">'+Object.keys(mk).map(m=>box(nm[m].replace(/（.*）/,''),C.menuIcon(m),110)).join('')+ing.map(k=>box(({pancake:'鬆餅',honey:'蜂蜜',yogurt:'優格',granola:'穀片',jr:'紅色果凍',jo:'橙色果凍',jy:'黃色果凍',jg:'綠色果凍',jb:'藍色果凍',jp:'紫色果凍',banana:'香蕉',grape:'葡萄',orange:'橘子',straw:'草莓',kiwi:'奇異果',blue:'藍莓',cream:'奶油花'})[k]||k,C.icon(k),70)).join('')+'</div>'
 +'<h2 style="color:#5A3AB0;font-size:20px;margin:12px 0 8px">手作小工坊・示範作品</h2><div style="display:flex;gap:12px;flex-wrap:wrap">'+cr.map(k=>box(crn[k],H.workSVG(M.NEWSAMPLE[k]),220)).join('')+'</div>'
 +'<h2 style="color:#5A3AB0;font-size:20px;margin:12px 0 8px">大寶石兌換・塗色本封面（A31 畫）</h2><div style="display:flex;gap:10px;flex-wrap:wrap">'+['alb31_fest','alb31_home','alb31_pet'].map(id=>box(BIG31.SHOP[id].name,BIG31.SHOP[id].art(),100)).join('')+'</div>';
 document.body.appendChild(d)})()`);
await W(1200);await page.screenshot({path:'shots/sheet_v31b.png',fullPage:true});
const h=await ev(`document.getElementById('sheet').scrollHeight`);console.log('sheet h',h);
if(h>1000){await page.setViewportSize({width:1400,height:Math.min(4000,h+40)});await W(600);await page.screenshot({path:'shots/sheet_v31b.png'})}
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
