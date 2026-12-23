/* ================= 7.2.1 主對話小修（n33z_fix.js）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 收藏櫃：點一格放大時，念出它的名字（不識字的小朋友才知道是什麼）。只念有錄音的，沒有錄音就安靜，不用裝置語音。放大圖點一下再念一次。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const rec=t=>{try{return !!VO.idx&&voResolve(t).every(g=>typeof g==='string')}catch(e){return false}};
// 念法：字卡念那個音；先找整個名字，再去掉「的照片」「的旅行小章」這類字尾，三種標點都試
const ends=t=>[t,t+'。',t+'！'];
const vk=k=>{try{return !!VO.idx&&voHas(k)}catch(e){return false}};
const what=window.__cab33=function(t){t=String(t||'').trim().replace(/（/g,'，').replace(/）/g,'').replace(/^修理工具：/,'');
 let m=/^注音字卡\s*(.+)$/.exec(t);if(m){const z=(typeof ZREAD!=='undefined'&&ZREAD[m[1]])||m[1];return vk('z1|'+z)?{zh:z,slow:1}:null}
 m=/^英文字卡\s*(?:大寫|小寫)?\s*([A-Za-z])$/.exec(t);if(m){const l=m[1].toUpperCase();return vk('e1|'+l)?{en:l,slow:1}:null}
 const b=t.replace(/^精彩的/,'').replace(/(的旅行小章|的照片|貼紙|搞笑動作卡|舞步卡|小店卡)$/,'');
 return ends(t).concat(b&&b!==t?ends(b):[]).find(rec)||null};
const read=()=>{try{const b=document.querySelector('#screen .h29big b');if(!b||!S.vo)return;const g=what(b.textContent);if(!g)return;hush();say([g])}catch(e){console.log('n33z cab',e)}};
document.addEventListener('click',e=>{try{if(e.target&&e.target.closest&&e.target.closest('#screen .h29it'))setTimeout(read,260)}catch(x){}},true);
}catch(e){console.log('n33z_fix',e)}}).toString()+')()')})();
