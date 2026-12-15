// 答案卡圖示樣張：n29f 新畫的圖示排成總表；也檢查每個圖示都畫得出來（有 <svg、沒有出錯）
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:1180,height:820},save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)})});
 const miss=JSON.parse(fs.readFileSync(__dirname+'/emo_missing.json','utf8')).map(x=>x.e).filter(e=>!/^(#|c:)/.test(e));
 const info=await page.evaluate(m=>__ev(`(()=>{const I=window.__w29icons||{};const M=${JSON.stringify(m)};const bad=[],still=[];
  (I.keys||[]).forEach(k=>{const s=ICONART[k];if(!s||!/<svg/.test(s))bad.push(k)});
  M.forEach(e=>{const s=art(e);if(!/<svg/.test(s))still.push(e)});
  return JSON.stringify({n:(I.keys||[]).length,added:(I.added||[]).length,kept:I.kept,bad,still})})()`),miss);
 console.log(info);
 const keys=JSON.parse(info);const list=(await page.evaluate(()=>__ev('JSON.stringify(window.__w29icons.keys)')));const K=JSON.parse(list).filter(k=>!/^[0-9]️⃣$/.test(k)||/^[467]/.test(k));
 const per=Math.ceil(K.length/2);
 for(let p=0;p<2;p++){const part=K.slice(p*per,(p+1)*per);
  await page.evaluate(([part,p])=>__ev(`(()=>{const old=document.getElementById('isheet');if(old)old.remove();const d=document.createElement('div');d.id='isheet';
   d.innerHTML='<h1>W29 答案卡新圖示（'+(${p}+1)+'/2）2026-12-05 星光工作室 Starlight Studio</h1><div class="g">'+${JSON.stringify(part)}.map(k=>'<div class="c"><div class="i">'+ICONART[k]+'</div><span>'+k+'</span></div>').join('')+'</div>';document.body.appendChild(d);
   if(!document.getElementById('isheetcss')){const st=document.createElement('style');st.id='isheetcss';st.textContent='#isheet{position:fixed;inset:0;z-index:9999;background:#FFF8EE;padding:8px 12px;overflow:hidden;color:#3A2A6A}#isheet h1{font-size:15px;margin:0 0 4px}#isheet .g{display:grid;grid-template-columns:repeat(12,1fr);gap:4px}#isheet .c{background:#fff;border-radius:10px;text-align:center;padding:2px}#isheet .i{height:64px;display:flex;justify-content:center}#isheet .i svg{height:64px;width:64px}#isheet span{font-size:13px;font-family:"Apple Color Emoji","Noto Color Emoji",sans-serif;opacity:.6}';document.head.appendChild(st)}})()`),[part,p]);
  await page.waitForTimeout(500);await page.screenshot({path:`icons_w29_${p+1}.jpg`,type:'jpeg',quality:85})}
 console.log('errs',errs.filter(e=>!/promo|TUNNEL/.test(e)));await b.close()})();
