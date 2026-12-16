// 故事事件（ST31）新台詞、場景；小羊駝沒有多餘的「,」
const L=require('../../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
 const r=await page.evaluate(()=>__ev(`(()=>{const o={};o.list=ST31.list();const d=document.createElement('div');d.innerHTML=ART31.friend('alpaca61','stand')+(window.G25BODY&&G25BODY.alpaca61?G25BODY.alpaca61('stand'):'')+(window.G25PC&&G25PC[61]?G25PC[61]():'');o.txt=JSON.stringify(d.textContent.replace(/\\s+/g,''));
  o.an=(()=>{const e=document.createElement('div');e.innerHTML=String(AN.alpaca61||'');return JSON.stringify(e.textContent.replace(/\\s+/g,''))})();return JSON.stringify(o)})()`));
 const o=JSON.parse(r);Object.keys(o.list).forEach(c=>console.log(c,o.list[c].join(' / ')));console.log('alpaca text',o.txt,'AN',o.an);
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource|ERR_TUNNEL/.test(e))));await b.close()})();
