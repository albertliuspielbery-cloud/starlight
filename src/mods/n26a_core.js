/* ================= 2.6 G25 禮物表加第 21～40 章 20 樣（n26a_core.js）—— 2026-12-03 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 說明：dev/home26.txt。不改 n25a：載入時把 20 筆接進 window.G25.ITEMS（同一個陣列，has／give／forCh／list 都會看到）。
 * 名字照 content26.md 第一節。window.V25LAST=40（小客人輪到第 40 章；n25g 的 LAST 由 patches/9p_home26.py 改成讀這個）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
window.V25LAST=40;
const G=window.G25;if(!G||!Array.isArray(G.ITEMS))return;
const ADD=[
 ['rm26_cart','room',21,'迷你購物車'],['rm26_rainbowjar','room',22,'彩虹實驗瓶'],['bt26_watercan','bath',23,'小澆水壺花灑'],['rm26_bins','room',24,'三色回收小桶'],
 ['rm26_lamp','room',25,'社區小路燈'],['bt26_rocket','bath',26,'火箭噴水玩具'],['rm26_moonpillow','room',27,'月亮抱枕'],['cr26_stars','craft',28,'星座吊飾'],
 ['bt26_egg','bath',29,'恐龍蛋泡澡球'],['rm26_penguin','room',30,'企鵝玩偶'],['bt26_pigsponge','bath',31,'小豬海綿'],['col26_32','color',32,'小小文具店塗色頁'],
 ['rm26_kitchen','room',33,'小廚房玩具'],['cr26_hat','craft',34,'生日派對帽'],['rm26_lights','room',35,'市集小燈串'],['rm26_sloth','room',36,'樹懶吊床玩偶'],
 ['cr26_butterfly','craft',37,'紙蝴蝶'],['bt26_salmon','bath',38,'小鮭魚水槍'],['col26_39','color',39,'防災小隊塗色頁'],['rm26_campfire','room',40,'營火小夜燈']];
const PUT=G.PUT||{};
ADD.forEach(([id,kind,ch,name])=>{if(!G.ITEMS.some(x=>x.id===id))G.ITEMS.push({id,kind,ch,name,line:PUT[kind]||''})});
}catch(e){console.log('n26a_core',e)}}).toString()+')()')})();
