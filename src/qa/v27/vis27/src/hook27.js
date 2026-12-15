
/* ================= 2.7 我的家：接進遊戲（n27e_home.js 第二段）—— 2026-12-04 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 說明：dev/vis27.txt。台詞：lines/H27.tsv（H27_；qa/v27/vis27/mkhome.sh 從下面的台詞表產生）。照 n26e_home.js 的做法，不改 n25e／n26e：
 * 1. 手作小工坊加 2 種：bookmark27 書籤（cr27_bookmark）、balloon27 紙熱氣球（cr27_balloon）。「拿到才能做」靠 patches/9p_home26.py 讓 avail 也認 cr27_。
 * 2. 浴室：bt27_* 3 樣（消防車放浴缸左邊地上、海獺浮板浮在主角前面的水上、水滴灑水玩具放在窗台上），包一層 window.__H25tub；點了會冒水花、念一句。
 * 3. 帶她去看：G25SEE.bath／craft、H25.show 再包一層，bt27_／cr27_ 自己處理，rm27_ 走擺飾架、col27_ 走塗色本。
 * 動畫只用移動、淡入；角色不放大縮小。減少動態、流暢模式不冒水花。語音只用 say()（沒錄音只出字幕）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object')return;
const A=window.H27ART;if(!A)return;
const NS='http://www.w3.org/2000/svg';
const n1=v=>Math.round(v*10)/10;
const sv2=()=>{try{save2()}catch(e){}};
const RMH=()=>{try{return !!reduced||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const LITE=()=>{try{return !!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const has=id=>{try{return !!(window.G25&&typeof G25.has==='function'&&G25.has(id))}catch(e){return false}};

/*H27LINES*/
const T={
"n_bookmark27":"書籤！","n_balloon27":"紙熱氣球！",
"d_bookmark27":"夾一張書籤，下次就知道看到哪裡了！","d_balloon27":"紙熱氣球輕輕飄，要飛到哪裡去呢？",
"r_bookmark27":"這是我做的書籤！","r_balloon27":"這是我做的紙熱氣球！",
"bt_firetruck":"小消防車噴水囉，嘩！","bt_otter":"海獺浮板浮呀浮！","bt_drop":"小水滴下雨囉，滴滴答答！",
"bt_new_firetruck":"浴缸旁邊多了消防車噴水玩具！洗澡的時候點點看！","bt_new_otter":"浴缸裡多了海獺浮板！洗澡的時候點點看！","bt_new_drop":"浴缸邊多了水滴灑水玩具！洗澡的時候點點看！",
"rm27_metro":"捷運小列車","rm27_zoomap":"動物園地圖掛畫","rm27_easel":"小畫架","rm27_bearcop":"黑熊警察玩偶","rm27_bike":"小腳踏車模型",
"rm27_maprug":"世界地圖地毯","rm27_cactus":"小仙人掌盆栽","rm27_seasons":"四季小樹燈"
};
/*H27END*/
const say27=(...ks)=>{try{const a=[];ks.filter(Boolean).forEach((k,i)=>{if(i)a.push({pause:300});a.push(T[k]||k)});if(!a.length)return;try{hush()}catch(e){}return say(a)}catch(e){}};

/* ---------- 一、手作小工坊 ---------- */
function crInstall(){try{const H=window.__H23&&__H23.art;if(!H||!H.CR)return false;
  Object.keys(A.NEWCR).forEach(k=>{if(!H.CR[k])H.CR[k]=A.NEWCR[k];if(H.SAMPLE&&!H.SAMPLE[k])H.SAMPLE[k]=A.NEWSAMPLE[k]});
  const O=window.__H23ORD;if(Array.isArray(O))Object.keys(A.NEWCR).forEach(k=>{if(!O.includes(k))O.push(k)});
  const TT=window.__H23T;if(TT&&typeof TT==='object')Object.keys(T).forEach(k=>{if(/^[ndr]_\w+27$/.test(k)&&!TT[k])TT[k]=T[k]});
  return Array.isArray(O)}catch(e){console.log('h27 cr',e);return false}}
const CROK=crInstall();
// 作品圖（64×64，跟 n26e 的 cr26 禮物圖同一種）
function craftArt(id,size){const k=A.GIFTK27[id];const sz=size?` width="${size}" height="${size}"`:'';let inner='';
 try{const H=window.__H23;const w=A.NEWSAMPLE[k],c=A.NEWCR[k];if(H&&H.workSVG&&w){const vb=c.vb,s=Math.min(56/vb[2],56/vb[3]),ww=n1(vb[2]*s),hh=n1(vb[3]*s);
   inner=H.workSVG(w,{vx:vb[0],vy:vb[1]}).replace(/^<svg viewBox="0 0 200 200"[^>]*>/,`<svg x="${n1(32-ww/2)}" y="${n1(58-hh)}" width="${ww}" height="${hh}" viewBox="${vb.join(' ')}" overflow="visible">`)}}catch(e){}
 if(!inner)inner=`<circle cx="32" cy="32" r="20" fill="#FFE27A"/>`;
 return `<svg viewBox="0 0 64 64"${sz} aria-hidden="true"><ellipse cx="32" cy="60.5" rx="20" ry="2.6" fill="#3A2A5A" opacity=".16"/>${inner}<g class="g22fx"><path d="M54 8 l1.4 3.2 3.2 1.4 -3.2 1.4 -1.4 3.2 -1.4 -3.2 -3.2 -1.4 3.2 -1.4Z" fill="#FFE27A"/><circle cx="9" cy="14" r="2" fill="#FFB3D1"/></g></svg>`}
try{const GA=window.G25ART=window.G25ART||{};Object.keys(A.GIFTK27).forEach(id=>{if(!GA[id])GA[id]=size=>craftArt(id,size)})}catch(e){}
function showCraftItem(id){try{const k=A.GIFTK27[id];if(!k||!has(id)||typeof SCREENS.craft23!=='function')return false;crInstall();
  try{V2.cr23last=k;sv2()}catch(e){}try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
  S.from='park';go('craft23');
  setTimeout(()=>{if(S.screen!=='craft23')return;const b=document.querySelector(`.cr23opt[data-k="${k}"]`);if(b){const o=b.querySelector('.cr23new');if(o){o.textContent='新！';o.classList.add('fresh')}else b.insertAdjacentHTML('beforeend','<small class="cr23new fresh">新！</small>');try{b.scrollIntoView({block:'nearest',inline:'center'})}catch(_){}}
   say27('cr_new','n_'+k)},1400);return true}catch(e){console.log('h27 craft',e);return false}}
T.cr_new=T.cr_new||'手作小工坊有新的作品可以做了！';   // 跟 H25_cr_new 同一句（已在 H25.tsv，不另外錄）

/* ---------- 二、浴室 ---------- */
// [id, x, y（底部）, 縮放, 浮在水上？]（浴室 500×400 座標；浴缸 x85–415、水面 y≈244；2.5／2.6 已用：恐龍 112、小鮭魚 158、小豬 212、主角頭 236、恐龍蛋 260、小船 298、小鴨 344、小火箭 394、花灑壺地上 448）
const BT27=[['bt27_firetruck',44,352,.95,0],['bt27_otter',236,250,.55,1],['bt27_drop',76,118,.45,0]];   // 消防車：浴缸左邊地上；海獺浮板：浮在主角前面；水滴：放在窗台上
const TK={bt27_firetruck:'firetruck',bt27_otter:'otter',bt27_drop:'drop'};
function nest(svg,x,y,w,h){const m=String(svg||'').match(/^\s*<svg\b([^>]*)>/i);if(!m)return '';const vb=(m[1].match(/viewBox="([^"]+)"/)||[0,'0 0 64 64'])[1];
 return String(svg).replace(/^\s*<svg\b[^>]*>/i,`<svg x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" viewBox="${vb}" preserveAspectRatio="xMidYMax meet" overflow="visible">`)}
function tubItems(o,fm){let d='';
 BT27.forEach(([id,x,y,s,fl])=>{if(!has(id))return;const yy=y-(fl&&o.hero?Math.round((fm||0)*6):0);let g='';
  try{const f=window.G25TUB&&G25TUB[id];if(typeof f==='function')g=String(f(x,n1(yy-13*s),s)||'')}catch(e){}   // n27c 的原點在玩具中間，底部＝y+13×s
  if(!g){let a='';try{a=window.G25&&G25.art?G25.art(id,64):''}catch(e){}const w=n1(76*s);g=nest(a,x-w/2,yy-w,w,w)}
  d+=`<g class="bt24duck h27tb" data-k="${id}">${g}</g>`});return d}
const _tub=window.__H25tub;
window.__H25tub=function(o,u,GEO,fm){let d='';try{d=typeof _tub==='function'?(_tub.apply(this,arguments)||''):''}catch(e){console.log('h27 tub0',e)}
 try{if(o&&o.floats)d+=tubItems(o,fm)}catch(e){console.log('h27 tub',e)}return d};
document.addEventListener('pointerdown',e=>{try{const g=e.target&&e.target.closest&&e.target.closest('.h27tb');if(!g)return;const id=g.dataset.k;const k=TK[id];if(!k)return;
 if(!RMH()){let b=null;try{b=g.getBBox()}catch(_){}if(b){const sp=document.createElementNS(NS,'g');sp.setAttribute('class','h25spray h27fx');
  const cx=b.x+b.width*(k==='firetruck'?.8:.5),cy=b.y+(k==='drop'?b.height:0);
  sp.innerHTML=[[-9,0],[0,-5],[9,0],[-4,-3],[4,-3],[0,2]].slice(0,LITE()?3:6).map(([dx,dy],i)=>`<circle cx="${n1(cx+dx)}" cy="${n1(cy+dy)}" r="${i%2?3:4}" fill="#9FDBFF" style="animation-delay:${i*.06}s"/>`).join('');
  g.parentNode.appendChild(sp);setTimeout(()=>sp.remove(),1200)}}
 try{hush()}catch(_){}say([T['bt_'+k]])}catch(_){}},true);
function showBathItem(id){try{const k=TK[id];if(!k||!has(id)||typeof SCREENS.bath24!=='function')return false;
  try{const o=V2.bath24&&typeof V2.bath24==='object'?V2.bath24:(V2.bath24={});o.last='bath';sv2()}catch(e){}
  try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
  S.from='park';go('bath24');
  setTimeout(()=>{if(S.screen!=='bath24')return;const b=document.querySelector('.bt24opt[data-k="bath"]');if(b){if(!b.querySelector('.bt24new'))b.insertAdjacentHTML('beforeend','<small class="bt24new">新！</small>');b.classList.add('h25pulse')}
   say27('bt_new_'+k)},1400);return true}catch(e){console.log('h27 bath',e);return false}}

/* ---------- 三、帶她去看（包一層） ---------- */
const SEE=window.G25SEE=window.G25SEE||{};
const _b=SEE.bath,_c=SEE.craft;
SEE.bath=function(id){if(/^bt27_/.test(String(id)))return showBathItem(id);return typeof _b==='function'?_b.apply(this,arguments):false};
SEE.craft=function(id){if(/^cr27_/.test(String(id)))return showCraftItem(id);return typeof _c==='function'?_c.apply(this,arguments):false};
try{if(window.H25&&typeof H25.show==='function'){const _s=H25.show;H25.show=function(id){id=String(id||'');if(/^bt27_/.test(id))return showBathItem(id);if(/^cr27_/.test(id))return showCraftItem(id);
  if(/^rm27_/.test(id))return H25.showRoomItem(id);if(/^col27_/.test(id))return H25.showColorPage(id);return _s.apply(this,arguments)};SEE.show=H25.show}}catch(e){}
window.H27={showBathItem,showCraftItem,craftOK:()=>CROK,BT27,T,ver:'2026-12-04'};
}catch(e){console.log('n27e_home',e)}}).toString()+')()')})();
