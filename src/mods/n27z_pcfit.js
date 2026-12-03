// 2.7 整合測試小修（2026-12-04 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
// 明信片正面：圖是 2:1（800×400），原本在橫向大螢幕（iPad）只給左半邊一個直的小框，object-fit:cover 只看到中間一段，
// 客人（畫在圖的右半邊）不在框裡。改成：橫向、高度夠的螢幕，正面明信片的圖框照 2:1 整張顯示，文字放右邊；
// 明信片盒的大圖、小卡改成圖在上、字在下（跟直式手機一樣）；明信片盒大圖在 iPhone 不超出畫面。只動 CSS，回信（背面畫圖）不動。
(function(){try{if(typeof document==='undefined')return;const css=document.createElement('style');css.id='n27zpc';css.textContent=`
@media (min-aspect-ratio:5/4) and (min-height:501px){
 .v25s .v25pnl:has(>.v25pc.front){width:min(960px,calc(100% - 20px))}
 .v25s .v25pnl>.v25pc.front{aspect-ratio:auto;width:auto;max-width:100%;height:min(38vh,310px);max-height:none;grid-template-columns:calc(min(38vh,310px)*2) minmax(240px,300px)}
}
.v25big .v25pc.front,.pcb25 .v25pc.front{grid-template-columns:1fr!important;grid-template-rows:auto auto;aspect-ratio:auto!important;max-height:none!important}
.v25big .v25pc.front .v25pci,.pcb25 .v25pc.front .v25pci{aspect-ratio:2/1;border-right:0;border-bottom:2px dashed #F0D6A8}
/* 明信片盒大圖在 iPhone 上比彈出框寬 8px（94vw 沒算到彈出框的內距），鎖在框內 */
.overlay.v25ov .v25big{width:min(620px,calc(100vw - 64px))}
@media (min-width:900px) and (min-height:600px){.overlay.v25ov .v25big{width:min(980px,calc(100vw - 64px))}}
`;document.head.appendChild(css)}catch(e){console.log('n27z_pcfit',e)}})();
