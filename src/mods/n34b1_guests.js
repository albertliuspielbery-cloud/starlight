/* ================= 3.3 小客人第 71～75 章（n34b1_guests.js，B33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 資料（文字、禮物清單、__v25data）是 A33 的 n34a1 第 20 節；這裡放真的圖和家裡的反應：
 * 1. 客人全身 G25BODY、明信片 G25PC[71～75]、五樣禮物 G25ART、浴缸裡的小鸚鵡泡泡瓶 G25TUB（圖在 n34b_art.js 的 ART33／G33ART）。山羊爺爺是大人，站在門口畫大一點。
 * 2. 手作友誼手環（手作小工坊多一個）、小鸚鵡泡泡瓶（浴缸裡，點了吹泡泡）、彩色大積木和小小讀書角（房間擺飾，點了會動、念一句）。
 * 3. 塗色頁 col33_73 接在所有舊頁後面（COL25.addLate；插在中間會讓以前塗的顏色跑到別張），由 n34b3_home 的 addCol33 統一放。
 * 台詞 lines/G33_v.tsv、H33_home.tsv。lite／減少動態：不跳、不冒泡。 */
(function(G){try{
const A=()=>G.ART33||null;const inner=s=>String(s||'').replace(/^\s*<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const KEYS=['donkey71','rhino72','cheetah73','parrot74','goat75'];
G.G25BODY=G.G25BODY||{};KEYS.forEach(k=>{const old=G.G25BODY[k];G.G25BODY[k]=pose=>{const a=A();const s=a&&a.friend?a.friendIn(k,{pose:pose==='wave'?'wave':'stand',ear:'up'}):'';if(!s)return old?old(pose):'';
 return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="g25body g25${k} a34fr${k==='goat75'?' b33goat':''}" overflow="visible" aria-hidden="true">${k==='goat75'?`<g class="b33goat">${s}</g>`:s}</svg>`}});
// 明信片：那一章的地方＋朋友＋圓圈裡一樣跟牠有關的東西
const PC={71:['yard71','donkey71','wrist'],72:['castle72','rhino72','blocks'],73:['finish73','cheetah73','medal'],74:['pot74','parrot74','flowers'],75:['nook75','goat75','book']};
const PCI={wrist:()=>inner(A().item('wrist33')),blocks:()=>`<svg x="4" y="2" width="92" height="92" viewBox="0 0 64 64">${inner(G.G33ART.rm33_blocks())}</svg>`,
 medal:()=>'<path d="M30 6 H46 L56 42 H40Z" fill="#6FB4F5"/><path d="M70 6 H54 L44 42 H60Z" fill="#FF8FA8"/><path d="M30 6 H37 L47 42 H40Z M70 6 H63 L53 42 H60Z" fill="#FFFFFF" opacity=".4"/><circle cx="50" cy="62" r="28" fill="#F0A92A"/><circle cx="50" cy="60" r="28" fill="#FFCB3D"/><circle cx="50" cy="60" r="21" fill="none" stroke="#FFE9A0" stroke-width="3"/><path d="M50 44 L54.6 54.4 L66 55.4 L57.4 62.8 L60 74 L50 68 L40 74 L42.6 62.8 L34 55.4 L45.4 54.4Z" fill="#FFF6D2"/><ellipse cx="38" cy="46" rx="7" ry="3" fill="#FFFFFF" opacity=".6" transform="rotate(-40 38 46)"/>',
 flowers:()=>{const f=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${[0,72,144,216,288].map(a=>`<circle cx="0" cy="-8" r="6.4" fill="#FFD84E" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#F29A3A"/></g>`;return `<path d="M50 62 V26 M50 58 Q34 50 28 36 M50 58 Q66 50 72 36" stroke="#5FAE5A" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="38" cy="58" rx="9" ry="4.4" fill="#7CC96F" transform="rotate(24 38 58)"/><ellipse cx="62" cy="58" rx="9" ry="4.4" fill="#93D985" transform="rotate(-24 62 58)"/>${f(50,22,1.1)}${f(27,32,.9)}${f(73,32,.9)}<path d="M30 66 H70 L64 92 H36Z" fill="#E88A62"/><rect x="26" y="60" width="48" height="11" rx="4" fill="#F6A47E"/><ellipse cx="38" cy="80" rx="2.4" ry="7" fill="#FFFFFF" opacity=".4"/>`},
 book:()=>'<path d="M8 28 Q30 16 50 28 Q70 16 92 28 V80 Q70 68 50 80 Q30 68 8 80Z" fill="#C8584C"/><path d="M13 24 Q32 14 50 25 V74 Q32 63 13 73Z" fill="#FFFDF6"/><path d="M87 24 Q68 14 50 25 V74 Q68 63 87 73Z" fill="#FFF6E6"/><path d="M50 25 V74" stroke="#E0CDB0" stroke-width="2.4"/><path d="M31 56 C19 48 21 36 27 36.6 C30 37 31 40 31 41 C31 40 33 36.6 36 36.6 C42 36 43 48 31 56Z" fill="#FF7F98"/><path d="M58 34 Q68 28 79 33 M58 44 Q68 38 79 43 M58 54 Q66 49 73 52" stroke="#C9B79A" stroke-width="3" fill="none" stroke-linecap="round"/>'};
G.G25PC=G.G25PC||{};
Object.keys(PC).forEach(ch=>{const old=G.G25PC[ch];G.G25PC[ch]=function(){try{const [bgk,who,it]=PC[ch];let bg='';try{const f=(G.BG71&&G.BG71[bgk])||null;bg=f?f(800,400):(typeof G.__ev==='function'?G.__ev(`(typeof CHBG!=='undefined'&&CHBG['${bgk}'])?CHBG['${bgk}'](800,400):''`):'')}catch(e){}
  if(!bg)bg='<rect width="800" height="400" fill="#FFF2E6"/><rect y="280" width="800" height="120" fill="#F2D2A0"/>';
  const big=who==='goat75';const fr=A().friendIn(who,{pose:'wave',ear:'up'});
  return `<svg viewBox="0 0 800 400" class="g25pc" aria-hidden="true">${bg}<rect width="800" height="400" fill="#FFFFFF" opacity=".14"/><g transform="translate(560 36)"><circle cx="90" cy="84" r="88" fill="#3A2A5A" opacity=".12"/><circle cx="90" cy="80" r="86" fill="#FFFFFF"/><circle cx="90" cy="80" r="78" fill="none" stroke="#FFD9E2" stroke-width="3" stroke-dasharray="8 7"/><svg x="30" y="20" width="120" height="120" viewBox="0 0 100 100" overflow="visible">${PCI[it]()}</svg></g><svg x="${big?30:46}" y="${big?66:136}" width="${big?326:256}" height="${big?326:256}" viewBox="0 0 100 100" overflow="visible">${fr}</svg></svg>`}catch(e){console.log('n34b1 pc',e);return old?old():''}}});
G.G25ART=G.G25ART||{};G.G25TUB=G.G25TUB||{};
['cr33_band','rm33_blocks','col33_73','bt33_bubble','rm33_nook'].forEach(id=>{const old=G.G25ART[id];G.G25ART[id]=size=>{try{let s=G.G33ART[id]();if(size)s=s.replace('<svg ',`<svg width="${size}" height="${size}" `);return s}catch(e){return old?old(size):''}}});
G.G25TUB.bt33_bubble=(x,y,s)=>{try{return `<g class="g25tub" transform="translate(${x} ${y}) scale(${s}) translate(-32 -57)">${inner(G.G33ART.bt33_bubble())}</g>`}catch(e){return ''}};
try{const C25=G.COL25;if(C25&&C25.DEMO&&G.COL33)C25.DEMO.col33_73=G.COL33.DEMO}catch(e){console.log('n34b1 col',e)}
}catch(e){try{console.log('n34b1 art',e);G.__n34b1err=String(e&&e.stack||e)}catch(_){}}})(typeof window!=='undefined'?window:globalThis);

(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const has=id=>{try{return !!(window.G25&&G25.has(id))}catch(e){return false}};
const sv2=()=>{try{save2()}catch(e){}};
const LITE=()=>{try{return document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/*H33LINES*/
const T={n_bracelet33:'手作友誼手環！',d_bracelet33:'紙圈請大人幫忙剪下來，塗上喜歡的顏色，貼上小珠子和星星。戴起來，再送朋友一條！',r_bracelet33:'這是我做的友誼手環！',
 bt_parrot:'小鸚鵡泡泡瓶，啵啵啵！',bt_new_parrot:'浴室多了小鸚鵡泡泡瓶！洗澡的時候點點看！',cr_new:'手作小工坊有新的作品可以做了！',blocks:'積木疊得好高！',nook:'坐下來，看一本書吧！'};
const say33=(...ks)=>{try{const a=[];ks.filter(Boolean).forEach((k,i)=>{if(i)a.push({pause:300});a.push(T[k]||k)});if(!a.length)return;try{hush()}catch(e){}return say(a)}catch(e){}};
/* ---------- 山羊爺爺是大人：站在門口的那一個畫大一點（看小一點的範圍），腳站在原來的地面線 ---------- */
try{const _v=SCREENS.visit25;if(typeof _v==='function')SCREENS.visit25=function(){const r=_v.apply(this,arguments);try{document.querySelectorAll('.v25gw svg.v25gs').forEach(v=>{if(v.querySelector('.b33goat')){v.setAttribute('viewBox','18.75 35.25 62.5 62.5');v.setAttribute('overflow','visible');v.style.overflow='visible'}})}catch(e){}return r}}catch(e){console.log('n34b1 visit',e)}
/* ---------- 手作友誼手環 ---------- */
const K='bracelet33',CRID='cr33_band';
function crInstall(){try{const H=window.__H23&&__H23.art,AR=window.CR33;if(!H||!H.CR||!AR)return false;
 if(!H.CR[K])H.CR[K]=AR.NEWCR[K];if(H.SAMPLE&&!H.SAMPLE[K])H.SAMPLE[K]=AR.NEWSAMPLE[K];
 const O=window.__H23ORD;if(Array.isArray(O)&&!O.includes(K))O.push(K);
 const TT=window.__H23T;if(TT&&typeof TT==='object')['n_bracelet33','d_bracelet33','r_bracelet33'].forEach(k=>{if(!TT[k])TT[k]=T[k]});return Array.isArray(O)}catch(e){console.log('n34b1 cr',e);return false}}
crInstall();setTimeout(crInstall,0);
function showCraft(id){try{if(id!==CRID||!has(id)||typeof SCREENS.craft23!=='function')return false;crInstall();
 try{V2.cr23last=K;sv2()}catch(e){}try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());
 S.from='park';go('craft23');setTimeout(()=>{if(S.screen!=='craft23')return;const b=document.querySelector(`.cr23opt[data-k="${K}"]`);if(b){try{b.scrollIntoView({block:'center'})}catch(_){}b.classList.add('g22newc')}say33('cr_new','n_bracelet33')},1400);return true}catch(e){console.log('n34b1 craft',e);return false}}
/* ---------- 浴缸裡的小鸚鵡泡泡瓶 ---------- */
const BT33=[['bt33_bubble',30,322,.74]];
const _tub=window.__H25tub;
window.__H25tub=function(o,u,GEO,fm){let d='';try{d=typeof _tub==='function'?(_tub.apply(this,arguments)||''):''}catch(e){console.log('h33 tub0',e)}
 try{if(o&&o.floats)BT33.forEach(([id,x,y,s])=>{if(!has(id))return;const g=String(G25TUB[id](x,y,s)||'');if(g)d+=`<g class="bt24duck h33tb" data-k="${id}">${g}</g>`})}catch(e){console.log('h33 tub',e)}return d};
const NS='http://www.w3.org/2000/svg';
function bubbles(el,n){try{if(LITE())return;const sv=el.ownerSVGElement||el;const b=el.getBBox();const g=document.createElementNS(NS,'g');g.setAttribute('class','h33bb');const cs=['#CDEBFF','#FFD9E8','#E2D4FF','#D8F6E0'];
 g.innerHTML=Array.from({length:n||8},(_,i)=>`<circle cx="${(b.x+b.width*(.2+(i*37%60)/100)).toFixed(1)}" cy="${(b.y+b.height*.3).toFixed(1)}" r="${(Math.max(b.width,30)*(.06+i%3*.035)).toFixed(1)}" fill="${cs[i%4]}" fill-opacity=".8" stroke="#FFFFFF" stroke-width="1" style="animation-delay:${(i*.09).toFixed(2)}s"/>`).join('');(el.tagName==='svg'?el:el.parentNode||sv).appendChild(g);setTimeout(()=>g.remove(),1900)}catch(e){}}
window.__b33bubbles=bubbles;
const kick=(el,c,ms)=>{if(LITE())return;el.classList.remove(c);void el.getBoundingClientRect();el.classList.add(c);setTimeout(()=>el.classList.remove(c),ms)};
document.addEventListener('pointerdown',e=>{try{const t=e.target;if(!t||!t.closest||window.__hm32moving)return;
 const g=t.closest('.h33tb');if(g){bubbles(g,8);kick(g,'h33sq',900);say33('bt_parrot');return}
 const b=t.closest('[data-id="rm33_blocks"],[data-k="rm33_blocks"]');if(b){kick(b,'h33hop',900);say33('blocks');return}
 const k=t.closest('[data-id="rm33_nook"],[data-k="rm33_nook"]');if(k){kick(k,'h33sq',900);say33('nook')}}catch(_){}},true);
function showBath(id){try{if(id!=='bt33_bubble'||!has(id)||typeof SCREENS.bath24!=='function')return false;
 try{const o=V2.bath24&&typeof V2.bath24==='object'?V2.bath24:(V2.bath24={});o.last='bath';sv2()}catch(e){}try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());
 S.from='park';go('bath24');setTimeout(()=>{if(S.screen==='bath24')say33('bt_new_parrot')},1200);return true}catch(e){console.log('n34b1 bath',e);return false}}
try{const SEE=window.G25SEE=window.G25SEE||{};const _b=SEE.bath,_c=SEE.craft;
 SEE.bath=function(id){return /^bt33_/.test(id)?showBath(id):(_b?_b.apply(this,arguments):false)};
 SEE.craft=function(id){return /^cr33_/.test(id)?showCraft(id):(_c?_c.apply(this,arguments):false)}}catch(e){}
try{const HS=window.H25&&H25.show;if(HS)H25.show=function(id){id=String(id||'');if(/^bt33_/.test(id))return showBath(id);if(/^cr33_/.test(id))return showCraft(id);return HS.apply(this,arguments)}}catch(e){}
const css=document.createElement('style');css.id='b33g1';css.textContent=`
@media (min-width:900px) and (min-height:600px){.v25s .v25st:has(.v25gw .b33goat) .v25pnl>.v25pc.front{height:min(35vh,286px);grid-template-columns:calc(min(35vh,286px)*2) minmax(240px,300px)}}
.h33sq{animation:h33sq .45s ease-in-out 2;transform-box:fill-box;transform-origin:50% 100%}@keyframes h33sq{0%,100%{transform:rotate(0)}30%{transform:rotate(-6deg)}70%{transform:rotate(6deg)}}
.h33hop{animation:h33hop .44s ease-out 2;transform-box:fill-box}@keyframes h33hop{0%,100%{transform:translateY(0)}45%{transform:translateY(-9%)}}
.h33bb{pointer-events:none}.h33bb circle{animation:h33bb 1.5s ease-out both}@keyframes h33bb{0%{opacity:0;transform:translateY(8px)}20%{opacity:1}100%{opacity:0;transform:translateY(-70px)}}
@media (prefers-reduced-motion:reduce){.h33sq,.h33hop,.h33bb circle{animation:none}}body.lite .h33sq,body.lite .h33hop,body.lite .h33bb circle{animation:none}`;document.head.appendChild(css);
}catch(e){console.log('n34b1_guests',e);window.__n34b1err=String(e&&e.stack||e)}}).toString()+')()')})();
