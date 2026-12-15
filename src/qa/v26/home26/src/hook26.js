/* ================= 2.6 我的家：接進遊戲（n26e_home.js 第二段）—— 2026-12-03 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 說明：dev/home26.txt。台詞：lines/H26.tsv（H26_；dev/lines_h26.py 從下面的台詞表產生）。
 * 1. 手作小工坊加 3 種：stars26 星座吊飾（cr26_stars）、hat26 生日派對帽（cr26_hat）、butterfly26 紙蝴蝶（cr26_butterfly）。
 *    照 n25e 的做法裝進 m9zj 的 CR／SAMPLE／ORDERC／台詞表；「拿到才能做」靠 patches/9p_home26.py 讓 avail 也認 cr26_。
 * 2. 浴室：bt26_* 5 樣浮在浴缸／放在浴缸邊（照 n25e 的 __H25tub，包一層），點了會跳一下（m9zr 的小鴨那種）＋噴水或冒泡、念一句。
 *    圖：ART26 的 window.G25TUB[id](x,y,s)；沒有就用 G25ART 縮小（再沒有是星星佔位）。
 * 3. 帶她去看：G25SEE.bath／craft 包一層，bt26_／cr26_ 自己處理，其他照原本。房間 rm26_*、塗色 col26_* 原本就支援。
 * 動畫只用移動、旋轉（物品）、淡入；角色不放大縮小。減少動態、流暢模式不噴水。語音只用 say()（沒錄音只出字幕）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object')return;
const A=window.H26ART;if(!A)return;
const NS='http://www.w3.org/2000/svg';
const n1=v=>Math.round(v*10)/10;
const sv2=()=>{try{save2()}catch(e){}};
const RMH=()=>{try{return !!reduced||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const LITE=()=>{try{return !!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const has=id=>{try{return !!(window.G25&&typeof G25.has==='function'&&G25.has(id))}catch(e){return false}};

/*H26LINES*/
const T={
"n_stars26":"星座吊飾！","n_hat26":"生日派對帽！","n_butterfly26":"紙蝴蝶！",
"d_stars26":"星座吊飾輕輕搖，星星一閃一閃！","d_hat26":"戴上派對帽，一起來慶祝！","d_butterfly26":"紙蝴蝶拍拍翅膀，好像要飛起來了！",
"r_stars26":"這是我做的星座吊飾！","r_hat26":"這是我做的生日派對帽！","r_butterfly26":"這是我做的紙蝴蝶！",
"bt_watercan":"花灑下雨囉，嘩啦啦！","bt_rocket":"小火箭噴水，咻！","bt_egg":"恐龍蛋冒出好多泡泡！","bt_pigsponge":"小豬海綿，搓一搓！","bt_salmon":"小鮭魚噴水，噗！",
"bt_new_watercan":"浴缸邊多了小澆水壺花灑！洗澡的時候點點看！","bt_new_rocket":"浴缸裡多了火箭噴水玩具！洗澡的時候點點看！","bt_new_egg":"浴缸裡多了恐龍蛋泡澡球！洗澡的時候點點看！",
"bt_new_pigsponge":"浴缸裡多了小豬海綿！洗澡的時候點點看！","bt_new_salmon":"浴缸裡多了小鮭魚水槍！洗澡的時候點點看！",
"rm26_cart":"迷你購物車","rm26_rainbowjar":"彩虹實驗瓶","rm26_bins":"三色回收小桶","rm26_lamp":"社區小路燈","rm26_moonpillow":"月亮抱枕",
"rm26_penguin":"企鵝玩偶","rm26_kitchen":"小廚房玩具","rm26_lights":"市集小燈串","rm26_sloth":"樹懶吊床玩偶","rm26_campfire":"營火小夜燈"
};
/*H26END*/
const say26=(...ks)=>{try{const a=[];ks.filter(Boolean).forEach((k,i)=>{if(i)a.push({pause:300});a.push(T[k]||k)});if(!a.length)return;try{hush()}catch(e){}return say(a)}catch(e){}};

/* ---------- 一、手作小工坊 ---------- */
function crInstall(){try{const H=window.__H23&&__H23.art;if(!H||!H.CR)return false;
  Object.keys(A.NEWCR).forEach(k=>{if(!H.CR[k])H.CR[k]=A.NEWCR[k];if(H.SAMPLE&&!H.SAMPLE[k])H.SAMPLE[k]=A.NEWSAMPLE[k]});
  const O=window.__H23ORD;if(Array.isArray(O))Object.keys(A.NEWCR).forEach(k=>{if(!O.includes(k))O.push(k)});
  const TT=window.__H23T;if(TT&&typeof TT==='object')Object.keys(T).forEach(k=>{if(/^[ndr]_\w+26$/.test(k)&&!TT[k])TT[k]=T[k]});
  return Array.isArray(O)}catch(e){console.log('h26 cr',e);return false}}
const CROK=crInstall();
// 作品圖（64×64，跟 n25e 的 cr25 禮物圖同一種）
function craftArt(id,size){const k=A.GIFTK26[id];const sz=size?` width="${size}" height="${size}"`:'';let inner='';
 try{const H=window.__H23;const w=A.NEWSAMPLE[k],c=A.NEWCR[k];if(H&&H.workSVG&&w){const vb=c.vb,s=Math.min(56/vb[2],56/vb[3]),ww=n1(vb[2]*s),hh=n1(vb[3]*s);
   inner=H.workSVG(w,{vx:vb[0],vy:vb[1]}).replace(/^<svg viewBox="0 0 200 200"[^>]*>/,`<svg x="${n1(32-ww/2)}" y="${n1(58-hh)}" width="${ww}" height="${hh}" viewBox="${vb.join(' ')}" overflow="visible">`)}}catch(e){}
 if(!inner)inner=`<circle cx="32" cy="32" r="20" fill="#FFE27A"/>`;
 return `<svg viewBox="0 0 64 64"${sz} aria-hidden="true"><ellipse cx="32" cy="60.5" rx="20" ry="2.6" fill="#3A2A5A" opacity=".16"/>${inner}<g class="g22fx"><path d="M54 8 l1.4 3.2 3.2 1.4 -3.2 1.4 -1.4 3.2 -1.4 -3.2 -3.2 -1.4 3.2 -1.4Z" fill="#FFE27A"/><circle cx="9" cy="14" r="2" fill="#FFB3D1"/></g></svg>`}
try{const GA=window.G25ART=window.G25ART||{};Object.keys(A.GIFTK26).forEach(id=>{if(!GA[id])GA[id]=size=>craftArt(id,size)})}catch(e){}
function showCraftItem(id){try{const k=A.GIFTK26[id];if(!k||!has(id)||typeof SCREENS.craft23!=='function')return false;crInstall();
  try{V2.cr23last=k;sv2()}catch(e){}try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
  S.from='park';go('craft23');
  setTimeout(()=>{if(S.screen!=='craft23')return;const b=document.querySelector(`.cr23opt[data-k="${k}"]`);if(b){const o=b.querySelector('.cr23new');if(o){o.textContent='新！';o.classList.add('fresh')}else b.insertAdjacentHTML('beforeend','<small class="cr23new fresh">新！</small>');try{b.scrollIntoView({block:'nearest',inline:'center'})}catch(_){}}
   say26('cr_new','n_'+k)},1400);return true}catch(e){console.log('h26 craft',e);return false}}
T.cr_new=T.cr_new||'手作小工坊有新的作品可以做了！';   // 跟 H25_cr_new 同一句（已在 H25.tsv，不另外錄）

/* ---------- 二、浴室 ---------- */
// [id, x, y（底部）, 縮放, 浮在水上？]（浴室 500×400 座標；浴缸 x85–415、水面 y≈244，小鴨 344、恐龍 112、小船 298、主角頭 236；花灑壺放在浴缸右邊的地上）
const BT26=[['bt26_salmon',158,246,.62,1],['bt26_pigsponge',212,248,.55,1],['bt26_egg',260,250,.5,1],['bt26_rocket',394,244,.6,1],['bt26_watercan',448,342,.85,0]];
const TK={bt26_watercan:'watercan',bt26_rocket:'rocket',bt26_egg:'egg',bt26_pigsponge:'pigsponge',bt26_salmon:'salmon'};
function nest(svg,x,y,w,h){const m=String(svg||'').match(/^\s*<svg\b([^>]*)>/i);if(!m)return '';const vb=(m[1].match(/viewBox="([^"]+)"/)||[0,'0 0 64 64'])[1];
 return String(svg).replace(/^\s*<svg\b[^>]*>/i,`<svg x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" viewBox="${vb}" preserveAspectRatio="xMidYMax meet" overflow="visible">`)}
function tubItems(o,fm){let d='';
 BT26.forEach(([id,x,y,s,fl])=>{if(!has(id))return;const yy=y-(fl&&o.hero?Math.round((fm||0)*6):0);let g='';
  try{const f=window.G25TUB&&G25TUB[id];if(typeof f==='function')g=String(f(x,n1(yy-13*s),s)||'')}catch(e){}   // ART26 的原點在玩具中間，底部＝y+13×s
  if(!g){let a='';try{a=window.G25&&G25.art?G25.art(id,64):''}catch(e){}const w=n1(76*s);g=nest(a,x-w/2,yy-w,w,w)}
  d+=`<g class="bt24duck h26tb" data-k="${id}">${g}</g>`});return d}
const _tub=window.__H25tub;
window.__H25tub=function(o,u,GEO,fm){let d='';try{d=typeof _tub==='function'?(_tub.apply(this,arguments)||''):''}catch(e){console.log('h26 tub0',e)}
 try{if(o&&o.floats)d+=tubItems(o,fm)}catch(e){console.log('h26 tub',e)}return d};
document.addEventListener('pointerdown',e=>{try{const g=e.target&&e.target.closest&&e.target.closest('.h26tb');if(!g)return;const id=g.dataset.k;const k=TK[id];if(!k)return;
 if(!RMH()){let b=null;try{b=g.getBBox()}catch(_){}if(b){const sp=document.createElementNS(NS,'g');sp.setAttribute('class','h25spray h26fx');
  const bub=k==='egg'||k==='pigsponge';const cx=b.x+b.width*(k==='salmon'?.15:k==='watercan'?.85:.5),cy=b.y+(bub?b.height*.2:0);
  sp.innerHTML=[[-9,0],[0,-5],[9,0],[-4,-3],[4,-3],[0,2]].slice(0,LITE()?3:6).map(([dx,dy],i)=>`<circle cx="${n1(cx+dx)}" cy="${n1(cy+dy)}" r="${bub?(i%2?3.5:5):(i%2?3:4)}" fill="${bub?'#FFFFFF':'#9FDBFF'}" opacity="${bub?.85:1}" style="animation-delay:${i*.06}s"/>`).join('');
  g.parentNode.appendChild(sp);setTimeout(()=>sp.remove(),1200)}}
 try{hush()}catch(_){}say([T['bt_'+k]])}catch(_){}},true);
function showBathItem(id){try{const k=TK[id];if(!k||!has(id)||typeof SCREENS.bath24!=='function')return false;
  try{const o=V2.bath24&&typeof V2.bath24==='object'?V2.bath24:(V2.bath24={});o.last='bath';sv2()}catch(e){}
  try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
  S.from='park';go('bath24');
  setTimeout(()=>{if(S.screen!=='bath24')return;const b=document.querySelector('.bt24opt[data-k="bath"]');if(b){if(!b.querySelector('.bt24new'))b.insertAdjacentHTML('beforeend','<small class="bt24new">新！</small>');b.classList.add('h25pulse')}
   say26('bt_new_'+k)},1400);return true}catch(e){console.log('h26 bath',e);return false}}

/* ---------- 三、帶她去看（包一層） ---------- */
const SEE=window.G25SEE=window.G25SEE||{};
const _b=SEE.bath,_c=SEE.craft;
SEE.bath=function(id){if(/^bt26_/.test(String(id)))return showBathItem(id);return typeof _b==='function'?_b.apply(this,arguments):false};
SEE.craft=function(id){if(/^cr26_/.test(String(id)))return showCraftItem(id);return typeof _c==='function'?_c.apply(this,arguments):false};
try{if(window.H25&&typeof H25.show==='function'){const _s=H25.show;H25.show=function(id){id=String(id||'');if(/^bt26_/.test(id))return showBathItem(id);if(/^cr26_/.test(id))return showCraftItem(id);
  if(/^rm26_/.test(id))return H25.showRoomItem(id);if(/^col26_/.test(id))return H25.showColorPage(id);return _s.apply(this,arguments)};SEE.show=H25.show}}catch(e){}
window.H26={showBathItem,showCraftItem,craftOK:()=>CROK,BT26,T,ver:'2026-12-03'};
}catch(e){console.log('n26e_home',e)}}).toString()+')()')})();
