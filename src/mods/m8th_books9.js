/* ================= 第九季：故事屋新書（m8th_books9.js）—— 2026-11-28 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 把 m8ta_s9data.js 的 S9BOOKS（《地球轉一圈》g:51、《一滴水的旅行》g:53）接進故事屋。做法照 m8sh_books8.js：
 *  - 書的格式一樣，接在 STORYBOOK 最後面（順序不能改：存檔 storyDay、寶石 key 用書的位置）。
 *  - g＝完成第幾章才打開（S.chDone<g 就鎖；App 版那一章也要打開）。
 *  - 念的方式照現有閱讀頁（只播整句錄音，沒有錄音就只出字幕）。文字寫「公主」，王子版靠 heroT 換字。
 *  - 朋友 didi51、drop53 是 m8tc 從 CH51 放進 AN 的（沒有美術時是暫代圖／機器人 robot）。
 * 場景：第九季背景（m8tb 的 BG51，m8tc 放進 CHBG）；沒有那個小場景時退回這一章的主場景（sky51、river53），再退回 hall。 */
(function(){if(typeof window.__ev!=='function'){console.log('books9: 找不到 __ev，沒有接上');return}window.__ev('('+(function(){
'use strict';
try{
const BK=(window.__s9data&&window.__s9data.S9BOOKS)||null;
if(!Array.isArray(BK)||!BK.length){console.log('books9: 沒有 S9BOOKS');return}
if(typeof STORYBOOK==='undefined'||!Array.isArray(STORYBOOK)){console.log('books9: 沒有 STORYBOOK');return}
if(!window.__s9||window.__s9.off){console.log('books9: 第九季沒有接上');return}
const has=k=>{try{return !!k&&(k==='forest'||k==='lake'||k==='hall'||!!CHBG[k])}catch(e){return false}};
const MAIN={51:'sky51',52:'map52',53:'river53',54:'biome54',55:'volcano55'};
const pick=(B,k)=>{const m=String(k||'').match(/(\d+)/);const c=[k,String(k||'').replace(/(\d+)[a-z]+$/,'$1'),m&&MAIN[+m[1]],MAIN[B.g],B.scene0,'hall'];return c.find(has)||'hall'};
const miss=[];
BK.forEach(B=>{if(!B||!B.id||!Array.isArray(B.p))return;
 if(STORYBOOK.some(x=>x&&x.id===B.id))return;
 B.p.forEach(([k])=>{if(!has(k)&&!miss.includes(k))miss.push(k)});
 STORYBOOK.push({id:B.id,t:B.t,c:B.c,g:B.g||0,s9:1,
  p:B.p.map(([k,acts,txt])=>[pick(B,k),acts.slice(),txt]),
  q:(B.q||[]).map(([qt,o])=>[qt,o.slice()])})});
window.__books9={n:BK.length,ids:BK.map(b=>b.id),idx:STORYBOOK.map((b,i)=>b&&b.s9?i:-1).filter(i=>i>=0),missingScene:miss};
}catch(e){console.log('books9',e)}
}).toString()+')()')})();
