// 家長專區 → 遊戲設定 → 寶石和存錢小豬：大寶石版的說明（A31 審查修正 D）
const R=require('./r2lib.js');const out=(...a)=>console.log(...a);
(async()=>{const b=await R.L.chromium.launch();let bad=0;
for(const cd of [65,20]){const g=await R.open(b,{save:R.L.save40('princess',{chDone:cd,ch:Math.min(cd,64),progs:Array(cd).fill(10).concat(Array(65-cd).fill(0)),wallet:300})});
 await g.W(2500);await g.ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('title')`);await g.W(2500);await g.ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove());parentPanel()`);await g.W(1200);
 await g.ev(`(()=>{const e=[...document.querySelectorAll('.overlay .hrow[data-k="set"]')].pop();if(e)e.click()})()`);await g.W(1200);
 await g.ev(`(()=>{const e=[...document.querySelectorAll('.overlay [data-c="gem"]')].pop();if(e)e.click()})()`);await g.W(1500);
 const t=await g.ev(`(([...document.querySelectorAll('.overlay')].pop()||{}).innerText||'').replace(/\\s+/g,' ')`);const k=Math.max(0,t.indexOf('存錢小豬開關')-260);const seg=t.slice(k,k+330);
 const good=cd>=31?/咚咚肚子裡有/.test(t)&&/大寶石/.test(seg):/滿 20 顆變成 1 顆大寶石/.test(t);const old=/1 元＝1 顆寶石|存夠了由您確認換大獎/.test(t);
 if(!good||old)bad++;out(good&&!old?'  ✓':'  ✗',`chDone ${cd}：${seg}`);await g.shot('parent_gem31_'+cd);await g.ctx.close()}
out(bad?`有 ${bad} 項沒過`:'全部通過');await b.close()})();
