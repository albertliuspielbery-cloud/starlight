/* ================= 3.3 寵物 小水豚溫溫（n34b2_pets.js，B33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 圖在 n34b_art.js（PET73）。規則跟第十二季的呼呼一樣（n32g_pets.js）：
 * 1. petSVG 認得 capy33（A33 的 n34a1 先登記了就不動）、帽子圍巾的位置 ACCANCH／__p19。
 * 2. 接上寵物走路系統（PET28.def）：平常正面坐著；走路時換成站起來的四隻腳身體，臉朝著你，頭上的小橘子不會掉。整隻不放大縮小。
 * 3. 寵物小屋：換到「水豚溫泉木桶」onsen33（第十三季商店）以後，背景多一個冒煙的木桶，點一下溫溫（或現在的寵物旁邊的溫溫）泡湯瞇眼睛。
 * 4. 呼叫 S73.hook()：星星班隊服、義賣小圍裙（代號 apron75／b_apron75；b_apron33 是第 33 章王子的衣服，不碰）登記進衣櫃。
 * 頒寵物和 ITEMS 是 A33 的；這裡只在沒登記時補（換到以後重開不會不見）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const K='capy33';
try{if(typeof ICONPET!=='undefined'&&!ICONPET[K]){const key='i:p33_'+K;Object.defineProperty(ICONART,key,{configurable:true,get(){try{return window.PET73&&PET73[K]?PET73[K](''):''}catch(e){return ''}}});ICONPET[K]=key}}catch(e){console.log('p33 iconpet',e)}
const ANCH={h:[50,14],n:[50,62],s:.74},P19={hd:'pb',pv:[50,60]};
// 走路的身體：長長胖胖的水豚身體（側面、四隻腳），頭用原本正面的
const WALK=u=>{const leg=(x,far,role)=>`<g class="p8p p8-${role} ${x>=50?'p8lf':'p8lb'}" style="transform-origin:${x}px 77px"><path d="M${x} 76 V89" stroke="${far?'#9C7048':'#BE8E60'}" stroke-width="9" stroke-linecap="round"/><ellipse cx="${x+1.4}" cy="92.4" rx="5.6" ry="3" fill="${far?'#6E4C34':'#7E5A40'}"/></g>`;
 return `<defs><radialGradient id="${u}cb" cx=".42" cy=".26" r=".88"><stop offset="0" stop-color="#E6C49C"/><stop offset=".6" stop-color="#C99A6C"/><stop offset="1" stop-color="#9C7048"/></radialGradient></defs>${leg(30,1,'legB')}${leg(66,1,'legA')}<path d="M8 68 Q7 50 28 47 Q46 45 62 48 Q82 51 83 66 Q83.6 83 62 85 Q42 87 22 84.6 Q8.6 82 8 68Z" fill="url(#${u}cb)"/><ellipse cx="46" cy="81.4" rx="22" ry="4.8" fill="#E8CBA6" opacity=".75"/><ellipse cx="28" cy="53" rx="9" ry="2.6" fill="#FFFFFF" opacity=".3" transform="rotate(-8 28 53)"/><path d="M18 61 l2.4 2 M26 58 l2.4 2 M22 69 l2.4 2 M32 67 l2.4 2" stroke="#9C7048" stroke-width="1.1" opacity=".5" stroke-linecap="round"/>${leg(22,0,'legA')}${leg(58,0,'legB')}`};
setTimeout(()=>{try{const P=window.PET73;if(!P)return;P.anchor={capy33:ANCH};P.p19={capy33:P19};
  try{if(typeof ACCANCH!=='undefined')ACCANCH[K]=Object.assign({},ANCH);if(window.__p19&&__p19.K)__p19.K[K]=Object.assign({},P19)}catch(e){}
  if(window.PET28&&typeof PET28.def==='function')PET28.def(K,{view:'front',face:'R',gait:'step',cx:50,ground:96,look:4,walkHx:22,walkHy:3,wrap:[['sit','.pbbody'],['head','.k33hd'],['face','.k33ey']],walk:WALK});
  if(window.S73&&typeof S73.hook==='function')S73.hook()}catch(e){console.log('p33 def',e)}},0);
const item=()=>{try{if(owns(K)&&!ITEMS.some(x=>x.id===K)){const it={id:K,slot:'pet',name:'小水豚溫溫',price:0,chapter:75};ITEMS.push(it);if(typeof ITEM!=='undefined')ITEM[K]=it}}catch(e){}};
item();setTimeout(item,0);
/* ---------- 寵物小屋：溫泉木桶 ---------- */
const has33=id=>{try{const X=window.SHOP13;if(X&&typeof X.item==='function'&&X.item(id))return !!X.has(id)}catch(e){}try{if(window.BIG31&&BIG31.has&&BIG31.has(id))return true}catch(e){}try{return !!owns(id)}catch(e){return false}};
window.__has33=window.__has33||has33;
const T={onsen:'溫泉暖呼呼的，好舒服！'};
const inn=s=>String(s||'').replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
// 木桶是左前方地板上的一顆真按鈕（不蓋到玩具籃、飯碗；床在它後面）。大小照場景高度算，手指一定點得到（至少 44px）
const petIn=k=>{try{const P=window.PET73;if(k===K)return inn(P.pose(K,'bath'));const s=String(petSVG(k,'')||''),D=(window.PET28&&PET28.DEF[k])||{cx:50,ground:96},m=/viewBox="([^"]+)"/.exec(s);if(!s||!P.TUB)return '';const v=(m?m[1]:'0 0 100 100').split(/[\s,]+/).map(Number),q=78/v[2],n=x=>Math.round(x*10)/10;
 return P.TUB.back()+`<svg class="p33in" x="${n(50-(D.cx-v[0])*q)}" y="${n(92-(D.ground-v[1])*q)}" width="78" height="${n(v[3]*q)}" viewBox="${v.join(' ')}" overflow="visible">${inn(s)}</svg>`+P.TUB.front()}catch(e){console.log('p33 bath',e);return ''}};
let bathT=0;const bathEnd=()=>{clearTimeout(bathT);bathT=0;const b=document.querySelector('#pscene .p33tubb');if(b&&b.dataset.in){delete b.dataset.in;const t=b.querySelector('.p33tub');if(t){delete t.dataset.in;t.innerHTML=inn(PET73.toy.onsen33())}}const me=document.getElementById('pbig');if(me)me.style.visibility=''};
function tubTap(e){e.preventDefault();e.stopPropagation();const b=e.currentTarget,t=b.querySelector('.p33tub');try{hush()}catch(_){}try{sfx('pop')}catch(_){}try{say([T.onsen])}catch(_){}
 const calm=(()=>{try{return !!S.lite||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(_){return false}})();if(!calm){b.classList.remove('sp');void b.offsetWidth;b.classList.add('sp')}try{burstEl(b,8)}catch(_){}
 const me=document.getElementById('pbig'),busy=!!document.querySelector('.pside [data-a]:disabled');if(t.dataset.u==='1'||b.dataset.in||!me||busy||me.style.visibility==='hidden')return;const h=petIn(S.look.pet);if(!h)return;
 t.innerHTML=h;b.dataset.in=t.dataset.in=S.look.pet;me.style.visibility='hidden';clearTimeout(bathT);bathT=setTimeout(bathEnd,5600)}
// 泡到一半去餵牠、陪牠玩：先從桶子出來
document.addEventListener('click',e=>{try{if(bathT&&e.target&&e.target.closest&&!e.target.closest('.p33tubb'))bathEnd()}catch(_){}},true);
function tub(){try{if(S.screen!=='pethouse'||!has33('onsen33'))return;const sc=document.getElementById('pscene');if(!sc||sc.querySelector('.p33tubb'))return;const P=window.PET73;if(!P||!P.toy)return;bathT=0;
 let pal=false;try{pal=!!(window.PALS30&&(PALS30(S.look.pet)||[]).includes(K))}catch(e){}const inUse=owns(K)&&S.look.pet!==K&&!pal;   // 溫溫已經在地毯上玩，桶子就空著冒煙
 const b=document.createElement('button');b.type='button';b.className='p33tubb';b.setAttribute('aria-label','溫泉木桶');b.innerHTML=`<svg class="p33tub" data-u="${inUse?1:0}" viewBox="0 0 100 100" overflow="visible" aria-hidden="true">${inn(inUse?P.pose(K,'bath'):P.toy.onsen33())}</svg>`;b.onclick=tubTap;
 const fit=()=>{const h=sc.clientHeight;if(!h)return;const w=Math.max(62,h/400*104);b.style.width=w.toFixed(1)+'px';b.style.height=Math.max(44,w*.56).toFixed(1)+'px';b.style.left=(h/400*3).toFixed(1)+'px'};fit();sc.appendChild(b);sc.classList.add('tub34');
 if(window.ResizeObserver){const ro=new ResizeObserver(()=>{if(!b.isConnected){ro.disconnect();return}fit()});ro.observe(sc)}}catch(e){console.log('p33 tub',e)}}
window.SHOP13OK=window.SHOP13OK||{};window.SHOP13OK.onsen33=()=>true;
function tile(){try{if(S.screen!=='pethouse'||typeof window.__h33tile!=='function')return;const side=document.querySelector('.pside');if(!side||side.querySelector('.p33tile'))return;
 const b=window.__h33tile('onsen33',()=>{try{SCREENS.pethouse()}catch(e){}});if(!b)return;b.classList.add('p33tile');const sw=side.querySelector('.pswitch');(sw||side).appendChild(b)}catch(e){console.log('p33 tile',e)}}
if(SCREENS.pethouse){const _p=SCREENS.pethouse;SCREENS.pethouse=function(){item();const r=_p.apply(this,arguments);setTimeout(tub,90);setTimeout(tub,520);setTimeout(tile,100);return r}}
const css=document.createElement('style');css.id='b33g2';css.textContent=`
/* 有木桶：大寵物往右一點，左邊陪玩的站在桶子旁邊；桶子在最前面，手指一定點得到 */#screen .pscene.pscene.tub34 .pbig{left:60%}#screen .pscene.pscene.tub34 .p19pal.l{left:29%;bottom:2%}
.p33tubb{position:absolute;bottom:1%;z-index:6;border:0;padding:0;margin:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.p33tubb>.p33tub{position:absolute;left:0;bottom:0;width:100%;height:auto;aspect-ratio:1;display:block;overflow:visible}.p33tubb:focus-visible{outline:4px solid #FFC93F;border-radius:16px}
.p33tubb.sp>.p33tub{animation:p33sp .7s ease-in-out;transform-origin:50% 100%}@keyframes p33sp{0%,100%{transform:rotate(0)}25%{transform:rotate(-3deg)}60%{transform:rotate(3deg)}}.p33in .blink,.p33in [class*="blink"]{animation:none!important;transform:scaleY(.14)!important}.pscene:has(.ptpanel) .p33tubb{visibility:hidden}
svg.p8r[data-p8k="capy33"] .k33or{will-change:transform}`;document.head.appendChild(css);
}catch(e){console.log('n34b2_pets',e);window.__n34b2err=String(e&&e.stack||e)}}).toString()+')()')})();
