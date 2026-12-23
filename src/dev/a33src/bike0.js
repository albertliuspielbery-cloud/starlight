/* ================= 3.2 補齊 腳踏車小路「兜風」（n33a1_bike.js，畫面 bike8 裡的 .rd33）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 選單最上面多一張大卡「兜風」（window.RIDE33）：
 *   1. 裝扮腳踏車：車子顏色 6、籃子 5、鈴鐺聲音 5、後面的裝飾 5（大風車、彩帶、氣球、小旗子、小翅膀）、輪子 5；點選項或直接點車上的東西都會換。
 *      存 V2.ride33＝{c,b,l,d,w（各選第幾個）,n 騎過幾次,k 上次天氣,f 上次第一個驚喜}（每個小朋友一份，很小）。
 *   2. 兜風：手指按住往前騎、放開慢慢停；河濱自行車道（背景 ART33.river 三層，沒有的時候用這裡的簡單河邊）。安全帽、自行車道、大人一起騎、按鈴說借過，都照原本的安全做法。
 *      一路上 7 個點得到的驚喜（第一個一開始就在旁邊）、一座小拱橋（上坡慢慢踩、下坡吹風）、兩次要按鈴或等小鴨過馬路、四樣寶貝放進籃子。
 *      每趟的天氣（晴天、下過雨出彩虹、傍晚、吹風）、驚喜、順序都重新排（plan()）。沒有輸、不倒數；沒撿到的會再出現，最後朋友會送。
 *   3. 到了：四樣寶貝（每樣 3 種，共 12 種）放進收藏櫃（KEEP29 cat 'bike'，id rd33_*）；寶石照腳踏車小路原本（bike8Day）。
 * 主角用換裝間現在的樣子（量每一塊的位置，換成騎車的手腳、戴安全帽）；長袖等特別的衣服改穿運動服。原本「畫路線」的玩法完全沒動。
 * 台詞 lines/RD33.tsv；沒錄音前只出字幕（speak() 只念有錄音的句子）。畫圖小工具借 n33a_story.js 的 ST33.K。原始檔 dev/a33src/bike0～5.js，asm_bike.py 組起來。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
const CALM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
