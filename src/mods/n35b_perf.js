/* ================= 3.3（7.3.1）整體效能（n35b_perf.js） =================
 * 2026-12-25 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室。
 * Albert 12/25 17:00：畫質維持下，整體效能優化。只改「怎麼算、什麼時候算」，畫面不變。其他幾項改在原本的檔案：
 *  - 開機首頁重畫 6 次 → 2 次（m7c、m8sc、m8tc、n30a1 不各自畫，等 n31a1 畫一次；補發獎品在這裡全部做完）
 *  - 任何元素換 class 就整頁重算樣式（n28f_petreact 的 [class*="p8x-"] *）→ 只算自己
 *  - 選擇器 :is(甲,乙) 攤開（tools/cssopt.py，建置時做）
 *  - 大地圖離畫面遠的段先收起來（n34z2_a33world 的 cull）
 *  - 寵物轉頭每 45ms 量一次位置（n28a_petrig）
 *  - 每 4、5 個畫面就有的 body:has(.win9card) *（n32j3_window）→ body.w9on
 * 這個檔：變暗的底只畫到螢幕邊；窗外風景卡的 body class。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
// 變暗的底要往外蓋多少：量對話框到螢幕邊的距離（多留 24px）；轉向或改大小就退回預設 60vmax 再重量
const dim=e=>{if(!e||!e.isConnected)return;const r=e.getBoundingClientRect();if(!r.width)return;
 const m=Math.max(r.left,r.top,innerWidth-r.right,innerHeight-r.bottom,0);e.style.setProperty('--dim35',Math.ceil(m+24)+'px')};
window.__dim35=dim;
let rt=0;addEventListener('resize',()=>{const L=document.querySelectorAll('[style*="--dim35"]');L.forEach(e=>e.style.removeProperty('--dim35'));clearTimeout(rt);rt=setTimeout(()=>L.forEach(e=>{try{dim(e)}catch(x){}}),350)});
// 全部的季都登記好了：進度放回來、各季獎品補齊（從舊版更新、還原備份後第一次打開）
try{window.__bkGuard&&window.__bkGuard();[7,8,9,10,11,12,13].forEach(n=>{try{const f=window['__s'+n+'CatchUp'];f&&f()}catch(e){}})}catch(e){}
// 窗外風景的卡打開時，房間動畫先停（原本用 body:has(.win9card) … *，會讓畫面上插入任何東西都整頁重算樣式；改成 body 的 class）
{const sc=document.getElementById('screen');if(sc){let on=false;const chk=()=>{const v=!!sc.querySelector('.win9card');if(v!==on){on=v;document.body.classList.toggle('w9on',v)}};new MutationObserver(m=>{if(on||m.some(x=>[...x.addedNodes].some(n=>n.nodeType===1&&(n.classList.contains('overlay')||n.querySelector('.win9card')))))chk()}).observe(sc,{childList:true})}}
}catch(e){console.log('n35b',e)}}).toString()+')()')})();
