/* ================= 2.5 G25 禮物登記（n25a_core.js）—— 2026-12-03 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 小客人送的禮物（第 1～20 章各一樣）。說明：dev/visit25.txt。
 * window.G25 = {ITEMS, item(id), has(id), give(id,opt), fresh(id), seen(id), art(id,size), st(), forCh(ch), list(kind)}
 * 存檔 V2.g25 = {got:{id:日期}, fresh:{id:1}, visit:{...}, box:[...]}（每個小朋友一份；舊存檔沒有就當空的）。
 * 不放進 G22.ITEMS（G22 會依「章、關」一次全部補發）。圖：window.G25ART[id](size)，沒有就用星星圓形佔位圖。
 * 禮物卡的禮物盒是這裡重畫的（2.2 m9zd 的 boxBack／boxFront 沒有匯出，不改 m9zd）。動畫只用移動、旋轉（盒蓋）、淡入、亮光；不縮放角色。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object'||typeof V2==='undefined')return;
const sv2=()=>{try{save2()}catch(e){}};
const td=()=>{try{return today()}catch(e){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}};
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
let U=0;const uid=p=>'g25'+p+(++U).toString(36)+Math.random().toString(36).slice(2,5);

/* ---------- 禮物表（contract；名字、放好的那句 C25 的 __v25data.items 可以覆蓋） ---------- */
const BASE=[
 ['col25_1','color',1,'星光森林塗色頁'],['col25_2','color',2,'月亮湖小鎮塗色頁'],['cr25_crown','craft',3,'紙皇冠'],['col25_4','color',4,'魔法博物館塗色頁'],
 ['rm25_rainbow','room',5,'彩虹窗邊吊飾'],['cr25_jelly','craft',6,'紙盤水母'],['rm25_cloudlamp','room',7,'雲朵小夜燈'],['cr25_snow','craft',8,'剪紙雪花'],
 ['cr25_candy','craft',9,'紙糖果串'],['col25_10','color',10,'星空神殿塗色頁'],['rm25_tools','room',11,'小小工具架'],['rm25_taiwan','room',12,'台灣島掛畫'],
 ['rm25_suitcase','room',13,'旅行小皮箱'],['rm25_moodpot','room',14,'心情小花盆'],['rm25_starmobile','room',15,'星星吊飾'],['bt25_dino','bath',16,'恐龍噴水玩具'],
 ['bt25_boat','bath',17,'小船玩具'],['col25_18','color',18,'開心農場塗色頁'],['col25_19','color',19,'節日和家人塗色頁'],['col25_20','color',20,'星光運動會塗色頁'],
 ['rm25_pool48','room',48,'泳池小鴨水晶球']];   // 第 48 章大獎（FIX25 送；整合審查補：不在表上 give() 會回 'none'）
// 放好的那句（每一類一句，V25_put_*）
const PUT={room:'放到房間的擺飾架上了！',bath:'放進浴室的浴缸旁邊了！',craft:'手作小工坊多了一樣新作品！',color:'塗色本多了一張新的圖！'};
const PLACE={room:'房間',bath:'浴室',craft:'手作小工坊',color:'塗色本'};
const ITEMS=BASE.map(([id,kind,ch,name])=>({id,kind,ch,name,line:PUT[kind]}));
function applyData(){try{const d=window.__v25data;const it=d&&d.items;if(!it||typeof it!=='object')return;
 ITEMS.forEach(x=>{const o=it[x.id];if(!o||typeof o!=='object')return;if(typeof o.name==='string'&&o.name)x.name=o.name;if(typeof o.line==='string'&&o.line)x.line=o.line})}catch(e){}}
const item=id=>{applyData();return ITEMS.find(x=>x.id===id)||null};

/* ---------- 存檔 ---------- */
const obj=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
function st(){let g=V2.g25;if(!g||typeof g!=='object'||Array.isArray(g))g=V2.g25={};
 g.got=obj(g.got);g.fresh=obj(g.fresh);g.visit=obj(g.visit);if(!Array.isArray(g.box))g.box=[];
 const v=g.visit;if(!(+v.ch>=0))v.ch=0;if(!(+v.round>=1))v.round=1;return g}
const has=id=>{try{return !!st().got[id]}catch(e){return false}};
const fresh=id=>{try{return !!st().fresh[id]}catch(e){return false}};
const seen=id=>{try{const g=st();if(g.fresh[id]){delete g.fresh[id];sv2()}}catch(e){}};
const forCh=ch=>{try{const d=window.__v25data&&window.__v25data.ch&&window.__v25data.ch[ch];if(d&&typeof d.gift==='string'&&ITEMS.some(x=>x.id===d.gift))return d.gift}catch(e){}
 const x=ITEMS.find(i=>i.ch===+ch);return x?x.id:null};
const list=kind=>{const g=st();return Object.keys(g.got).filter(id=>{const x=ITEMS.find(i=>i.id===id);return x&&(!kind||x.kind===kind)}).sort((a,b)=>String(g.got[a]).localeCompare(String(g.got[b]))||0)};

/* ---------- 圖 ---------- */
const STARD=(cx,cy,R,k=.45)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*k:R;d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}return d+'Z'};
function ph(size){const u=uid('p');const s=+size||64;
 return `<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true"><defs><radialGradient id="${u}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFF6C8"/><stop offset="1" stop-color="#FFC94A"/></radialGradient></defs>
 <ellipse cx="32" cy="60" rx="20" ry="3" fill="#3A2A5A" opacity=".15"/><circle cx="32" cy="31" r="26" fill="url(#${u})"/><path d="${STARD(32,32,17)}" fill="#FF9BCB"/><ellipse cx="24" cy="20" rx="6" ry="3.5" fill="#fff" opacity=".75" transform="rotate(-30 24 20)"/></svg>`}
function art(id,size){try{const f=window.G25ART&&window.G25ART[id];if(typeof f==='function'){const s=f(size||64);if(typeof s==='string'&&/<svg/.test(s))return s}}catch(e){console.log('G25 art',id,e)}return ph(size)}

/* ---------- 禮物盒（重畫，照 2.2 的顏色；沒有黑框） ---------- */
function boxSVG(){const u=uid('b');
 return `<svg class="g25box" viewBox="0 0 200 200" aria-hidden="true"><defs>
 <linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9A6FF"/><stop offset="1" stop-color="#8E63E8"/></linearGradient>
 <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2CCFF"/><stop offset="1" stop-color="#A97EF4"/></linearGradient>
 <linearGradient id="${u}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFC94A"/><stop offset=".5" stop-color="#FFE9A0"/><stop offset="1" stop-color="#F2AE2E"/></linearGradient>
 <radialGradient id="${u}g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6C8" stop-opacity=".95"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient></defs>
 <circle class="g25glow" cx="100" cy="92" r="92" fill="url(#${u}g)"/>
 <g class="g25rays">${Array.from({length:8},(_,i)=>`<path d="M100 92 L${(100+96*Math.cos(i*Math.PI/4-.12)).toFixed(1)} ${(92+96*Math.sin(i*Math.PI/4-.12)).toFixed(1)} L${(100+96*Math.cos(i*Math.PI/4+.12)).toFixed(1)} ${(92+96*Math.sin(i*Math.PI/4+.12)).toFixed(1)}Z" fill="#FFF3B0" opacity=".55"/>`).join('')}</g>
 <ellipse cx="100" cy="186" rx="62" ry="8" fill="#2A1A5A" opacity=".18"/>
 <rect x="44" y="96" width="112" height="86" rx="12" fill="url(#${u}a)"/>
 <rect x="90" y="96" width="20" height="86" fill="url(#${u}r)"/>
 <rect x="52" y="104" width="10" height="56" rx="5" fill="#fff" opacity=".35"/>
 <g class="g25lid"><rect x="36" y="76" width="128" height="26" rx="10" fill="url(#${u}b)"/><rect x="90" y="76" width="20" height="26" fill="url(#${u}r)"/>
 <path d="M100 78 C84 56 62 58 68 72 C72 80 90 80 100 78Z" fill="url(#${u}r)"/><path d="M100 78 C116 56 138 58 132 72 C128 80 110 80 100 78Z" fill="url(#${u}r)"/>
 <circle cx="100" cy="78" r="8" fill="#FFD24D"/><rect x="44" y="80" width="40" height="5" rx="2.5" fill="#fff" opacity=".45"/></g>
 <path d="${STARD(160,60,9)}" fill="#FFF07A"/><path d="${STARD(40,52,6)}" fill="#FFF07A"/></svg>`}

/* ---------- 禮物卡 ---------- */
const css=document.createElement('style');css.id='g25css';css.textContent=`
.overlay.g25ov{z-index:70}
.card.g25card{width:min(520px,92vw);box-sizing:border-box;text-align:center;align-items:center;display:flex;flex-direction:column;gap:8px;animation:g25in .45s ease-out both}
.g25card h2{margin:0;font-size:clamp(22px,2vmin + 14px,30px)}
.g25card .g25pic{position:relative;width:clamp(150px,30vmin,210px);height:clamp(150px,30vmin,210px)}
.g25card .g25pic .g25box{position:absolute;inset:0;width:100%;height:100%}
.g25card .g25pic .g25it{position:absolute;left:21%;top:-4%;width:58%;height:58%;filter:drop-shadow(0 4px 6px rgba(40,20,90,.35));opacity:0;transition:opacity .5s ease .35s,translate .6s ease .35s;translate:0 30px}
.g25card .g25pic .g25it svg{width:100%;height:100%}
.g25card.open .g25it{opacity:1;translate:0 0}
.g25card .g25lid{transform-box:fill-box;transform-origin:0% 100%;transition:transform .5s ease,opacity .5s ease .2s}
.g25card.open .g25lid{transform:translate(-30px,-46px) rotate(-28deg);opacity:0}
.g25card .g25rays{transform-box:fill-box;transform-origin:50% 50%;opacity:0;transition:opacity .4s}
.g25card.open .g25rays{opacity:1;animation:g25spin 9s linear infinite}
.g25card .g25glow{opacity:.3;transition:opacity .4s}.g25card.open .g25glow{opacity:1}
.g25card .g25name{font-size:clamp(22px,2vmin + 12px,28px);color:#FFD24D;margin:2px 0 0}
.g25card .g25put{margin:0;font-size:clamp(17px,1vmin + 12px,21px);opacity:.92}
.g25card .g25btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:6px}
.g25card .g25btns button{min-height:60px;min-width:150px;font-size:clamp(20px,1.6vmin + 12px,26px)}
@keyframes g25in{from{opacity:0;translate:0 16px}to{opacity:1;translate:0 0}}
@keyframes g25spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.card.g25card{animation:none}.g25card.open .g25rays{animation:none}.g25card .g25lid,.g25card .g25pic .g25it{transition:none}}
body.lite .g25card.open .g25rays{animation:none}
`;document.head.appendChild(css);

// give(id,opt)：記錄＋禮物卡。回傳 Promise → 'see'（按了去看看）／'ok'
function give(id,opt){opt=opt||{};const it=item(id);if(!it)return Promise.resolve('none');
 const g=st();const first=!g.got[id];if(first){g.got[id]=td();g.fresh[id]=1;sv2()}
 if(opt.quiet)return Promise.resolve('ok');
 return new Promise(res=>{try{
  const host=document.querySelector('#screen')||document.body;
  const ov=overlay(host,`<div class="card g25card" role="dialog" aria-label="禮物"><h2>${esc(opt.title||'送你一份禮物！')}</h2>
   <div class="g25pic">${boxSVG()}<span class="g25it">${art(id,128)}</span></div>
   <p class="g25name">${esc(ht(it.name))}</p><p class="g25put">${esc(ht(it.line||PUT[it.kind]))}</p>
   <div class="g25btns">${opt.see===false?'':`<button class="btn g25see" type="button">去看看</button>`}<button class="btn2 g25ok" type="button">${esc(opt.ok||'好棒！')}</button></div></div>`);
  ov.classList.add('g25ov');const card=ov.querySelector('.g25card');
  setTimeout(()=>{try{card.classList.add('open');sfx('gem');if(!RM())confetti()}catch(e){}},RM()?50:450);
  const end=r=>{try{sfx('pop')}catch(e){}try{hush()}catch(e){}ov.remove();res(r)};
  const sb=card.querySelector('.g25see');if(sb)sb.onclick=()=>end('see');
  card.querySelector('.g25ok').onclick=()=>end('ok');
 }catch(e){console.log('G25 give',e);res('ok')}})}

window.G25={ITEMS,item,has,give,fresh,isNew:fresh,seen,art,st,forCh,list,PUT,PLACE,boxSVG,ph};
window.G25ART=window.G25ART||{};
window.G25SEE=window.G25SEE||{};
}catch(e){console.log('n25a_core',e)}}).toString()+')()')})();
