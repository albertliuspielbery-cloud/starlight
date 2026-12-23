/* ================= 3.2 補齊（7.2.1）場景升級 第二批（n33c_scene.js）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 第 41～50 章故事頁的 44 張分場景、其他沒設定過的場景（城堡、南極、北極、夜市集、夜營地、火山的樹、海邊…），還有第 3、9、14、38、44、49 章主場景再補一輪。
 * 用 3.1 的升級工具 n31d3_scene.js（SCN31）＋第 1～50 章的換色 n32d（C32SCN.flat／vivid），不改別人的檔、不改場景名字和尺寸。
 * 每張自己的東西寫在 D[k].ex()，回傳這幾層（都是 SVG 字串）：S 天空後面、B 牆面底、g 地面前、G 地面上、R 指定某個原本的東西前／後、E 場景最上層、K 小動物、F 框景。
 *   東西的位置用 800×400 的設計稿座標；故事頁在 iPad 只看得到中間（x 200～600），所以主要的東西放中間，兩邊給手機橫放看。
 * 安全：小動物站人行道、草地、黃線後面；門口、逃生門、滅火器前不放東西；窗邊、陽台不放可以爬的；第 50 章家裡不加任何像危險的東西。
 * 原始碼：qa/v321/c32/src（kit.js 畫圖工具、s1～s4.js 場景、head.js／tail.js；python3 build_n33c.py 組成本檔）。SCN31.on=false 可以整個關掉比對。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const SCN=window.SCN31,C32=window.C32SCN;if(!SCN||!SCN.CFG||!SCN.wrap||!C32||!C32.flat){console.log('n33c: 沒有 SCN31／C32SCN');return}
const C33=window.C33SCN=window.C33SCN||{};
