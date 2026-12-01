/* ================= 2.4 第九季題型（m8te_learn9.js）—— 2026-11-28 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 由 dev/mk_l9.py 從 dev/l9src/*.js 組出來（大洲輪廓 dev/geo9.json 由 dev/mk_geo9.py 產生），不要直接改這個檔。說明：dev/types9.md。
 * 題型：spin9 轉轉地球　find9 地圖找一找　home9 送動物回家　month9 月份排排站　tall9 比高矮長短　temp9 比冷熱
 *       chart9 圖示圖表　land9 熱氣球降落　pin9 拼拼看（ㄞㄟㄠㄡ）　clock9 時鐘和一天
 * 規則：每題都用手玩（拖、轉、點；拖拉都可以改成點一下）。沒有輸、不扣分、不倒數；做錯彈回去＋說明，第二次錯發光。
 *   角色只移動、輕晃，不放大縮小。S.__auto 給測試自動作答。錯題本收整個代碼；學習報告分類 window.__s9cls(q)。
 * 地圖資料：Natural Earth 1:110m（台灣 1:50m），公有領域（https://www.naturalearthdata.com），取自 qa/globe/geo.json 再簡化；不畫國界、不畫國旗，台灣畫成島＋小星星。
 * 語音：句子都在 T（lines/s9_learn.tsv 由 dev/mk_s9l.js 產生，前綴 S9L_）；沒錄音時只出字幕（m9z_notts）。
 * 共用給 m8tf_quest9.js、m8tg_puzzle9.js：window.__s9t（地圖、地球、美術、拖拉；A9 用了 window.__s9）。 */
(function(){if(typeof window.__ev!=='function'){console.log('learn9: 找不到 __ev');return}window.__ev('('+(function(){
try{
if(typeof BUILD==='undefined')return;
const T={};
const OLD={glow:'我幫你，看發光的那一個！'};
/* ---------- 共用 ---------- */
const byD=(e,m,h)=>S.diff==='easy'?e:S.diff==='hard'?h:m;
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const LOG=p=>{try{if(window.__s7log)p.forEach(x=>{if(typeof x==='string'&&x.trim())__s7log.push(x)})}catch(e){}return p};
const clean=p=>p.filter(x=>x!=null&&x!=='');
const SAY=p=>{try{return say(LOG(clean(p)))}catch(e){return Promise.resolve()}};
const P=(html,parts,sp)=>setPrompt(html,LOG(clean(parts)),sp);
const PS=(text,parts)=>{try{return petSay(text,LOG(clean(parts||[text])))}catch(e){}};
const OK=(el,parts)=>right(el,LOG(clean([praise(),{pause:250},...parts])));   // 叮咚和綠框由 m9zf（celebrate）負責
const _=()=>({pause:300});   // 把句子分開（每一句各自有錄音）
const ZR=t=>({zh:(typeof ZREAD!=='undefined'&&ZREAD[t])||t,slow:1});
const vh=k=>{try{return typeof voHas==='function'&&voHas(k)}catch(e){return false}};
const ZW=w=>vh('z1|'+w)?{zh:w,slow:1}:vh('z|'+w)?w:vh('z2|'+w)?{zh:w,slow:2}:w;
const CNN=n=>{const d='零一二三四五六七八九';if(n<=10)return n===10?'十':d[n];if(n<20)return '十'+(n%10?d[n%10]:'');return d[Math.floor(n/10)]+'十'+(n%10?d[n%10]:'')};
const bump=el=>{if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
const W=el=>{try{wrong(el)}catch(e){}};
const ic=e=>{try{if(ICONART[e])return ICONART[e]}catch(_){}return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="30" fill="#FFE27A"/></svg>`};
const anSafe=k=>{try{if(typeof AN!=='undefined'&&AN[k])return animal(k)}catch(e){}return ''};
const heroSVG=()=>{try{return princess(S.look)}catch(e){return ''}};
const uid=()=>{try{return 's9'+nid()}catch(e){return 's9'+Math.random().toString(36).slice(2,8)}};
const CH=()=>+window.__s9chT||((S.ch|0)+1);
const FULL=type=>{try{const c=String(S.qs&&S.qs[S.q]||'');if(c.startsWith(type+':'))return c;
 if(c.startsWith('rev:')){const e=(V2.wrong||[]).find(x=>x.id===+c.slice(4));if(e&&String(e.t).startsWith(type+':'))return String(e.t)}}catch(e){}return type+':auto'};
const ARG=type=>FULL(type).slice(type.length+1);
const ARGS=(type,ok)=>{const a=ARG(type);const l=a&&a!=='auto'?a.split('|').map(x=>x.trim()).filter(ok):[];return l};
const begin=()=>{S.__auto=null;S.ans=null;S.revKey=null;S.hint=null};
const okMark=el=>{if(el)el.classList.add('s9ok')};
const later=(f,ms)=>{const sc=S.screen,q=S.q;setTimeout(()=>{if(S.screen===sc&&S.q===q)f()},ms)};
const pickNot=(list,last)=>{let s,g=0;do{s=pick(list)}while(s===last&&list.length>1&&g++<12);return s};
// 拖拉：按住拖到目標放開；只點一下就呼叫 onTap。o.free：遊樂園用（不看闖關的 S.lock）。targets() 回傳可以放的元素；hit(x,y) 可以自己判斷（地圖用）。
function drag9(el,o){let dn=null;el.classList.add('s9dg');
 const hitT=(x,y)=>{if(o.hit)return o.hit(x,y);return (o.targets()||[]).find(t=>{const r=t.getBoundingClientRect();return r.width&&x>=r.left-6&&x<=r.right+6&&y>=r.top-6&&y<=r.bottom+6})||null};
 el.addEventListener('pointerdown',e=>{if((!o.free&&S.lock)||(o.canStart&&!o.canStart()))return;const r=el.getBoundingClientRect();dn={id:e.pointerId,x:e.clientX,y:e.clientY,mv:false,z:(el.offsetWidth?r.width/el.offsetWidth:1)||1};try{el.setPointerCapture(e.pointerId)}catch(_){}});
 el.addEventListener('pointermove',e=>{if(!dn||e.pointerId!==dn.id)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;if(!dn.mv&&Math.abs(dx)+Math.abs(dy)>10){dn.mv=true;el.classList.add('s9drag');if(o.onStart)o.onStart()}
  if(dn.mv){e.preventDefault();el.style.transform=`translate(${dx/dn.z}px,${dy/dn.z}px)`;if(o.onMove)o.onMove(e.clientX,e.clientY);else{const t=hitT(e.clientX,e.clientY);(o.targets?o.targets()||[]:[]).forEach(x=>x.classList.toggle('s9over',x===t))}}});
 const end=(e,cancel)=>{if(!dn||e.pointerId!==dn.id)return;const mv=dn.mv;dn=null;el.classList.remove('s9drag');el.style.transform='';(o.targets?o.targets()||[]:[]).forEach(x=>x.classList.remove('s9over'));
  if(cancel)return;if(mv){const t=hitT(e.clientX,e.clientY);if(t)o.onDrop(t,e.clientX,e.clientY);else{bump(el);if(o.onMiss)o.onMiss()}}else if(o.onTap)o.onTap()};
 el.addEventListener('pointerup',e=>end(e,false));el.addEventListener('pointercancel',e=>end(e,true));
 el.addEventListener('click',e=>{if(e.detail===0&&o.onTap)o.onTap()})}
const flyTo=(src,dst,html)=>{try{if(RM()||!src||!dst)return;const a=src.getBoundingClientRect(),b=dst.getBoundingClientRect();if(!a.width||!b.width)return;const f=document.createElement('div');f.className='s9fly';f.innerHTML=html;
 Object.assign(f.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px'});document.body.appendChild(f);
 f.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px)`,opacity:.25}],{duration:380,easing:'ease-in'}).finished.then(()=>f.remove()).catch(()=>f.remove())}catch(e){}};
const land=()=>innerWidth>innerHeight*1.15;
const numBtns=opts=>`<div class="s9nums">${opts.map(v=>`<button class="s9num" data-v="${v}" aria-label="${v}">${v}</button>`).join('')}</div>`;
// 選好的東西「放進格子」：把 el 移進 slot（實際搬 DOM）
const putIn=(el,slot)=>{slot.appendChild(el);el.classList.add('s9in')};
