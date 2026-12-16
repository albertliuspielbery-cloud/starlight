// 3.1（遊戲 7.1.0）主對話的小修正 —— 2026-12-15 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
// 1. 第 60 章大結局在 iPhone：按鈕蓋到筆友（直放蓋到小象耳朵、橫放蓋到鴨嘴獸和狐獴）。
//    直放：按鈕收成兩排放到畫面最下面（沙灘，筆友下方）；橫放：按鈕排成兩欄放右下角（筆友右邊），那一行說明字藏起來（會念出來）。iPad 照 n30z_fix 第 7 項。
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
 const css=`@media (orientation:portrait) and (max-width:560px){
 .fin10.hasfr .endbtns{position:absolute;left:8px;right:8px;bottom:12px;margin:0;z-index:5;display:flex;flex-wrap:wrap;justify-content:center;gap:6px 8px}
 .fin10.hasfr .endbtns>*{font-size:15px;padding:8px 14px;min-height:44px;margin:0;flex:0 1 auto;width:auto}}
@media (orientation:landscape) and (max-height:500px){
 .fin10.hasfr .endbtns{position:absolute;right:8px;bottom:8px;left:auto;width:min(236px,28vw);margin:0;z-index:5;display:grid;grid-template-columns:1fr 1fr;gap:5px}
 .fin10.hasfr .endbtns>*{font-size:13.5px;padding:4px 4px;min-height:44px;margin:0;width:100%;white-space:nowrap}
 .fin10.hasfr .endp{display:none}}`;
 const st=document.createElement('style');st.id='n31fix';st.textContent=css;document.head.appendChild(st);
}catch(e){console.log('n31z_fix',e)}}).toString()+')()')})();
