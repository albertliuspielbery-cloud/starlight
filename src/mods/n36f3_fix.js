/* ================= 7.4.6 小修（n36f3_fix.js）—— 2026-12-31 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * iPad 橫放：題目的圖比較高、放不下的時候會換小一點的排法（.fp1），選項卡被擠到只剩 46 寬（例：「這面國旗上，有什麼形狀」）→ 照螢幕寬度排開。 */
(function(){try{const s=document.createElement('style');s.id='f3css';s.textContent=`
@media (min-width:700px){.stage .play:is(.fp1,.fp2)>.quiz:has(>.qcard){align-self:stretch;gap:16px!important}}
`;document.head.appendChild(s)}catch(e){console.log('n36f3',e)}})();
