/* ================= 7.4.6 寵物新模型的部位（n36f2_pets.js）—— 2026-12-31 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 圖在 hero/pets5.js（window.PET5）；這裡把 PET28（走路、轉身）的部位定義換成新圖的零件名字、新的走路身體和正面。
 * 王子的「小飛龍」是火花（另一張圖，原本沒有部位，轉身中間會變成別隻）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const P=window.PET28,Z=window.PET5;if(!P||!Z)return;
const boy=window.HERO==='prince';
const OLDD=Object.assign({},P.DEF);
for(const k in Z.DEFS)if(k!=='spark'&&!(k==='dragon'&&boy))P.def(k,Z.DEFS[k]);
if(boy)P.def('dragon',Z.DEFS.spark);
// 塗色本的寵物線稿：圖用原本的，部位設定也要用原本的（存檔用編號記住每一塊的顏色，編號一定要跟以前一樣）
if(typeof petLineArt==='function'){const _pl=petLineArt;petLineArt=function(k){const n=P.DEF[k],o=OLDD[k];if(!n||n===o)return _pl.apply(this,arguments);if(o)P.DEF[k]=o;else delete P.DEF[k];try{return _pl.apply(this,arguments)}finally{P.DEF[k]=n}}}
}catch(e){console.log('n36f2',e)}}).toString()+')()')})();
