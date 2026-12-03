/* ================= 2.7 G25 禮物表加第 41～55 章 15 樣（n27a_core.js）—— 2026-12-04 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 說明：dev/vis27.txt。不改 n25a／n26a：載入時把 15 筆接進 window.G25.ITEMS（同一個陣列，has／give／forCh／list 都會看到）。
 * 名字照 content27.md 第一節（塗色頁兩張名字後面加「塗色頁」，跟 2.5／2.6 一樣）。
 * window.V25LAST=55（小客人輪到第 55 章；n25g 的 LAST 由 patches/9p_home26.py 改成 55）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
window.V25LAST=55;
const G=window.G25;if(!G||!Array.isArray(G.ITEMS))return;
const ADD=[
 ['rm27_metro','room',41,'捷運小列車'],['cr27_bookmark','craft',42,'書籤'],['col27_43','color',43,'看醫生不害怕塗色頁'],['rm27_zoomap','room',44,'動物園地圖掛畫'],
 ['rm27_easel','room',45,'小畫架'],['bt27_firetruck','bath',46,'消防車噴水玩具'],['rm27_bearcop','room',47,'黑熊警察玩偶'],['bt27_otter','bath',48,'海獺浮板'],
 ['rm27_bike','room',49,'小腳踏車模型'],['col27_50','color',50,'居家小偵探塗色頁'],['cr27_balloon','craft',51,'紙熱氣球'],['rm27_maprug','room',52,'世界地圖地毯'],
 ['bt27_drop','bath',53,'水滴灑水玩具'],['rm27_cactus','room',54,'小仙人掌盆栽'],['rm27_seasons','room',55,'四季小樹燈']];
const PUT=G.PUT||{};
ADD.forEach(([id,kind,ch,name])=>{if(!G.ITEMS.some(x=>x.id===id))G.ITEMS.push({id,kind,ch,name,line:PUT[kind]||''})});
}catch(e){console.log('n27a_core',e)}}).toString()+')()')})();
