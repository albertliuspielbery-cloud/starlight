/* ================= 3.2 寵物 小無尾熊呼呼（n32g_pets.js）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 圖在 n32e_art.js（PET66）。這個檔：
 * 1. petSVG 認得 koala32（ICONPET；A32 先登記了就不動）、錨點 ACCANCH／__p19。
 * 2. 接上 2.8 寵物走路系統（PET28.def）：正面坐著抱小樹枝、走路時站起來（PET28.quad，跟倉鼠一樣）；部位自己動（眨眼、耳朵抖、打哈欠、小樹枝晃），整隻不放大縮小。
 * 3. 寵物小屋：呼呼當主寵物時，背景多一座尤加利攀爬架（第十二季商店 euca32 換到才出現；沒有就不畫）；停下來不動一陣子會打哈欠。
 * 4. 呼叫 S66.hook()：小博士白袍、月亮睡衣、小牙醫外套、晨跑運動服登記進衣櫃；頭飾（星星眼罩、牙刷髮夾）畫在頭上；小放大鏡 mag32 加進道具表。
 * 頒寵物、獎品清單（ITEMS）是 A32 的；這裡只在 A32 沒登記時補 ITEMS（避免換到以後重開遊戲不見）。lite／減少動態：部位動畫停（CSS 在 n32e）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const K='koala32';
try{if(typeof ICONPET!=='undefined'&&!ICONPET[K]){const key='i:p32_'+K;
  Object.defineProperty(ICONART,key,{configurable:true,get(){try{const P=window.PET66;if(P&&typeof P[K]==='function')return P[K]('')}catch(e){console.log('p32 art',e)}return ICONART['🐨']||''}});
  ICONPET[K]=key}}catch(e){console.log('p32 iconpet',e)}
const has32=id=>{try{if(window.SHOP12&&typeof SHOP12.item==='function'&&SHOP12.item(id))return !!SHOP12.has(id)}catch(e){}try{if(window.BIG31&&typeof BIG31.has==='function'&&BIG31.has(id))return true}catch(e){}try{return typeof owns==='function'&&!!owns(id)}catch(e){return false}};
window.__has32=window.__has32||has32;
setTimeout(()=>{try{const P=window.PET66;if(!P)return;
  try{if(typeof ACCANCH!=='undefined'&&!ACCANCH[K])ACCANCH[K]=Object.assign({},P.anchor[K]);if(window.__p19&&__p19.K&&!__p19.K[K])__p19.K[K]=P.p19[K]}catch(e){}
  if(window.PET28&&typeof PET28.def==='function')PET28.def(K,Object.assign({},P.rig[K],{walk:PET28.quad({c:'#B0ABC2',c2:'#F2EEF8',sh:'#8E88A6',tail:'none',foot:'#8E88A6',y:74,deco:'<ellipse cx="44" cy="68" rx="7" ry="3" fill="#FFFFFF" opacity=".25"/>'})}));
  if(window.S66&&typeof S66.hook==='function')S66.hook()}catch(e){console.log('p32 def',e)}},0);
// 換到以後重開遊戲還在清單裡（A32 頒的時候會放 ITEMS；這裡只是保險）
const koItem=()=>{try{if(owns(K)&&!ITEMS.some(x=>x.id===K)){const it={id:K,slot:'pet',name:'小無尾熊呼呼',price:0,chapter:69};ITEMS.push(it);if(typeof ITEM!=='undefined')ITEM[K]=it}}catch(e){}};
koItem();setTimeout(koItem,0);
// 寵物小屋：尤加利攀爬架（背景右邊；呼呼停下來時偶爾爬上去抱著）
const EUPOS=[62,170,134];   // 場景背景座標（359×400）：窗戶下面、主寵物左後方，靠牆站在地板上
function eucaBG(){try{if(S.screen!=='pethouse'||!has32('euca32'))return;const bg=document.querySelector('#pscene svg.bg');if(!bg||bg.querySelector('.p32euca'))return;
 const a=window.PET66&&PET66.toy?PET66.toy.euca32():'';if(!a)return;const [x,y,w]=EUPOS;
 bg.insertAdjacentHTML('beforeend',`<svg class="p32euca" x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 100 100" aria-hidden="true">${a.replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</svg>`)}catch(e){console.log('p32 euca',e)}}
// 第十二季商店：尤加利攀爬架 euca32（A32 的 SHOP12；寵物小屋沒有寶石購買畫面，選寵物那排最後多一格「換換看」，點了走 SHOP12.buy）
window.SHOP12OK=window.SHOP12OK||{};window.SHOP12OK.euca32=()=>true;
function eucaTile(){try{if(S.screen!=='pethouse'||typeof window.__h32tile!=='function')return;const side=document.querySelector('.pside');if(!side||side.querySelector('.p32tile'))return;
 const b=window.__h32tile('euca32',()=>{try{SCREENS.pethouse()}catch(e){}});if(!b)return;b.classList.add('p32tile');const sw=side.querySelector('.pswitch');(sw||side).appendChild(b)}catch(e){console.log('p32 tile',e)}}
if(SCREENS.pethouse){const _p=SCREENS.pethouse;SCREENS.pethouse=function(){koItem();const r=_p.apply(this,arguments);setTimeout(eucaBG,80);setTimeout(eucaBG,500);setTimeout(eucaTile,90);return r}}
const css=document.createElement('style');css.id='p32css';css.textContent=`
.p32euca{pointer-events:none}
/* 走路的時候小樹枝收起來（PET28 走路身體換成站起來的） */
svg.p8r.p8w[data-pk="koala32"] .k32br{opacity:0}
svg[data-pk="koala32"] .k32ea{will-change:transform}`;document.head.appendChild(css);
}catch(e){console.log('n32g_pets',e)}}).toString()+')()')})();
