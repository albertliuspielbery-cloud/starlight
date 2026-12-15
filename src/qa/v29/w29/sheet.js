// 樣張總表：媽媽、保育員阿森（新舊對照）、字卡收集品、描描寫寫選單卡
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
 await page.evaluate(()=>__ev(`(()=>{const A=window.W29ART,W=window.__w29;const cell=(t,s,w)=>'<div class="c" style="width:'+(w||170)+'px"><div class="p">'+s+'</div><b>'+t+'</b></div>';
  let h='<div id="sheet"><h1>W29 樣張　2026-12-05 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）</h1><h2>第 33 章故事小段：媽媽（新畫，圓潤全身）</h2><div class="r">'+cell('媽媽 站著',A.momSVG('stand'))+cell('媽媽 揮手',A.momSVG('wave'))+cell('媽媽 頭像',A.momHead())+cell('旁邊比大小：主角',princess(S.look))+'</div>';
  h+='<h2>第 44 章保育員阿森：舊（故事小段退回一般黑熊）→ 新（帽子、制服、名牌）</h2><div class="r">'+cell('舊：一般黑熊',G25BODY.blackbear('stand'))+cell('新：阿森 站著',G25BODY.keeper44('stand'))+cell('新：阿森 揮手',G25BODY.keeper44('wave'))+cell('關卡原本的頭',animal('keeper44'))+'</div>';
  h+='<h2>描描寫寫：字卡收集品（KEEP29 cat write）</h2><div class="r">'+['ㄅ','ㄚ','ㄧ','ㄡ','A','G','h','s'].map(c=>cell(c,W.cardSVG(c),110)).join('')+'</div></div>';
  const d=document.createElement('div');d.innerHTML=h;document.body.appendChild(d.firstChild);
  const st=document.createElement('style');st.textContent='#sheet{position:fixed;inset:0;z-index:9999;background:#FFF8EE;padding:14px 20px;overflow:auto;font-family:inherit;color:#3A2A6A}#sheet h1{font-size:18px;margin:0 0 6px}#sheet h2{font-size:16px;margin:10px 0 4px;color:#7A5CE0}#sheet .r{display:flex;gap:12px;flex-wrap:wrap}#sheet .c{background:#fff;border-radius:14px;padding:6px;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.08)}#sheet .p{height:150px;display:flex;align-items:center;justify-content:center}#sheet .p svg{height:100%;width:auto;max-width:100%}#sheet b{font-size:14px;font-weight:400}';document.head.appendChild(st)})()`));
 await page.waitForTimeout(600);await page.screenshot({path:'sheet_w29.jpg',type:'jpeg',quality:85});
 console.log('errs',errs.filter(e=>!/promo|TUNNEL/.test(e)));await b.close()})();
