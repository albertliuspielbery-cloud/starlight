// 2.7 小修（2026-12-04 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
// 1. 浴室開始卡：寵物很多時，「幫誰洗澡」那一排把卡片撐到 1600px 寬、整張卡跑出畫面（點「幫寵物洗澡」變空白）。
//    把格線欄寬鎖在畫面內，寵物那一排在卡片裡左右滑。
(function(){try{const st=document.createElement('style');st.id='n27zfix';st.textContent=
'.bt24menu{grid-template-columns:minmax(0,1fr)}.bt24mc{min-width:0;max-width:100%;justify-self:center}#bt24pets,.bt24pets{min-width:0;max-width:100%}.bt24prow{min-width:0;max-width:100%;justify-content:flex-start}';
document.head.appendChild(st)}catch(e){console.log('n27z_fix',e)}})();
// 2. 遊戲設定的分類列被撐得很高：m8se_learn8.js 的 .s8st{height:80%;aspect-ratio:4/3} 也套到設定列的狀態字（.s8tx .s8st）。
(function(){try{const st=document.createElement('style');st.textContent='.s8tx .s8st{height:auto!important;aspect-ratio:auto!important;display:block}';document.head.appendChild(st)}catch(e){console.log('n27z_fix2',e)}})();
// 3. 家長專區「存錢小豬」那一列的圖示是空的：改用遊樂園的存錢小豬圖示（i:piggy5）。
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
 if(typeof homeHub==='function'&&!homeHub.__n27z){const _h=homeHub;homeHub=function(){const r=_h.apply(this,arguments);
  try{const ic=document.querySelector('.hrow[data-k="pig5"] .hic');if(ic&&!ic.dataset.n27){ic.dataset.n27='1';const a=art('i:piggy5');if(a&&/<svg/.test(a))ic.innerHTML=a}}catch(e){console.log('n27z pig',e)}return r};homeHub.__n27z=1;window.__homeHub=homeHub}
}catch(e){console.log('n27z_fix3',e)}}).toString()+')()')})();
