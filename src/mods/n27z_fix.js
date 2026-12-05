// 2.7 小修（2026-12-04 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
// 1. 浴室開始卡：寵物很多時，「幫誰洗澡」那一排把卡片撐到 1600px 寬、整張卡跑出畫面（點「幫寵物洗澡」變空白）。
//    把格線欄寬鎖在畫面內，寵物那一排在卡片裡左右滑。
(function(){try{const st=document.createElement('style');st.id='n27zfix';st.textContent=
'.bt24menu{grid-template-columns:minmax(0,1fr)}.bt24mc{min-width:0;max-width:100%;justify-self:center}#bt24pets,.bt24pets{min-width:0;max-width:100%}.bt24prow{min-width:0;max-width:100%;justify-content:flex-start}';
document.head.appendChild(st)}catch(e){console.log('n27z_fix',e)}})();
// 2. 遊戲設定的分類列被撐得很高：m8se_learn8.js 的 .s8st{height:80%;aspect-ratio:4/3} 也套到設定列的狀態字（.s8tx .s8st）。
(function(){try{const st=document.createElement('style');st.textContent='.s8tx .s8st{height:auto!important;aspect-ratio:auto!important;display:block}';document.head.appendChild(st)}catch(e){console.log('n27z_fix2',e)}})();
// 3. 家長專區「存錢小豬」那一列的圖示是空的：改用遊樂園的存錢小豬圖示（i:piggy5）。2.9：iPhone 上 i:piggy5 還是空白（漸層 id 跟藏起來的圖重複，WebKit 不畫），改成自己畫、不用漸層的小豬。
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
 if(typeof homeHub==='function'&&!homeHub.__n27z){const _h=homeHub;homeHub=function(){const r=_h.apply(this,arguments);
  try{const ic=document.querySelector('.hrow[data-k="pig5"] .hic');if(ic&&!ic.dataset.n27){ic.dataset.n27='1';ic.innerHTML='<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true"><ellipse cx="32" cy="36" rx="22" ry="18" fill="#FF9EC3"/><path d="M14 24 L12 12 L24 19Z" fill="#FF86B4"/><path d="M50 24 L52 12 L40 19Z" fill="#FF86B4"/><rect x="25" y="15" width="14" height="4" rx="2" fill="#B8457A"/><circle cx="24" cy="32" r="3" fill="#4A2340"/><circle cx="40" cy="32" r="3" fill="#4A2340"/><circle cx="25" cy="31" r="1" fill="#fff"/><circle cx="41" cy="31" r="1" fill="#fff"/><ellipse cx="32" cy="41" rx="8" ry="6" fill="#FF7AAA"/><circle cx="29" cy="41" r="1.8" fill="#B8457A"/><circle cx="35" cy="41" r="1.8" fill="#B8457A"/><circle cx="18" cy="39" r="3" fill="#FF7AAA" opacity=".6"/><circle cx="46" cy="39" r="3" fill="#FF7AAA" opacity=".6"/><rect x="20" y="51" width="6" height="7" rx="3" fill="#FF86B4"/><rect x="38" y="51" width="6" height="7" rx="3" fill="#FF86B4"/></svg>';}}catch(e){console.log('n27z pig',e)}return r};homeHub.__n27z=1;window.__homeHub=homeHub}
}catch(e){console.log('n27z_fix3',e)}}).toString()+')()')})();
