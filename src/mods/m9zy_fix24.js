// 2.4 整合小修（2026-12-01 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
// 章節地圖禮物牌上的關卡小數字（3、6、9）：iPad 16px，手機（直放、橫放）14px。
// FIX 12/01 加：手機橫放動手玩、教學小卡／故事小問題／窗簾鈕 44、佈置分類名字、獎狀和補送禮物的字、捷運迷宮起點終點、寵物選單換行、浴室直放置中。
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
var st=document.createElement('style');st.id='m9zy_fix24';
st.textContent=`
.g22plq .row span{width:26px;height:26px}.g22plq .row span svg{width:21px;height:21px}
.g22plq .row span i{width:21px;height:21px;font-size:16px;line-height:21px;right:-9px;bottom:-7px}
@media (max-width:540px),(max-height:540px){
 .g22plq .row span{width:24px;height:24px}.g22plq .row span svg{width:20px;height:20px}
 .g22plq .row span i{width:18px;height:18px;font-size:14px;line-height:18px;right:-8px;bottom:-6px}
}`;
document.head.appendChild(st);
// ===== 2.4 收尾（FIX 12/01）：整合測試找到的小問題，只改大小、位置、換行 =====
// 手機＝寬 ≤540 或高 ≤540（iPhone 直放、SE、手機橫放）；其他＝iPad
var sb=document.createElement('style');sb.id='m9zy_fix24b';
sb.textContent=`
/* 1. 手機橫放的動手玩：量身高的積木 21→積木 36（可點 44）、翻牌卡下面的字 11→14、拼圖號碼 13→14 */
@media (orientation:landscape) and (max-height:500px){
 .h22stk .b7tray{display:grid;grid-template-columns:repeat(4,44px);grid-auto-rows:44px;gap:4px;max-width:none;align-self:center}
 .h22stk .b7tray .b7t{width:44px;height:44px;border:0;background:none;display:grid;place-items:center;padding:0}
 .h22stk .b7tray .b7t::before{content:'';width:36px;height:36px;box-sizing:border-box;border:2px solid #C8862A;background:#FFC86A;border-radius:5px}
 .h22stk .b7tray .b7t:nth-child(2n)::before{background:#FFB84A}
 .h22stk .b7fig{position:relative}
 .h22stk .b7fig::after{content:'';position:absolute;left:-10px;right:-10px;top:-6px;bottom:-6px}
 .h22pic small{font-size:14px}
 .h22pic .h22pe{width:56%}
 .h22pt i{font-size:14px}
}
/* 量身高的「好了」鈕：手機直放（SE）40→44 */
.h22okrow .h22ok{min-height:44px}
/* 6. 第 41 章捷運迷宮：「起點」9→14（iPad 16）、「終點」放到數字下面（不疊在數字上）14／16 */
.h22mc small{font-size:16px}
.h22mc.stone.end::after{position:static;font-size:16px;line-height:1.05;margin-top:1px}
@media (max-width:540px),(max-height:540px){
 .h22mc small{font-size:14px;letter-spacing:-.04em}
 .h22mc.tokon small{padding:0 2px}
 .h22mc:has(>small){overflow:visible}
 .h22mc:has(>small) .h22mi{width:50%}
 .h22mc.stone.end::after{font-size:14px}
}
/* 2. 換裝間、寵物小屋教學小卡：「下一步／知道了／跳過」至少 44 高 */
.coach .crow .btn,.coach .crow .btn2{min-height:44px;box-sizing:border-box}
.coach .crow .btn2.small{padding-left:16px;padding-right:16px}
/* 3. 故事屋讀完的小問題：「跳過」至少 44 高 */
.q99skip{min-height:44px;min-width:64px;padding:8px 14px;box-sizing:border-box}
/* 4. 房間窗外風景：「拉上窗簾／打開窗簾」至少 44 高、右上角關閉鈕 44 */
.overlay .card.win9card .win9cu{min-height:44px;box-sizing:border-box}
.overlay .card.win9card .win9x{width:44px;height:44px}
/* 5. 佈置房間的分類名字：iPad 16、手機 14 */
.p88tl{font-size:16px!important}
/* 6. 收集冊獎狀上的字：iPad 16、手機 14；補送禮物卡上的名字 iPad 16、手機 14 */
.cbrib{font-size:16px;padding:1px 10px}
.cbpaper b{font-size:16px}
.g22bfi small{font-size:16px}
@media (max-width:540px),(max-height:540px){
 .p88tl{font-size:14px!important}
 .cbrib{font-size:14px;padding:1px 8px;letter-spacing:.06em}
 .cbpaper b{font-size:clamp(14px,2.9vw,15px)}
 .g22bfi small{font-size:14px}
}
/* 7. iPhone 直放寵物小屋：寵物很多時換行排好，全部看得到、可以點（不用左右捲） */
@media (orientation:portrait) and (max-width:540px){
 .pswitch,.pswitch.p88sw2{display:grid!important;grid-template-columns:repeat(auto-fill,64px);justify-content:center!important;gap:6px!important;overflow:visible!important}
 .pswitch>.psw{margin:0!important}
 /* 寵物多、排成好幾排時，上面的房間不要被壓扁（維持一排時的高度），整頁往下捲看其他寵物 */
 .park.petpark .phouse{flex:1 0 auto}
 .park.petpark .phouse>.pscene{min-height:max(180px,calc(100vh - 475px))!important}
}
/* 8. iPhone 直放浴室：主畫面（和下面的按鈕）放在題目下方的空間正中間（原本只用上半部，下面空很多） */
@media (orientation:portrait) and (max-width:540px){
 .bt24:not(.land):not(.phl){grid-template-areas:"head" "top" "tip" "." "stage" "tools" ".";grid-template-rows:auto auto auto minmax(0,1fr) auto auto minmax(0,1fr);align-content:stretch}
}
`;
document.head.appendChild(sb);
}catch(e){console.log('m9zy_fix24',e)}}).toString()+')()')})();
