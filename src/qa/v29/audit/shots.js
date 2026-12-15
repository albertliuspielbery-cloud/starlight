// 2.9 盤點：每個小遊戲進去、按開始後各拍兩張（2026-12-05 星光工作室）
const L=require('../../store27/lib');
const G=(process.env.G||'dance,idolstage,eact,cashier,rocket26,floatsink,fossil26,recyclesort,postgame,chef5,vine6,photo8,bike8,puzzle9,craft23,bath24,pethouse,room,farm,piggy5,r99stage,coloring').split(',');
(async()=>{const b=await L.chromium.launch();
 const p=await L.open(b,{dev:'ipad',v2:{gateTour:1,parkTour:1},save:L.save55('princess',{})});
 await L.ev(p,`(()=>{try{S.lite=false;document.body.classList.remove('lite')}catch(e){}})()`);
 for(const g of G){p.errs.length=0;await L.clean(p);
  try{await L.ev(p,`(()=>{S.from='park';go('${g}')})()`)}catch(e){console.log(g,'go err',e.message)}
  await p.waitForTimeout(2200);
  await p.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await p.waitForTimeout(500);
  await p.screenshot({path:`${__dirname}/${g}_a.jpg`,type:'jpeg',quality:45});
  await p.evaluate(()=>{const bs=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&/開始|出發|玩|GO|好/.test(x.textContent));bs.length&&bs[0].click()});
  await p.waitForTimeout(2500);
  await p.screenshot({path:`${__dirname}/${g}_b.jpg`,type:'jpeg',quality:45});
  console.log(g,await L.ev(p,'S.screen'),p.errs.slice(0,2).join(' | '))}
 await b.close()})();
