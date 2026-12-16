// A31 樣張總表：第十一季 A31 自己畫的圖（退路角色、題型圖、沙包、粉筆畫、房間退路、圖示）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1180,height:820},save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const items=await page.evaluate(()=>__ev(`(()=>{const o=[];const t=window.__s11t,P=window.__s11.PH;
 Object.entries(P.friend).forEach(([k,v])=>o.push(['退路角色 '+k,'<svg viewBox="0 0 100 100">'+v+'</svg>']));
 o.push(['退路小倉鼠 hamster31',P.pet('')]);o.push(['退路 小書桌和課表 desk31',P.room.desk31()]);o.push(['退路 新生名牌 badge31',P.room.badge31()]);
 o.push(['獎狀徽章',S11BADGE()]);o.push(['大地圖第十三段',ICONART['i:s11arc']]);o.push(['跳格子圖示',ICONART['i:hop31']]);
 ['i:s11c61','i:s11c62','i:s11c63','i:s11c64','i:s11c65'].forEach(k=>o.push(['章節圓章 '+k.slice(-2),ICONART[k]]));
 o.push(['拼音小火車 火車頭',t.ENGINE('#FF8FB8','#E05A8A','')]);o.push(['十條',t.ROD()]);o.push(['一塊',t.CUBE()]);o.push(['書包',t.BAGSVG()]);o.push(['時鐘（下課十分鐘）',t.clockSVG(9,0,true)]);
 __HOP31BAG.BAGS.forEach((x,i)=>o.push([x[1],__HOP31BAG.svg(i)]));
 __S11GIFT.GIFTS.forEach(g=>o.push([g[3]+'（'+g[1]+'-'+g[2]+'）',__S11GIFT.svg(g[0])]));
 return o})()`));
await page.setContent(`<html><body style="margin:0;background:#F6F0FF;font-family:sans-serif"><h2 style="margin:10px 16px;color:#5A3AB0">星光小冒險 3.1 第十一季　A31 樣張總表（2026-12-15 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）</h2><div style="display:grid;grid-template-columns:repeat(8,1fr);gap:8px;padding:10px">${items.map(([n,s])=>`<figure style="margin:0;background:#fff;border-radius:12px;padding:6px;text-align:center"><div style="height:110px;display:flex;align-items:center;justify-content:center">${String(s).replace('<svg ','<svg style="max-height:110px;max-width:100%" ')}</div><figcaption style="font-size:12px;color:#3A2A6A">${n}</figcaption></figure>`).join('')}</div></body></html>`);
await page.waitForTimeout(500);await page.screenshot({path:'shots/a31_sheet.png',fullPage:true});console.log('items',items.length);await b.close()})();
