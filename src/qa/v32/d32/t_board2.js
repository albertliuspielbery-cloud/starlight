// 小修樣張：無尾熊、空手的浣熊（地球儀）
const L=require('../../s7/lib.js');const path=require('path');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],vp:{width:1180,height:300},save:L.save40('princess',{chDone:65,progs:Array(65).fill(10)}),errs});
 await page.evaluate(()=>__ev(`(()=>{const G=__GL32;const f=(s,l)=>'<figure style="margin:0;width:150px;text-align:center"><div style="width:150px;height:150px;background:#FFFDF6;border-radius:14px">'+String(s).replace('<svg','<svg style="width:100%;height:100%"')+'</div><figcaption style="font-size:15px;color:#3A2A55">'+l+'</figcaption></figure>';
  const k=G.ANI.find(a=>a.id==='koala'),r=G.ANI.find(a=>a.id==='raccoon');
  document.body.insertAdjacentHTML('beforeend','<div style="position:fixed;inset:0;z-index:9999;background:#F4EEFF;padding:12px;display:flex;gap:12px;flex-wrap:wrap;align-content:flex-start"><h3 style="width:100%;margin:0;color:#5A3E9A">地球儀小修：加無尾熊（B32 呼呼）、浣熊改空手</h3>'+f(G.body('koala32','stand'),'無尾熊（問的時候）')+f(G.body('koala32','wave'),'無尾熊（到家開心）')+f(G.sticker(k),'無尾熊貼紙')+f(G.body('raccoon62','stand'),'浣熊（沒拿沙鈴）')+f(G.body('raccoon62','wave'),'浣熊揮手（空手）')+f(G.sticker(r),'浣熊貼紙')+'</div>')})()`));
 await page.waitForTimeout(500);await page.screenshot({path:path.join(__dirname,'board_fix.jpg'),type:'jpeg',quality:85});
 console.log('n',await page.evaluate(()=>__ev('__GL32.ANI.length')));await ctx.close();console.log(errs.filter(e=>!/promo|TUNNEL/.test(e)));await b.close()})();
